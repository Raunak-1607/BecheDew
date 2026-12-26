import { useState } from "react";
import { apiRequest, getErrorMessage } from "@/lib/api";

export type AdminAction = {
  title: string;
  description: string;
  confirmLabel: string;
  destructive?: boolean;
  path: string;
  method: "PATCH" | "DELETE";
  body?: unknown;
};

// Holds the action waiting for confirmation, then sends it.
export function useAdminAction(onDone: () => void) {
  const [action, setAction] = useState<AdminAction | null>(null);
  const [isBusy, setIsBusy] = useState(false);
  const [actionError, setActionError] = useState("");

  const ask = (next: AdminAction) => {
    setActionError("");
    setAction(next);
  };

  const run = async () => {
    if (!action) return;
    setIsBusy(true);
    try {
      await apiRequest(action.path, {
        method: action.method,
        body: action.body ? JSON.stringify(action.body) : undefined,
      });
      onDone();
    } catch (err) {
      setActionError(getErrorMessage(err));
    } finally {
      setIsBusy(false);
      setAction(null);
    }
  };

  return {
    ask,
    actionError,
    dialog: {
      open: action !== null,
      title: action?.title ?? "",
      description: action?.description ?? "",
      confirmLabel: action?.confirmLabel ?? "Confirm",
      destructive: action?.destructive,
      isBusy,
      onConfirm: run,
      onClose: () => setAction(null),
    },
  };
}
