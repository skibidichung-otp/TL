import type { User } from "firebase/auth";
import {
  AlertTriangle,
  CheckCircle2,
  Cloud,
  CloudUpload,
  Download,
  ExternalLink,
  FileJson,
  FileText,
  FolderOpen,
  Loader2,
  LogOut,
  RefreshCw,
  Search,
  Trash2,
  Upload,
  X,
} from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import type { StoredUserData } from "../types";
import {
  DriveApiError,
  type DriveFileItem,
  deleteDriveFile,
  downloadBackupFromDrive,
  formatDriveDate,
  formatDriveFileSize,
  listDriveFiles,
  updateBackupOnDrive,
  uploadBackupToDrive,
} from "../utils/googleDrive";
import { GoogleSignInButton } from "./GoogleSignInButton";

interface GoogleDriveModalProps {
  open: boolean;
  onClose: () => void;
  googleUser: User | null;
  accessToken: string | null;
  isSigningIn: boolean;
  authNotice: string | null;
  currentUserData: StoredUserData | null;
  onSignIn: () => void;
  onSignOut: () => void;
  onAuthExpired: () => void;
  onRestoreBackup: (data: StoredUserData) => void;
}

type ConfirmAction =
  | { type: "delete"; file: DriveFileItem }
  | { type: "overwrite"; file: DriveFileItem }
  | { type: "restore"; file: DriveFileItem };

export function GoogleDriveModal({
  open,
  onClose,
  googleUser,
  accessToken,
  isSigningIn,
  authNotice,
  currentUserData,
  onSignIn,
  onSignOut,
  onAuthExpired,
  onRestoreBackup,
}: GoogleDriveModalProps) {
  const [filterMode, setFilterMode] = useState<"backups" | "all">("backups");
  const [searchTerm, setSearchTerm] = useState("");
  const [files, setFiles] = useState<DriveFileItem[]>([]);
  const [isLoadingFiles, setIsLoadingFiles] = useState(false);
  const [isMutating, setIsMutating] = useState(false);
  const [feedback, setFeedback] = useState<{ type: "ok" | "err"; text: string } | null>(null);
  const [confirmAction, setConfirmAction] = useState<ConfirmAction | null>(null);

  const fetchFiles = useCallback(async () => {
    if (!accessToken) return;
    setIsLoadingFiles(true);
    setFeedback(null);
    try {
      const list = await listDriveFiles(accessToken, {
        onlyBackups: filterMode === "backups",
        search: searchTerm,
      });
      setFiles(list);
    } catch (err) {
      if (err instanceof DriveApiError && err.status === 401) {
        onAuthExpired();
        setFeedback({
          type: "err",
          text: "Phiên kết nối Google Drive đã hết hạn. Vui lòng đăng nhập lại.",
        });
      } else {
        setFeedback({
          type: "err",
          text:
            err instanceof Error
              ? err.message
              : "Không thể tải tệp từ Google Drive. Vui lòng thử lại.",
        });
      }
    } finally {
      setIsLoadingFiles(false);
    }
  }, [accessToken, filterMode, searchTerm, onAuthExpired]);

  useEffect(() => {
    if (open && accessToken) {
      void fetchFiles();
    }
  }, [open, accessToken, filterMode, fetchFiles]);

  useEffect(() => {
    if (!open) {
      setConfirmAction(null);
      setFeedback(null);
    }
  }, [open]);

  if (!open) return null;

  const handleCreateBackup = async () => {
    if (!accessToken || !currentUserData) return;
    setIsMutating(true);
    setFeedback(null);
    try {
      const created = await uploadBackupToDrive(accessToken, currentUserData);
      setFeedback({
        type: "ok",
        text: `Đã sao lưu thành công tệp "${created.name}" lên Google Drive!`,
      });
      setFilterMode("backups");
      await fetchFiles();
    } catch (err) {
      if (err instanceof DriveApiError && err.status === 401) {
        onAuthExpired();
      }
      setFeedback({
        type: "err",
        text: err instanceof Error ? err.message : "Sao lưu thất bại.",
      });
    } finally {
      setIsMutating(false);
    }
  };

  const executeConfirmedAction = async () => {
    if (!confirmAction || !accessToken) return;
    const action = confirmAction;
    setConfirmAction(null);
    setIsMutating(true);
    setFeedback(null);

    try {
      if (action.type === "delete") {
        await deleteDriveFile(accessToken, action.file.id);
        setFeedback({
          type: "ok",
          text: `Đã xoá tệp "${action.file.name}" khỏi Google Drive.`,
        });
        await fetchFiles();
      } else if (action.type === "overwrite" && currentUserData) {
        await updateBackupOnDrive(accessToken, action.file.id, currentUserData);
        setFeedback({
          type: "ok",
          text: `Đã cập nhật nội dung mới cho tệp "${action.file.name}".`,
        });
        await fetchFiles();
      } else if (action.type === "restore") {
        const restored = await downloadBackupFromDrive(accessToken, action.file.id);
        onRestoreBackup(restored);
        setFeedback({
          type: "ok",
          text: `Đã khôi phục dữ liệu từ "${action.file.name}" thành công!`,
        });
      }
    } catch (err) {
      if (err instanceof DriveApiError && err.status === 401) {
        onAuthExpired();
      }
      setFeedback({
        type: "err",
        text: err instanceof Error ? err.message : "Thao tác trên Google Drive không thành công.",
      });
    } finally {
      setIsMutating(false);
    }
  };

  const isBackupJson = (file: DriveFileItem) =>
    file.name.toLowerCase().includes("serenemind-backup") &&
    (file.mimeType === "application/json" || file.name.toLowerCase().endsWith(".json"));

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Quản lý Google Drive"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#2D233E]/40 dark:bg-black/65 backdrop-blur-[3px]"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-[680px] max-h-[88vh] flex flex-col rounded-[32px] bg-white dark:bg-[#231C31] border border-[#E4DBF2] dark:border-[#3A2F50] shadow-[0_24px_60px_-18px_rgba(92,70,150,0.34)] dark:shadow-[0_24px_60px_-14px_rgba(0,0,0,0.8)] overflow-hidden animate-popup-in"
      >
        {/* Header */}
        <div className="px-6 py-5 border-b border-[#EFEAF7] dark:border-[#342A47] flex items-start justify-between gap-3 shrink-0">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-2xl bg-[#EBF3FE] dark:bg-[#1E2E4A] text-[#2B6CB0] dark:text-[#86B8F7] flex items-center justify-center shrink-0">
              <Cloud className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <h2 className="font-display text-xl font-extrabold text-[#2D233E] dark:text-[#F1ECF9]">
                Google Drive
              </h2>
              <p className="text-xs text-[#61547A] dark:text-[#BEB3D4] truncate">
                {googleUser && accessToken
                  ? `Đang kết nối: ${googleUser.displayName || googleUser.email}`
                  : "Sao lưu, khôi phục dữ liệu và duyệt tệp trên Google Drive của bạn"}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng"
            className="w-9 h-9 rounded-full flex items-center justify-center text-[#61547A] dark:text-[#BEB3D4] hover:bg-[#EFEAF7] dark:hover:bg-[#322847] transition-colors shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 overflow-y-auto flex-1 space-y-5">
          {!accessToken || !googleUser ? (
            <div className="rounded-[26px] bg-[#F6F3FA] dark:bg-[#1A1426] border border-[#E4DBF2] dark:border-[#382D4D] p-7 text-center flex flex-col items-center">
              <div className="w-14 h-14 rounded-2xl bg-white dark:bg-[#261E38] shadow-sm border border-[#E4DBF2] dark:border-[#3A2F50] flex items-center justify-center text-[#4285F4] mb-4">
                <FolderOpen className="w-7 h-7" />
              </div>
              <h3 className="font-display text-lg font-extrabold text-[#2D233E] dark:text-[#F1ECF9]">
                Kết nối Google Drive của bạn
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-[#61547A] dark:text-[#BEB3D4] max-w-md">
                Khi được bạn cho phép, SereneMind có thể truy cập Google Drive để lưu trữ bản sao
                lưu nhật ký, tâm trạng, vườn hoa, thuỷ cung và giúp bạn duyệt, khôi phục hoặc quản
                lý các tệp trên Drive trực tiếp tại đây.
              </p>

              {authNotice && (
                <p className="mt-3 text-xs font-semibold text-[#9B2C2C] dark:text-[#FCA5A5] bg-[#FEECEC] dark:bg-[#3B1F24] px-3.5 py-2 rounded-xl">
                  {authNotice}
                </p>
              )}

              <div className="mt-5">
                <GoogleSignInButton onClick={onSignIn} loading={isSigningIn} />
              </div>
            </div>
          ) : (
            <>
              {/* Account & Primary backup action */}
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-[#F4F8FE] dark:bg-[#1B263B] border border-[#D4E4FC] dark:border-[#314466] px-4 py-3">
                <div className="flex items-center gap-2.5 min-w-0">
                  {googleUser.photoURL ? (
                    <img
                      src={googleUser.photoURL}
                      alt=""
                      referrerPolicy="no-referrer"
                      className="w-8 h-8 rounded-full object-cover shrink-0 border border-white/80"
                    />
                  ) : (
                    <div className="w-8 h-8 rounded-full bg-[#4285F4]/15 text-[#2B6CB0] dark:text-[#93C5FD] flex items-center justify-center text-xs font-bold shrink-0">
                      {(googleUser.displayName || googleUser.email || "G").charAt(0).toUpperCase()}
                    </div>
                  )}
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-[#2D233E] dark:text-[#F1ECF9] truncate">
                      {googleUser.displayName || "Tài khoản Google"}
                    </p>
                    <p className="text-[11px] text-[#61547A] dark:text-[#B5C6E0] truncate">
                      {googleUser.email}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  {currentUserData && (
                    <button
                      type="button"
                      onClick={handleCreateBackup}
                      disabled={isMutating}
                      className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-bold text-white bg-[#2B6CB0] hover:bg-[#225891] rounded-full shadow-xs disabled:opacity-50 transition-colors whitespace-nowrap"
                    >
                      {isMutating ? (
                        <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      ) : (
                        <CloudUpload className="w-3.5 h-3.5" />
                      )}
                      Sao lưu ngay
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={onSignOut}
                    title="Ngắt kết nối Google Drive"
                    className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-[#61547A] dark:text-[#C5D1E8] bg-white dark:bg-[#263552] border border-[#D8E2F2] dark:border-[#394E73] rounded-full hover:bg-[#EEF2F9] dark:hover:bg-[#314366] transition-colors whitespace-nowrap"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                    Đăng xuất
                  </button>
                </div>
              </div>

              {feedback && (
                <div
                  className={`flex items-center gap-2 px-4 py-2.5 rounded-2xl text-xs font-semibold ${
                    feedback.type === "ok"
                      ? "bg-[#E9F7F1] dark:bg-[#1D352E] text-[#235443] dark:text-[#A9E5CE]"
                      : "bg-[#FEECEC] dark:bg-[#3B1F24] text-[#9B2C2C] dark:text-[#FCA5A5]"
                  }`}
                >
                  {feedback.type === "ok" ? (
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                  ) : (
                    <AlertTriangle className="w-4 h-4 shrink-0" />
                  )}
                  <span>{feedback.text}</span>
                </div>
              )}

              {/* Filters & search */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="inline-flex items-center gap-1 p-1 rounded-full bg-[#EFEAF7] dark:bg-[#1A1426] border border-[#E4DBF2] dark:border-[#342A47] self-start">
                  <button
                    type="button"
                    onClick={() => setFilterMode("backups")}
                    className={`px-3.5 py-1.5 text-xs font-bold rounded-full transition-colors ${
                      filterMode === "backups"
                        ? "bg-white dark:bg-[#372B52] text-[#5B4695] dark:text-[#F1ECF9] shadow-xs"
                        : "text-[#61547A] dark:text-[#B5A9CC]"
                    }`}
                  >
                    Bản sao lưu
                  </button>
                  <button
                    type="button"
                    onClick={() => setFilterMode("all")}
                    className={`px-3.5 py-1.5 text-xs font-bold rounded-full transition-colors ${
                      filterMode === "all"
                        ? "bg-white dark:bg-[#372B52] text-[#5B4695] dark:text-[#F1ECF9] shadow-xs"
                        : "text-[#61547A] dark:text-[#B5A9CC]"
                    }`}
                  >
                    Tất cả tệp Drive
                  </button>
                </div>

                <div className="flex items-center gap-2 flex-1 sm:max-w-[280px]">
                  <div className="relative flex-1">
                    <Search className="w-3.5 h-3.5 text-[#8E81A5] absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter") void fetchFiles();
                      }}
                      placeholder="Tìm tên tệp..."
                      className="w-full pl-8 pr-3 py-1.5 text-xs rounded-full bg-[#F6F3FA] dark:bg-[#1A1426] border border-[#E4DBF2] dark:border-[#3B3052] text-[#2D233E] dark:text-[#F1ECF9] focus:outline-none focus:border-[#6D58A8]"
                    />
                  </div>
                  <button
                    type="button"
                    onClick={() => void fetchFiles()}
                    disabled={isLoadingFiles}
                    title="Làm mới danh sách"
                    aria-label="Làm mới danh sách"
                    className="w-8 h-8 rounded-full inline-flex items-center justify-center bg-[#EFEAF7] dark:bg-[#2F2544] text-[#5B4695] dark:text-[#DFD5F5] hover:bg-[#E4DBF2] transition-colors shrink-0 disabled:opacity-50"
                  >
                    <RefreshCw className={`w-3.5 h-3.5 ${isLoadingFiles ? "animate-spin" : ""}`} />
                  </button>
                </div>
              </div>

              {/* Files list */}
              {isLoadingFiles ? (
                <div className="space-y-2.5">
                  {[0, 1, 2].map((idx) => (
                    <div
                      key={idx}
                      className="h-16 rounded-2xl bg-[#F6F3FA] dark:bg-[#1C1629] animate-pulse"
                    />
                  ))}
                </div>
              ) : files.length === 0 ? (
                <div className="rounded-2xl bg-[#F6F3FA] dark:bg-[#1C1629] border border-[#E4DBF2] dark:border-[#342A47] p-8 text-center space-y-2">
                  <FolderOpen className="w-8 h-8 mx-auto text-[#8E81A5]" />
                  <p className="font-display text-sm font-bold text-[#2D233E] dark:text-[#F1ECF9]">
                    {filterMode === "backups"
                      ? "Chưa có bản sao lưu SereneMind nào trên Drive"
                      : "Không tìm thấy tệp phù hợp"}
                  </p>
                  <p className="text-xs text-[#61547A] dark:text-[#BEB3D4]">
                    {filterMode === "backups"
                      ? "Nhấn “Sao lưu ngay” để lưu dữ liệu hiện tại lên Google Drive."
                      : "Thử đổi từ khoá tìm kiếm hoặc làm mới danh sách."}
                  </p>
                </div>
              ) : (
                <div className="space-y-2">
                  {files.map((file) => {
                    const backup = isBackupJson(file);
                    return (
                      <div
                        key={file.id}
                        className="rounded-2xl bg-[#FBF9FE] dark:bg-[#1C1629] border border-[#E4DBF2] dark:border-[#352B4A] px-4 py-3 flex flex-wrap items-center justify-between gap-3"
                      >
                        <div className="flex items-center gap-3 min-w-0 flex-1">
                          <div
                            className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
                              backup
                                ? "bg-[#E9F7F1] dark:bg-[#1D352E] text-[#276652] dark:text-[#7AD1B3]"
                                : "bg-[#EFEAF7] dark:bg-[#2F2544] text-[#5B4695] dark:text-[#C5B2F0]"
                            }`}
                          >
                            {backup ? (
                              <FileJson className="w-4 h-4" />
                            ) : (
                              <FileText className="w-4 h-4" />
                            )}
                          </div>
                          <div className="min-w-0">
                            <p className="text-xs font-bold text-[#2D233E] dark:text-[#F1ECF9] truncate">
                              {file.name}
                            </p>
                            <p className="text-[11px] text-[#786A91] dark:text-[#A497BC] tabular-nums">
                              {formatDriveDate(file.modifiedTime)} · {formatDriveFileSize(file.size)}
                            </p>
                          </div>
                        </div>

                        <div className="flex items-center gap-1.5 shrink-0">
                          {backup && (
                            <>
                              <button
                                type="button"
                                disabled={isMutating}
                                onClick={() => setConfirmAction({ type: "restore", file })}
                                title="Khôi phục dữ liệu từ bản sao lưu này"
                                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full text-[11px] font-bold bg-[#E9F7F1] dark:bg-[#1D352E] text-[#276652] dark:text-[#86DAB8] hover:bg-[#D5EFE4] transition-colors"
                              >
                                <Download className="w-3 h-3" />
                                Khôi phục
                              </button>
                              {currentUserData && (
                                <button
                                  type="button"
                                  disabled={isMutating}
                                  onClick={() => setConfirmAction({ type: "overwrite", file })}
                                  title="Cập nhật bản sao lưu này"
                                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full text-[11px] font-bold bg-[#EBF3FE] dark:bg-[#1E2E4A] text-[#2B6CB0] dark:text-[#8AB9F7] hover:bg-[#D8E8FC] transition-colors"
                                >
                                  <Upload className="w-3 h-3" />
                                  Ghi đè
                                </button>
                              )}
                            </>
                          )}

                          {file.webViewLink && (
                            <a
                              href={file.webViewLink}
                              target="_blank"
                              rel="noreferrer"
                              title="Mở trên Google Drive"
                              aria-label="Mở trên Google Drive"
                              className="w-7 h-7 rounded-full inline-flex items-center justify-center text-[#61547A] dark:text-[#BEB3D4] hover:bg-[#EFEAF7] dark:hover:bg-[#2F2544] transition-colors"
                            >
                              <ExternalLink className="w-3.5 h-3.5" />
                            </a>
                          )}

                          <button
                            type="button"
                            disabled={isMutating}
                            onClick={() => setConfirmAction({ type: "delete", file })}
                            title="Xoá khỏi Google Drive"
                            aria-label={`Xoá ${file.name}`}
                            className="w-7 h-7 rounded-full inline-flex items-center justify-center text-[#B91C1C] dark:text-[#FCA5A5] hover:bg-[#FEECEC] dark:hover:bg-[#3B1F24] transition-colors"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </>
          )}
        </div>
      </div>

      {/* Explicit Confirmation Dialog for Mutating / Destructive Drive Operations */}
      {confirmAction && (
        <div
          role="alertdialog"
          aria-modal="true"
          onClick={() => setConfirmAction(null)}
          className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md rounded-[28px] bg-white dark:bg-[#261E36] border border-[#E4DBF2] dark:border-[#3E3256] shadow-xl p-6 space-y-4 animate-popup-in"
          >
            <div className="flex items-start gap-3">
              <div
                className={`w-10 h-10 rounded-2xl flex items-center justify-center shrink-0 ${
                  confirmAction.type === "delete"
                    ? "bg-[#FEECEC] dark:bg-[#3B1F24] text-[#B91C1C] dark:text-[#FCA5A5]"
                    : "bg-[#FEF3C7] dark:bg-[#3E2F16] text-[#B45309] dark:text-[#FCD34D]"
                }`}
              >
                <AlertTriangle className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-display text-base font-extrabold text-[#2D233E] dark:text-[#F1ECF9]">
                  {confirmAction.type === "delete"
                    ? "Xác nhận xoá tệp trên Google Drive?"
                    : confirmAction.type === "overwrite"
                    ? "Xác nhận ghi đè bản sao lưu?"
                    : "Xác nhận khôi phục dữ liệu?"}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[#61547A] dark:text-[#BEB3D4]">
                  {confirmAction.type === "delete"
                    ? `Tệp “${confirmAction.file.name}” sẽ bị xoá vĩnh viễn khỏi Google Drive của bạn. Hành động này không thể hoàn tác.`
                    : confirmAction.type === "overwrite"
                    ? `Nội dung của tệp “${confirmAction.file.name}” trên Google Drive sẽ bị thay thế bằng dữ liệu SereneMind hiện tại của bạn.`
                    : `Dữ liệu hiện tại trên thiết bị này sẽ được thay thế bằng bản sao lưu “${confirmAction.file.name}”.`}
                </p>
              </div>
            </div>

            <div className="flex items-center justify-end gap-2.5 pt-1">
              <button
                type="button"
                onClick={() => setConfirmAction(null)}
                className="px-4 py-2 text-xs font-bold text-[#61547A] dark:text-[#BEB3D4] rounded-full hover:bg-[#EFEAF7] dark:hover:bg-[#322847] transition-colors"
              >
                Huỷ
              </button>
              <button
                type="button"
                onClick={() => void executeConfirmedAction()}
                className={`px-5 py-2 text-xs font-bold text-white rounded-full transition-colors ${
                  confirmAction.type === "delete"
                    ? "bg-[#C53030] hover:bg-[#9B2C2C]"
                    : "bg-[#6D58A8] hover:bg-[#5B4695]"
                }`}
              >
                {confirmAction.type === "delete"
                  ? "Xác nhận xoá"
                  : confirmAction.type === "overwrite"
                  ? "Xác nhận ghi đè"
                  : "Xác nhận khôi phục"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
