import { z } from "zod";

export const BACKUP_NEEDS = [
  { value: "lighting", label: "Lighting" },
  { value: "wifi", label: "Wi-Fi" },
  { value: "fridge", label: "Fridge" },
  { value: "tv", label: "TV" },
  { value: "security", label: "Security" },
  { value: "home_office", label: "Home office" },
] as const;

export const enquirySchema = z.object({
  requestType: z.enum(["site_visit", "suitability"]),
  contactName: z.string().trim().min(2).max(100),
  email: z.string().trim().toLowerCase().max(254).email(),
  phone: z.string().trim().min(7).max(30).regex(/^[+0-9() .-]+$/).refine((value) => value.replace(/\D/g, "").length >= 7, "Enter a valid phone number."),
  estateName: z.string().trim().min(2).max(150),
  location: z.string().trim().min(2).max(200),
  homeCount: z.coerce.number().int().min(1).max(100000),
  contactRole: z.enum(["estate_manager", "committee_member", "developer", "resident", "other"]),
  rooftops: z.enum(["available", "limited", "unknown"]).optional(),
  carports: z.enum(["available", "limited", "none", "unknown"]).optional(),
  backupNeeds: z.array(z.enum(["lighting", "wifi", "fridge", "tv", "security", "home_office"])).max(6).default([]),
  notes: z.string().trim().max(2000).default(""),
  consent: z.literal(true),
  website: z.string().max(200).default(""),
}).superRefine((data, context) => {
  if (data.requestType !== "suitability") return;
  if (!data.rooftops) context.addIssue({ code: "custom", path: ["rooftops"], message: "Select rooftop availability." });
  if (!data.carports) context.addIssue({ code: "custom", path: ["carports"], message: "Select carport availability." });
  if (!data.backupNeeds.length) context.addIssue({ code: "custom", path: ["backupNeeds"], message: "Choose at least one critical backup need." });
});

export type Enquiry = z.infer<typeof enquirySchema>;