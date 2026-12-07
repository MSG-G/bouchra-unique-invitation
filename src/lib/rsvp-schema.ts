import { z } from "zod";

export const rsvpSchema = z.object({
  name: z.string().trim().min(3).max(120),
  dates: z
    .array(z.enum(["2026-12-16", "2026-12-17", "2026-12-18", "2026-12-19"]))
    .min(1)
    .max(4),
  companions: z.number().int().min(0).max(10),
});
