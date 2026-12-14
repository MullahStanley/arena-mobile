import { describe, expect, it } from "vitest";
import { newsletterSchema } from "./newsletter";

describe("Newsletter subscriptions", () => {
  it("normalizes email addresses to prevent case-sensitive duplicates", () => {
    expect(newsletterSchema.parse({ email: " Resident@Example.com ", consent: true }).email).toBe("resident@example.com");
  });
  it("rejects invalid email addresses", () => {
    expect(newsletterSchema.safeParse({ email: "not-an-email", consent: true }).success).toBe(false);
  });
  it("requires explicit newsletter consent", () => {
    expect(newsletterSchema.safeParse({ email: "resident@example.com", consent: false }).success).toBe(false);
  });
  it("rejects email addresses longer than the database's 254-character limit", () => {
    const email = `${"a".repeat(64)}@${"b".repeat(63)}.${"c".repeat(63)}.${"d".repeat(62)}`;
    expect(email.length).toBe(255);
    expect(newsletterSchema.safeParse({ email, consent: true }).success).toBe(false);
  });
});