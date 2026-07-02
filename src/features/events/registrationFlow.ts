export type RegistrationStep = "form" | "payment" | "success";

export function getRegistrationSteps(
  requiresPayment: boolean
): RegistrationStep[] {
  return requiresPayment ? ["form", "payment", "success"] : ["form", "success"];
}
