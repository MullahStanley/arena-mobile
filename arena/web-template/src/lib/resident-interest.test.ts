import { describe, expect, it } from "vitest";
import { residentInterestSchema, shouldShowInterestPopup } from "./resident-interest";

const interest = { contactName: "Jane Resident", phone: "+254700000000", estateName: "Garden Estate", location: "Nairobi", isResident: true, consent: true };

describe("Resident interest capture", () => {
  it("accepts a resident with phone contact without requiring email", () => {
    expect(residentInterestSchema.parse(interest).email).toBe("");
  });
  it("requires the resident to agree to contact", () => {
    expect(residentInterestSchema.safeParse({ ...interest, consent: false }).success).toBe(false);
  });
  it("requires gated-community residency confirmation", () => {
    expect(residentInterestSchema.safeParse({ ...interest, isResident: false }).success).toBe(false);
  });
  it("rejects invalid optional email and invalid phone numbers", () => {
    expect(residentInterestSchema.safeParse({ ...interest, email: "not-an-email" }).success).toBe(false);
    expect(residentInterestSchema.safeParse({ ...interest, phone: "-------" }).success).toBe(false);
  });
  it("requires an estate and location", () => {
    expect(residentInterestSchema.safeParse({ ...interest, estateName: "" }).success).toBe(false);
    expect(residentInterestSchema.safeParse({ ...interest, location: "" }).success).toBe(false);
  });
  it("shows the invitation on a new visit", () => {
    expect(shouldShowInterestPopup("/contact", false, false)).toBe(true);
  });
  it("does not repeat the invitation during the same visit", () => {
    expect(shouldShowInterestPopup("/about", true, false)).toBe(false);
  });
  it("does not interrupt residents who already submitted", () => {
    expect(shouldShowInterestPopup("/", false, true)).toBe(false);
  });
  it("leaves the direct interest page and privacy page unobstructed", () => {
    expect(shouldShowInterestPopup("/express-interest", false, false)).toBe(false);
    expect(shouldShowInterestPopup("/privacy", false, false)).toBe(false);
  });
});