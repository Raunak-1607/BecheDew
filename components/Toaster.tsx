"use client";

import { useEffect } from "react";
import { Toast, toast } from "@heroui/react";
import { takeFlashToast } from "@/lib/flash-toast";

const Toaster = () => {
  useEffect(() => {
    const saved = takeFlashToast();
    if (saved) toast.success(saved.title, { description: saved.description });
  }, []);

  // Below the sticky header, so it never covers the menu.
  return <Toast.Provider placement="top end" width={380} className="top-20" />;
};

export default Toaster;
