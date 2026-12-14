import { createServerFn } from "@tanstack/react-start";
import { residentInterestSchema } from "./resident-interest";

export const expressResidentInterest = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => residentInterestSchema.parse(input))
  .handler(async ({ data }) => {
    if (data.website) return { success: true };
    const { createPublicClient } = await import("./public-client.server");
    const client = createPublicClient();
    const { error } = await client.from("resident_interests").insert({
      contact_name: data.contactName,
      phone: data.phone,
      email: data.email || null,
      estate_name: data.estateName,
      location: data.location,
      is_resident: data.isResident,
      consent: data.consent,
    });
    if (error) throw new Error("We could not save your interest. Please try again or contact ARENA directly.");
    return { success: true };
  });