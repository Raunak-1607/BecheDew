const KEY = "bechedaw-toast";

// Keeps a success message for the next page, when it needs a full page load.
export const saveFlashToast = (title: string, description = "") => {
  try {
    sessionStorage.setItem(KEY, JSON.stringify({ title, description }));
  } catch {
    // The toast is only a courtesy, so a blocked storage is fine.
  }
};

export const takeFlashToast = (): {
  title: string;
  description: string;
} | null => {
  try {
    const saved = sessionStorage.getItem(KEY);
    sessionStorage.removeItem(KEY);
    return saved ? JSON.parse(saved) : null;
  } catch {
    return null;
  }
};
