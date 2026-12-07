import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { bouchra } from "@/config/bouchra";
import { rsvpSchema } from "./rsvp-schema";

export const getRsvpSettings = createServerFn({ method: "GET" }).handler(() => ({
  available:
    (process.env["BOUCHRA_APPS_SCRIPT_URL"] ?? "").startsWith("https://script.google.com/") &&
    (process.env["BOUCHRA_APPS_SCRIPT_KEY"] ?? "").length > 0,
  formUrl: process.env["BOUCHRA_GOOGLE_FORM_URL"] ?? bouchra.formUrl,
}));

export const confirmAttendance = createServerFn({ method: "POST" })
  .validator(rsvpSchema)
  .handler(async ({ data }) => {
    const scriptUrl = process.env["BOUCHRA_APPS_SCRIPT_URL"];
    const key = process.env["BOUCHRA_APPS_SCRIPT_KEY"];
    if (
      scriptUrl === undefined ||
      key === undefined ||
      key.length === 0 ||
      !scriptUrl.startsWith("https://script.google.com/")
    ) {
      return { success: false, message: "Les confirmations ouvriront prochainement" };
    }
    try {
      const response = await fetch(scriptUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, key }),
        signal: AbortSignal.timeout(15_000),
      });
      if (!response.ok) {
        return { success: false, message: "L’enregistrement n’a pas abouti. Veuillez réessayer." };
      }
      const result = z.object({ success: z.boolean() }).safeParse(await response.json());
      return {
        success: result.success && result.data.success,
        message: "L’enregistrement n’a pas abouti. Veuillez réessayer.",
      };
    } catch {
      return {
        success: false,
        message: "La connexion est momentanément indisponible. Veuillez réessayer.",
      };
    }
  });
