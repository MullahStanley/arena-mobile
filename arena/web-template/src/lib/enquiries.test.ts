import { describe, expect, it } from "vitest";
import { enquirySchema } from "./enquiries";

const request = {
  requestType: "site_visit", contactName: "Estate Manager", email: "manager@example.com",
  phone: "+254703697928", estateName: "Garden Estate", location: "Nairobi", homeCount: 24,
  contactRole: "estate_manager", consent: true,
};

describe("Estate enquiries", () => {
  it("accepts a site visit with estate and contact details", () => {
    expect(enquirySchema.parse(request).homeCount).toBe(24);
  });
  it("requires explicit contact consent", () => {
    expect(enquirySchema.safeParse({ ...request, consent: false }).success).toBe(false);
  });
  it("does not accept a suitability submission without site details", () => {
    expect(enquirySchema.safeParse({ ...request, requestType: "suitability" }).success).toBe(false);
  });
  it("allows an estate without its own carports to request assessment", () => {
    expect(enquirySchema.safeParse({ ...request, requestType: "suitability", rooftops: "unknown", carports: "none", backupNeeds: ["wifi"] }).success).toBe(true);
  });
  it("limits backup requests to the supported critical home loads", () => {
    expect(enquirySchema.safeParse({ ...request, backupNeeds: ["instant_shower"] }).success).toBe(false);
  });
  it("requires a positive whole number of homes", () => {
    expect(enquirySchema.safeParse({ ...request, homeCount: 0 }).success).toBe(false);
    expect(enquirySchema.safeParse({ ...request, homeCount: 2.5 }).success).toBe(false);
  });
  it("rejects invalid email and phone inputs", () => {
    expect(enquirySchema.safeParse({ ...request, email: "invalid" }).success).toBe(false);
    expect(enquirySchema.safeParse({ ...request, phone: "-------" }).success).toBe(false);
  });
});