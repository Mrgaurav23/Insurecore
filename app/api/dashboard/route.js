import { modules } from "@/lib/store";

export async function GET() {
  const paid = modules.settlements.filter(x => x.status === "Approved").reduce((sum, x) => sum + Number(x.amount || 0), 0);
  return Response.json({
    products: modules.products.length,
    activePolicies: modules.policies.filter(x => x.status === "Active").length,
    openClaims: modules.claims.filter(x => !["Approved","Rejected","Settled"].includes(x.status)).length,
    pendingReviews: modules.assessments.filter(x => x.status !== "Completed").length,
    settlementValue: paid,
    recentClaims: modules.claims.slice(0,5)
  });
}
