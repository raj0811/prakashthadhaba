export type OrderType = "delivery" | "pickup";
export type Customer = { name: string; phone: string; address: string; landmark: string; time: string; note: string };
export const emptyCustomer: Customer = { name: "", phone: "", address: "", landmark: "", time: "", note: "" };

/** Accepts "98123 45678", "+91-98123-45678", "09812345678"; returns 10 digits or null. */
export function cleanPhone(value: string): string | null {
  let d = value.replace(/\D/g, "");
  if (d.length === 12 && d.startsWith("91")) d = d.slice(2);
  if (d.length === 11 && d.startsWith("0")) d = d.slice(1);
  return /^[6-9]\d{9}$/.test(d) ? d : null;
}

export function validate(c: Customer, type: OrderType): Partial<Record<keyof Customer, string>> {
  const errors: Partial<Record<keyof Customer, string>> = {};
  if (!c.name.trim()) errors.name = "Enter your name";
  if (!cleanPhone(c.phone)) errors.phone = "Enter a 10-digit Indian mobile number";
  if (type === "delivery" && c.address.trim().length < 10) errors.address = "Enter your full address, with flat and building";
  return errors;
}
