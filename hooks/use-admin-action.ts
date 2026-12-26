import { useState } from "react";
import { useRouter } from "next/navigation";
import type { ActionResult } from "@/types/api";

export type AdminAction = {
  title: string;
  description: string;
  confirmLabel: string;
  destructive?: boolean;
  send: () => Promise<ActionResult>;
};

// Holds the action waiting for confirmation, then sends it.
export const useAdminAction = () => {
  const router = useRouter();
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
    const res = await action.send();
    if (res.ok) router.refresh();
    else setActionError(res.message || "The action failed.");
    setIsBusy(false);
    setAction(null);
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
};
