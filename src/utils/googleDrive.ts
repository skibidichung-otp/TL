import type { StoredUserData } from "../types";

export interface DriveFileItem {
  id: string;
  name: string;
  mimeType: string;
  modifiedTime?: string;
  size?: string;
  webViewLink?: string;
}

export class DriveApiError extends Error {
  status: number;
  constructor(message: string, status: number) {
    super(message);
    this.status = status;
  }
}

const DRIVE_FILES_API = "https://www.googleapis.com/drive/v3/files";
const DRIVE_UPLOAD_API = "https://www.googleapis.com/upload/drive/v3/files";

async function parseDriveError(res: Response, fallback: string): Promise<DriveApiError> {
  let msg = fallback;
  try {
    const json = await res.json();
    if (json?.error?.message) {
      msg = String(json.error.message);
    }
  } catch {
    // Ignore non-JSON error body
  }
  return new DriveApiError(msg, res.status);
}

export async function listDriveFiles(
  accessToken: string,
  options: { search?: string; onlyBackups?: boolean } = {}
): Promise<DriveFileItem[]> {
  const conditions: string[] = ["trashed = false"];

  if (options.onlyBackups) {
    conditions.push("name contains 'serenemind-backup'");
  }

  if (options.search && options.search.trim()) {
    const escaped = options.search.trim().replace(/'/g, "\\'");
    conditions.push(`name contains '${escaped}'`);
  }

  const params = new URLSearchParams({
    pageSize: "40",
    orderBy: "modifiedTime desc",
    fields: "files(id,name,mimeType,modifiedTime,size,webViewLink)",
    q: conditions.join(" and "),
  });

  const res = await fetch(`${DRIVE_FILES_API}?${params.toString()}`, {
    headers: { Authorization: `Bearer ${accessToken}` },
  });

  if (!res.ok) {
    throw await parseDriveError(res, "Không thể tải danh sách tệp từ Google Drive.");
  }

  const data = await res.json();
  return Array.isArray(data?.files) ? (data.files as DriveFileItem[]) : [];
}

export async function uploadBackupToDrive(
  accessToken: string,
  userData: StoredUserData,
  customFileName?: string
): Promise<DriveFileItem> {
  const now = new Date();
  const stamp = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(
    now.getDate()
  ).padStart(2, "0")}_${String(now.getHours()).padStart(2, "0")}-${String(
    now.getMinutes()
  ).padStart(2, "0")}`;
  const safeKey = (userData.profile.userKey || "user").replace(/[^a-zA-Z0-9_-]/g, "_");
  const fileName = customFileName?.trim() || `serenemind-backup-${safeKey}-${stamp}.json`;

  const metadata = {
    name: fileName.endsWith(".json") ? fileName : `${fileName}.json`,
    mimeType: "application/json",
    description: "Bản sao lưu dữ liệu SereneMind (tâm trạng, nhật ký, vườn hoa & thuỷ cung).",
  };

  const payload = {
    app: "SereneMind",
    schemaVersion: 1,
    exportedAt: now.toISOString(),
    data: userData,
  };

  const boundary = `serenemind_boundary_${Date.now()}`;
  const body =
    `--${boundary}\r\n` +
    "Content-Type: application/json; charset=UTF-8\r\n\r\n" +
    `${JSON.stringify(metadata)}\r\n` +
    `--${boundary}\r\n` +
    "Content-Type: application/json; charset=UTF-8\r\n\r\n" +
    `${JSON.stringify(payload, null, 2)}\r\n` +
    `--${boundary}--`;

  const res = await fetch(
    `${DRIVE_UPLOAD_API}?uploadType=multipart&fields=id,name,mimeType,modifiedTime,size,webViewLink`,
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${accessToken}`,
        "Content-Type": `multipart/related; boundary=${boundary}`,
      },
      body,
    }
  );

  if (!res.ok) {
    throw await parseDriveError(res, "Không thể tạo bản sao lưu trên Google Drive.");
  }

  return (await res.json()) as DriveFileItem;
}

export async function updateBackupOnDrive(
  accessToken: string,
  fileId: string,
  userData: StoredUserData
): Promise<DriveFileItem> {
  const payload = {
    app: "SereneMind",
    schemaVersion: 1,
    exportedAt: new Date().toISOString(),
    data: userData,
  };

  const res = await fetch(
    `${DRIVE_UPLOAD_API}/${encodeURIComponent(fileId)}?uploadType=media&fields=id,name,mimeType,modifiedTime,size,webViewLink`,
    {
      method: "PATCH",
      headers: {
        Authorization: `Bearer ${accessToken}`,
        "Content-Type": "application/json; charset=UTF-8",
      },
      body: JSON.stringify(payload, null, 2),
    }
  );

  if (!res.ok) {
    throw await parseDriveError(res, "Không thể cập nhật tệp sao lưu trên Google Drive.");
  }

  return (await res.json()) as DriveFileItem;
}

export async function downloadBackupFromDrive(
  accessToken: string,
  fileId: string
): Promise<StoredUserData> {
  const res = await fetch(`${DRIVE_FILES_API}/${encodeURIComponent(fileId)}?alt=media`, {
    headers: { Authorization: `Bearer ${accessToken}` },
  });

  if (!res.ok) {
    throw await parseDriveError(res, "Không thể tải nội dung bản sao lưu từ Google Drive.");
  }

  const parsed = await res.json();
  const data = parsed?.data ?? parsed;

  if (!data || typeof data !== "object" || !data.profile || !Array.isArray(data.gardenPlots)) {
    throw new DriveApiError("Tệp này không phải bản sao lưu hợp lệ của SereneMind.", 400);
  }

  return data as StoredUserData;
}

export async function deleteDriveFile(accessToken: string, fileId: string): Promise<void> {
  const res = await fetch(`${DRIVE_FILES_API}/${encodeURIComponent(fileId)}`, {
    method: "DELETE",
    headers: { Authorization: `Bearer ${accessToken}` },
  });

  if (!res.ok && res.status !== 204) {
    throw await parseDriveError(res, "Không thể xoá tệp khỏi Google Drive.");
  }
}

export function formatDriveFileSize(sizeStr?: string): string {
  if (!sizeStr) return "—";
  const bytes = Number(sizeStr);
  if (!Number.isFinite(bytes) || bytes <= 0) return "—";
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export function formatDriveDate(iso?: string): string {
  if (!iso) return "—";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "—";
  return d.toLocaleString("vi-VN", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}
