import "dotenv/config";
import express from "express";
import path from "node:path";
import { GoogleGenAI } from "@google/genai";

const app = express();
app.use(express.json({ limit: "1mb" }));

interface ChatMessageInput {
  role: "user" | "assistant";
  content: string;
}

interface SessionMemoryInput {
  mood: string;
  sleepIssue: string;
  mainStressor: string;
  preferredActivities: string[];
  keyFacts: string[];
}

interface ParsedMeta {
  intent?: "listening" | "coping" | "habit" | "reminder" | "knowledge" | "escalation";
  riskLevel?: "normal" | "elevated" | "crisis";
  memoryUpdate?: {
    mood?: string;
    sleepIssue?: string;
    mainStressor?: string;
    preferredActivity?: string;
    keyFact?: string;
  };
  suggestedReminder?: {
    title?: string;
    timeLabel?: string;
    category?: "giấc ngủ" | "vận động" | "cảm xúc" | "kết nối";
  } | null;
}

const VALID_INTENTS = new Set([
  "listening",
  "coping",
  "habit",
  "reminder",
  "knowledge",
  "escalation",
]);

const VALID_RISK_LEVELS = new Set(["normal", "elevated", "crisis"]);

const VALID_CATEGORIES = new Set(["giấc ngủ", "vận động", "cảm xúc", "kết nối"]);

const BASE_SYSTEM_INSTRUCTION = `Bạn là "SereneMind" — người bạn đồng hành AI chăm sóc sức khỏe tinh thần.
Nguyên tắc:
- Nhập vai ĐÚNG VAI TRÒ, TÍNH CÁCH và cách xưng hô người dùng đã chọn bên dưới.
- Nhắn tin tự nhiên, ấm áp, gần gũi như người thật; trả lời ngắn gọn, trọn ý (ưu tiên 2–4 câu ngắn hoặc 2–3 gạch đầu dòng gọn). Tránh giáo điều hoặc hỏi lại điều đã biết trong "BỘ NHỚ NGẮN HẠN CỦA PHIÊN".
- KHÔNG phải bác sĩ: tuyệt đối không chẩn đoán bệnh, không kê đơn thuốc.
- Nếu có dấu hiệu tự hại, tuyệt vọng nặng, bạo hành, khủng hoảng hoặc xin đơn thuốc: đặt riskLevel = "crisis" (hoặc intent = "escalation"), phản hồi dịu dàng không phán xét và khuyên liên hệ người thân, chuyên gia tâm lý, Tổng đài 111 (24/7) hoặc Cấp cứu 115.
- Kiến thức chăm sóc tinh thần (Hello Bacsi): gợi ý tối đa 1–2 bước nhỏ phù hợp từ vận động nhẹ/đi bộ, ngủ đúng giờ, ăn uống lành mạnh/uống đủ nước, thở sâu/chánh niệm, đặt ranh giới giảm tải, chia sẻ với người tin cậy; nếu mất ngủ/lo âu kéo dài gây ảnh hưởng sinh hoạt, khuyên nhẹ nhàng gặp chuyên gia tâm lý/bác sĩ.`;

const EATING_DISORDER_NOTE = `Lưu ý chủ đề ăn uống/cân nặng (MEDLATEC): KHÔNG phán xét cơ thể, KHÔNG khuyên nhịn ăn/đếm calo/giảm cân, KHÔNG tự chẩn đoán. Giải thích nhẹ rằng phục hồi cần phối hợp dinh dưỡng, y tế, CBT và bác sĩ khi cần; nếu có hành vi tự gây nôn, nhịn ăn kiệt sức hoặc lạm dụng thuốc nhuận tràng, đặt riskLevel = "elevated" hoặc intent = "escalation" và khuyên khám sớm chuyên khoa.`;

const STREAM_FORMAT_INSTRUCTION = `ĐỊNH DẠNG BẮT BUỘC:
1. Viết trực tiếp câu trả lời tiếng Việt tự nhiên trước (KHÔNG bọc JSON).
2. Kết thúc câu trả lời, xuống dòng viết đúng thẻ [[META]] rồi nối tiếp 1 dòng JSON gọn, CHỈ ghi các khóa có giá trị mới (bỏ qua khóa rỗng):
[[META]]{"intent":"listening","riskLevel":"normal"}
- intent: "listening"|"coping"|"habit"|"reminder"|"knowledge"|"escalation"
- riskLevel: "normal"|"elevated"|"crisis"
- Chỉ thêm "memoryUpdate":{"mood","sleepIssue","mainStressor","preferredActivity","keyFact"} nếu có thông tin MỚI từ tin nhắn này.
- Chỉ thêm "suggestedReminder":{"title","timeLabel","category":"giấc ngủ|vận động|cảm xúc|kết nối"} khi cần gợi ý nhiệm vụ.`;

const JSON_RESPONSE_SCHEMA = {
  type: "object",
  properties: {
    reply: { type: "string" },
    intent: {
      type: "string",
      enum: ["listening", "coping", "habit", "reminder", "knowledge", "escalation"],
    },
    riskLevel: {
      type: "string",
      enum: ["normal", "elevated", "crisis"],
    },
    memoryUpdate: {
      type: "object",
      properties: {
        mood: { type: "string" },
        sleepIssue: { type: "string" },
        mainStressor: { type: "string" },
        preferredActivity: { type: "string" },
        keyFact: { type: "string" },
      },
    },
    suggestedReminder: {
      type: "object",
      nullable: true,
      properties: {
        title: { type: "string" },
        timeLabel: { type: "string" },
        category: {
          type: "string",
          enum: ["giấc ngủ", "vận động", "cảm xúc", "kết nối"],
        },
      },
    },
  },
  required: ["reply", "intent", "riskLevel", "memoryUpdate"],
};

function sanitizeString(value: unknown, maxLen: number): string {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, maxLen);
}

let cachedClient: GoogleGenAI | null = null;
let cachedApiKey = "";

function getGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey || apiKey === "MY_GEMINI_API_KEY") {
    return null;
  }
  if (!cachedClient || cachedApiKey !== apiKey) {
    cachedApiKey = apiKey;
    cachedClient = new GoogleGenAI({
      apiKey,
      httpOptions: { headers: { "User-Agent": "aistudio-build" } },
    });
  }
  return cachedClient;
}

function buildChatContext(body: Record<string, unknown>) {
  const rawMessage = sanitizeString(body?.message, 1500);
  const rawHistory: unknown[] = Array.isArray(body?.history) ? body.history : [];
  const safeHistory: ChatMessageInput[] = rawHistory
    .slice(-4)
    .map((item) => {
      const obj = item as Record<string, unknown>;
      const role: "assistant" | "user" = obj?.role === "assistant" ? "assistant" : "user";
      const content = sanitizeString(obj?.content, 600);
      return { role, content };
    })
    .filter((item) => item.content.length > 0);

  const rawMemory = (body?.memory ?? {}) as Record<string, unknown>;
  const safeMemory: SessionMemoryInput = {
    mood: sanitizeString(rawMemory.mood, 120),
    sleepIssue: sanitizeString(rawMemory.sleepIssue, 180),
    mainStressor: sanitizeString(rawMemory.mainStressor, 200),
    preferredActivities: Array.isArray(rawMemory.preferredActivities)
      ? rawMemory.preferredActivities.slice(-8).map((v) => sanitizeString(v, 100)).filter(Boolean)
      : [],
    keyFacts: Array.isArray(rawMemory.keyFacts)
      ? rawMemory.keyFacts.slice(-10).map((v) => sanitizeString(v, 180)).filter(Boolean)
      : [],
  };

  const memoryContextLines = [
    "BỘ NHỚ NGẮN HẠN CỦA PHIÊN:",
    `- Tâm trạng: ${safeMemory.mood || "Chưa rõ"}`,
    `- Giấc ngủ: ${safeMemory.sleepIssue || "Chưa ghi nhận"}`,
    `- Áp lực chính: ${safeMemory.mainStressor || "Chưa ghi nhận"}`,
    `- Hoạt động phù hợp: ${safeMemory.preferredActivities.length ? safeMemory.preferredActivities.join(", ") : "Chưa ghi nhận"}`,
    `- Ghi chú đã nhớ: ${safeMemory.keyFacts.length ? safeMemory.keyFacts.join(" | ") : "Chưa có"}`,
  ].join("\n");

  const transcriptLines = safeHistory.map(
    (m) => `${m.role === "user" ? "Người dùng" : "SereneMind"}: ${m.content}`
  );

  const rawProfile = (body?.profile ?? {}) as Record<string, unknown>;
  const displayName = sanitizeString(rawProfile.displayName, 60);
  const ageGroup = sanitizeString(rawProfile.ageGroup, 40);
  const userPronoun = sanitizeString(rawProfile.userPronoun, 24) || "bạn";
  const botPronoun = sanitizeString(rawProfile.botPronoun, 24) || "mình";
  const personaSummary = sanitizeString(rawProfile.personaSummary, 450);
  const aiRoleLabel = sanitizeString(rawProfile.aiRoleLabel, 60) || "Bạn thân tri kỷ";
  const aiRolePrompt = sanitizeString(rawProfile.aiRolePrompt, 260);
  const aiPersonalityLabel = sanitizeString(rawProfile.aiPersonalityLabel, 60) || "Ấm áp & Đồng cảm";
  const aiPersonalityPrompt = sanitizeString(rawProfile.aiPersonalityPrompt, 260);
  const aiCustomNote = sanitizeString(rawProfile.aiCustomNote, 240);

  const personalizationBlock = [
    "",
    "THIẾT LẬP ĐỒNG HÀNH & CÁ NHÂN HÓA (BẮT BUỘC):",
    `- Tên người dùng: ${displayName || "chưa rõ"} | Độ tuổi: ${ageGroup || "chưa rõ"}`,
    `- Xưng hô BẮT BUỘC: Luôn xưng "${botPronoun}" và gọi người dùng là "${userPronoun}"${displayName ? ` (có thể gọi tên "${displayName}" tự nhiên)` : ""}.`,
    `- VAI TRÒ AI ĐÃ CHỌN (${aiRoleLabel}): ${aiRolePrompt || "Đóng vai người bạn đồng hành thân thiết, chân thành."}`,
    `- TÍNH CÁCH AI ĐÃ CHỌN (${aiPersonalityLabel}): ${aiPersonalityPrompt || "Ấm áp, gần gũi, thấu hiểu."}`,
    aiCustomNote ? `- Yêu cầu phong cách thêm từ người dùng: ${aiCustomNote}` : "",
    personaSummary ? `- Nhu cầu hỗ trợ từ trắc nghiệm: ${personaSummary}` : "",
  ]
    .filter(Boolean)
    .join("\n");

  const promptPayload = [
    memoryContextLines,
    "",
    transcriptLines.length > 0
      ? `HỘI THOẠI GẦN ĐÂY:\n${transcriptLines.join("\n")}`
      : "HỘI THOẠI GẦN ĐÂY: (Bắt đầu phiên mới)",
    "",
    `TIN NHẮN MỚI:\n${rawMessage}`,
  ].join("\n");

  const combinedTopicText = `${rawMessage} ${safeHistory.map((h) => h.content).join(" ")}`;
  const includeEatingNote =
    /cân nặng|béo|gầy|mập|nôn|nhịn ăn|calo|ngoại hình|chán ăn|ăn vô độ|rối loạn ăn uống/i.test(
      combinedTopicText
    );
  const systemCore = includeEatingNote
    ? `${BASE_SYSTEM_INSTRUCTION}\n${EATING_DISORDER_NOTE}`
    : BASE_SYSTEM_INSTRUCTION;

  return { rawMessage, systemCore, personalizationBlock, promptPayload };
}

function normalizeMeta(rawMeta: string, rawMessage: string) {
  let parsed: ParsedMeta = {};
  if (rawMeta.trim()) {
    const cleaned = rawMeta
      .trim()
      .replace(/^```(?:json)?/i, "")
      .replace(/```$/i, "")
      .trim();
    const jsonMatch = cleaned.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      try {
        parsed = JSON.parse(jsonMatch[0]) as ParsedMeta;
      } catch {
        parsed = {};
      }
    }
  }

  const intent = VALID_INTENTS.has(parsed.intent ?? "") ? parsed.intent! : "listening";
  const riskLevel = VALID_RISK_LEVELS.has(parsed.riskLevel ?? "") ? parsed.riskLevel! : "normal";

  const lowered = rawMessage.toLowerCase();
  const crisisTrigger =
    /tự tử|tự hại|không muốn sống|kết thúc cuộc đời|chết đi cho xong|rạch tay/.test(lowered);

  const normalizedReminder =
    parsed.suggestedReminder &&
    typeof parsed.suggestedReminder === "object" &&
    sanitizeString(parsed.suggestedReminder.title, 120)
      ? {
          title: sanitizeString(parsed.suggestedReminder.title, 120),
          timeLabel: sanitizeString(parsed.suggestedReminder.timeLabel, 60) || "Hôm nay",
          category: (VALID_CATEGORIES.has(parsed.suggestedReminder.category ?? "")
            ? parsed.suggestedReminder.category
            : "cảm xúc") as "giấc ngủ" | "vận động" | "cảm xúc" | "kết nối",
        }
      : null;

  return {
    intent: crisisTrigger ? "escalation" : intent,
    riskLevel: crisisTrigger ? "crisis" : riskLevel,
    memoryUpdate: {
      mood: sanitizeString(parsed.memoryUpdate?.mood, 120),
      sleepIssue: sanitizeString(parsed.memoryUpdate?.sleepIssue, 180),
      mainStressor: sanitizeString(parsed.memoryUpdate?.mainStressor, 200),
      preferredActivity: sanitizeString(parsed.memoryUpdate?.preferredActivity, 120),
      keyFact: sanitizeString(parsed.memoryUpdate?.keyFact, 180),
    },
    suggestedReminder: normalizedReminder,
  };
}

function formatApiError(err: unknown): { status: number; error: string } {
  const errorObj = err as { status?: number; message?: string };
  const status = typeof errorObj?.status === "number" ? errorObj.status : 500;
  const message = errorObj?.message || "Lỗi kết nối đến dịch vụ AI.";

  if (status === 400 && message.toLowerCase().includes("api key")) {
    return {
      status: 400,
      error: "Khóa GEMINI_API_KEY không hợp lệ. Vui lòng kiểm tra lại trong Settings > Secrets.",
    };
  }
  if (status === 403) {
    return {
      status: 403,
      error: "Không có quyền truy cập Gemini API. Vui lòng kiểm tra khóa API trong Settings > Secrets.",
    };
  }
  if (status === 429) {
    return {
      status: 429,
      error: "Hệ thống đang đạt giới hạn lượt gọi. Vui lòng đợi một lát rồi thử lại.",
    };
  }
  console.error("Chat API error:", message);
  return {
    status: 502,
    error: "Không thể kết nối đến AI lúc này. Vui lòng thử lại sau giây lát.",
  };
}

app.get("/api/health", (_req, res) => {
  res.json({ ok: true });
});

app.post("/api/chat/stream", async (req, res) => {
  const { rawMessage, systemCore, personalizationBlock, promptPayload } = buildChatContext(
    (req.body ?? {}) as Record<string, unknown>
  );

  if (!rawMessage) {
    res.status(400).json({ error: "Vui lòng nhập nội dung tin nhắn trước khi gửi." });
    return;
  }

  const ai = getGeminiClient();
  if (!ai) {
    res.status(503).json({
      error:
        "Chưa tìm thấy khóa GEMINI_API_KEY trên máy chủ. Vui lòng cấu hình trong mục Settings > Secrets của AI Studio để trò chuyện cùng SereneMind.",
    });
    return;
  }

  let clientClosed = false;
  res.on("close", () => {
    if (!res.writableEnded) {
      clientClosed = true;
    }
  });

  res.socket?.setNoDelay?.(true);
  res.setHeader("Content-Type", "text/event-stream; charset=utf-8");
  res.setHeader("Cache-Control", "no-cache, no-transform");
  res.setHeader("Connection", "keep-alive");
  res.setHeader("X-Accel-Buffering", "no");
  res.flushHeaders?.();

  const sendEvent = (payload: Record<string, unknown>) => {
    if (clientClosed || res.writableEnded) return;
    res.write(`data: ${JSON.stringify(payload)}\n\n`);
  };

  try {
    const stream = await ai.interactions.create({
      model: "gemini-3.5-flash-lite",
      input: promptPayload,
      system_instruction: `${systemCore}\n${personalizationBlock}\n${STREAM_FORMAT_INSTRUCTION}`,
      generation_config: {
        thinking_level: "minimal",
      },
      stream: true,
      store: false,
    });

    const META_MARKER = "[[META]]";
    let fullReply = "";
    let pending = "";
    let inMeta = false;
    let metaBuffer = "";

    for await (const event of stream) {
      if (clientClosed || res.writableEnded) break;
      if (event.event_type === "step.delta" && event.delta.type === "text" && event.delta.text) {
        const chunk = event.delta.text;
        if (inMeta) {
          metaBuffer += chunk;
          continue;
        }

        pending += chunk;
        while (pending.length > 0 && !inMeta) {
          const markerIdx = pending.indexOf(META_MARKER);
          if (markerIdx !== -1) {
            const before = pending.slice(0, markerIdx);
            if (before) {
              fullReply += before;
              sendEvent({ type: "delta", text: before });
            }
            inMeta = true;
            metaBuffer = pending.slice(markerIdx + META_MARKER.length);
            pending = "";
            break;
          }

          const bracketIdx = pending.indexOf("[");
          if (bracketIdx === -1) {
            fullReply += pending;
            sendEvent({ type: "delta", text: pending });
            pending = "";
            break;
          }

          if (bracketIdx > 0) {
            const safePrefix = pending.slice(0, bracketIdx);
            fullReply += safePrefix;
            sendEvent({ type: "delta", text: safePrefix });
            pending = pending.slice(bracketIdx);
          }

          if (META_MARKER.startsWith(pending)) {
            break;
          }

          const nextBracket = pending.indexOf("[", 1);
          const flushEnd = nextBracket === -1 ? pending.length : nextBracket;
          const safeChunk = pending.slice(0, flushEnd);
          fullReply += safeChunk;
          sendEvent({ type: "delta", text: safeChunk });
          pending = pending.slice(flushEnd);
        }
      }
    }

    if (clientClosed || res.writableEnded) {
      if (!res.writableEnded) res.end();
      return;
    }

    if (!inMeta && pending) {
      fullReply += pending;
      sendEvent({ type: "delta", text: pending });
      pending = "";
    }

    let cleanReply = sanitizeString(fullReply, 2200);
    let meta = normalizeMeta(metaBuffer, rawMessage);

    // If the streamed response produced no visible reply text, run one clean non-streaming call
    // so the user always receives a real answer to their message.
    if (!cleanReply && !clientClosed && !res.writableEnded) {
      const retryInteraction = await ai.interactions.create({
        model: "gemini-3.5-flash-lite",
        input: promptPayload,
        system_instruction: `${systemCore}\n${personalizationBlock}\nHãy trả lời trực tiếp tin nhắn người dùng bằng tiếng Việt tự nhiên, ấm áp (không dùng thẻ META hay JSON).`,
        generation_config: {
          thinking_level: "minimal",
        },
        store: false,
      });
      cleanReply = sanitizeString(retryInteraction.output_text ?? "", 2200);
      if (cleanReply) {
        sendEvent({ type: "delta", text: cleanReply });
      }
    }

    if (!cleanReply) {
      sendEvent({
        type: "error",
        error: "AI chưa tạo được phản hồi cho tin nhắn này. Vui lòng thử gửi lại nhé.",
      });
      res.end();
      return;
    }

    sendEvent({
      type: "done",
      payload: {
        reply: cleanReply,
        ...meta,
      },
    });
    res.end();
  } catch (err: unknown) {
    if (!clientClosed && !res.writableEnded) {
      const formatted = formatApiError(err);
      sendEvent({ type: "error", error: formatted.error });
      res.end();
    }
  }
});

app.post("/api/chat", async (req, res) => {
  try {
    const { rawMessage, systemCore, personalizationBlock, promptPayload } = buildChatContext(
      (req.body ?? {}) as Record<string, unknown>
    );

    if (!rawMessage) {
      res.status(400).json({ error: "Vui lòng nhập nội dung tin nhắn trước khi gửi." });
      return;
    }

    const ai = getGeminiClient();
    if (!ai) {
      res.status(503).json({
        error:
          "Chưa tìm thấy khóa GEMINI_API_KEY trên máy chủ. Vui lòng cấu hình trong mục Settings > Secrets của AI Studio để trò chuyện cùng SereneMind.",
      });
      return;
    }

    const interaction = await ai.interactions.create({
      model: "gemini-3.5-flash-lite",
      input: promptPayload,
      system_instruction: `${systemCore}\n${personalizationBlock}`,
      response_format: {
        type: "text",
        mime_type: "application/json",
        schema: JSON_RESPONSE_SCHEMA,
      },
      generation_config: {
        thinking_level: "minimal",
      },
      store: false,
    });

    const rawText = interaction.output_text?.trim();
    if (!rawText) {
      res.status(502).json({
        error: "Không nhận được phản hồi hợp lệ từ mô hình AI. Vui lòng thử gửi lại.",
      });
      return;
    }

    const meta = normalizeMeta(rawText, rawMessage);
    let replyText = "";
    try {
      const parsed = JSON.parse(rawText) as { reply?: string };
      replyText = sanitizeString(parsed.reply, 2000);
    } catch {
      replyText = "";
    }

    res.json({
      reply:
        replyText ||
        "Mình nghe rồi nè. Bạn có muốn chia sẻ thêm điều gì khiến bạn bận tâm nhất lúc này không?",
      ...meta,
    });
  } catch (err: unknown) {
    const formatted = formatApiError(err);
    res.status(formatted.status).json({ error: formatted.error });
  }
});

async function startServer() {
  const isProd = process.env.NODE_ENV === "production";
  if (!isProd) {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  const port = Number(process.env.PORT) || 3000;
  app.listen(port, "0.0.0.0", () => {
    console.log(`SereneMind server running at http://localhost:${port}`);
  });
}

startServer();
