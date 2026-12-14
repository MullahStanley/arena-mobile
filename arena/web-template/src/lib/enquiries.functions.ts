import { createServerFn } from "@tanstack/react-start";
import { enquirySchema } from "./enquiries";

export const submitEstateEnquiry = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => enquirySchema.parse(input))
  .handler(async ({ data }) => {
    if (data.website) return { success: true };
    const { createPublicClient } = await import("./public-client.server");
    const client = createPublicClient();
    const { error } = await client.from("estate_enquiries").insert({
      request_type: data.requestType,
      contact_name: data.contactName,
      email: data.email,
      phone: data.phone,
      estate_name: data.estateName,
      location: data.location,
      home_count: data.homeCount,
      contact_role: data.contactRole,
      rooftops: data.rooftops ?? null,
      carports: data.carports ?? null,
      backup_needs: data.backupNeeds,
      notes: data.notes,
      consent: data.consent,
    });
    if (error) throw new Error("We could not save your request. Please try again or contact ARENA directly.");
    return { success: true };
  });