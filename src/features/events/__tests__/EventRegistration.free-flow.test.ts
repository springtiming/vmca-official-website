import { describe, expect, it } from "vitest";
import { getRegistrationSteps } from "../registrationFlow";

describe("EventRegistration free flow", () => {
  it("skips payment selection when no payment is required", () => {
    expect(getRegistrationSteps(false)).toEqual(["form", "success"]);
  });

  it("keeps payment selection for paid registrations", () => {
    expect(getRegistrationSteps(true)).toEqual(["form", "payment", "success"]);
  });
});
