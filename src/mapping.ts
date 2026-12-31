import type { Customer } from "@pushpress/pushpress/models/components";

/**
 * The four statuses that should be reflected in Mailchimp. Staff roles
 * (admin, coach, frontdesk, superuser) are intentionally excluded.
 */
const SYNCABLE_ROLES = new Set(["lead", "non-member", "ex-member", "member"]);

export function isSyncable(customer: Customer): boolean {
  return !!customer.email && !!customer.role && SYNCABLE_ROLES.has(customer.role);
}

// Mailchimp automations/segments match Member Status by exact text (e.g.
// "Member Status is Member"), so this must stay Title Case to match.
const STATUS_LABELS: Record<string, string> = {
  lead: "Lead",
  member: "Member",
  "non-member": "Non-Member",
  "ex-member": "Ex-Member",
};

export function statusLabel(role: string): string {
  return STATUS_LABELS[role] ?? role;
}
