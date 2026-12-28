"use client";

import { useEffect } from "react";
import { toast } from "@heroui/react";

type PaymentToastProps = {
  id: string;
  type: "success" | "warning" | "danger";
  title: string;
  description?: string;
};

// React runs effects twice in development, so each result is shown once.
const shown = new Set<string>();

export const PaymentToast = ({
  id,
  type,
  title,
  description,
}: PaymentToastProps) => {
  useEffect(() => {
    if (shown.has(id)) return;
    shown.add(id);
    // Forgotten after a moment, so a later visit shows it again.
    setTimeout(() => shown.delete(id), 1000);
    toast[type](title, { description });
  }, [id, type, title, description]);

  return null;
};
