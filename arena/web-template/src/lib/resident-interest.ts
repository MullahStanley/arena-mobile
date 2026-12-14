import { z } from "zod";

export const INTEREST_SESSION_KEY = "arena.resident-interest.seen";
export const INTEREST_SUBMITTED_KEY = "arena.resident-interest.submitted";
export const INTEREST_POPUP_DELAY_MS = 6000;

export function shouldShowInterestPopup(pathname: string, seenThisVisit: boolean, alreadySubmitted: boolean) {
  return !seenThisVisit && !alreadySubmitted && pathname !== "/privacy" && pathname !== "/express-interest" && !pathname.startsWith("/lovable/") && !pathname.startsWith("/api/");
}

export const residentInterestSchema = z.object({
  contactName: z.string().trim().min(2, "Enter your full name.").max(100),
  phone: z.string().trim().min(7).max(30).regex(/^[+0-9() .-]+$/, "Enter a valid phone number.").refine((value) => value.replace(/\D/g, "").length >= 7, "Enter a valid phone number."),
  email: z.string().trim().toLowerCase().max(254).refine((value) => value === "" || z.string().email().safeParse(value).success, "Enter a valid email address or leave it blank.").default(""),
  estateName: z.string().trim().min(2, "Enter your estate name.").max(150),
  location: z.string().trim().min(2, "Enter your estate’s location.").max(200),
  isResident: z.literal(true),
  consent: z.literal(true),
  website: z.string().max(200).default(""),
});

export type ResidentInterest = z.infer<typeof residentInterestSchema>;