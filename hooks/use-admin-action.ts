import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "@heroui/react";
import type { ActionResult } from "@/types/api";

export type AdminAction = {
  title: string;
  description: string;
  confirmLabel: string;
  destructive?: boolean;
  // Shown in a toast when the action worked.
  success: string;
  send: () => Promise<ActionResult>;
};

// Holds the action waiting for confirmation, then sends it.
export const useAdminAction = () => {
  const router = useRouter();
  const [action, setAction] = useState<AdminAction | null>(null);
  const [isBusy, setIsBusy] = useState(false);

  const run = async () => {
    if (!action) return;
    setIsBusy(true);
    const res = await action.send();
    if (res.ok) {
      toast.success(action.success);
      router.refresh();
    } else {
      toast.danger("Action failed", {
        description: res.message || "Please try again.",
      });
    }
    setIsBusy(false);
    setAction(null);
  };

  return {
    ask: setAction,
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
