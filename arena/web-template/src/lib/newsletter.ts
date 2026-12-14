import { z } from "zod";

export const newsletterSchema = z.object({
  email: z.string().trim().toLowerCase().max(254).email(),
  consent: z.literal(true),
  website: z.string().max(200).default(""),
});