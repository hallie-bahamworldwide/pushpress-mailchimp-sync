import { PushPress } from "@pushpress/pushpress";
import type { Customer } from "@pushpress/pushpress/models/components";
import { requireEnv } from "./env.js";

export type PushPressClient = PushPress;

export function createPushPressClient(): PushPressClient {
  return new PushPress({
    apiKey: requireEnv("PUSHPRESS_API_KEY"),
    companyId: requireEnv("PUSHPRESS_COMPANY_ID"),
    // The SDK has no default timeout - without one, a single stalled
    // connection could hang the entire run indefinitely.
    timeoutMs: 20_000,
  });
}

/** Pages through every customer (lead, member, staff, etc.) in the company. */
export async function fetchAllCustomers(client: PushPressClient): Promise<Customer[]> {
  const customers: Customer[] = [];
  const pager = await client.customers.list({ limit: 100 });
  for await (const page of pager) {
    customers.push(...page.result.data.resultArray);
  }
  return customers;
}
