import type { Metadata } from "next";
import { PoliciesFilterList } from "@/components/policies/PoliciesFilterList";
import { getCachedCompanyPolicies } from "@/lib/supabase/employees";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Company Policies",
};

export default async function PoliciesPage() {
  const policies = await getCachedCompanyPolicies();

  return <PoliciesFilterList initialPolicies={policies} />;
}
