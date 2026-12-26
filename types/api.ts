export type ActionResult<T = unknown> = {
  ok: boolean;
  message?: string;
  data?: T;
};
