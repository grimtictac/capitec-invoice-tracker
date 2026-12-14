import { renderFileToString } from "ejs";
import { join } from "path";

// URL prefix the app is served under (e.g. "/capitec"). Empty = served at root.
export const BASE_PATH = (Deno.env.get("BASE_PATH") ?? "").replace(/\/+$/, "");

// Render a view with `base` available to templates for building URLs.
export function render(view: string, data: Record<string, unknown> = {}): Promise<string> {
  return renderFileToString(join(Deno.cwd(), "views", view), { ...data, base: BASE_PATH });
}
