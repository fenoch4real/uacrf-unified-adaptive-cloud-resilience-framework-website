import { OpsCommandDesk } from "@/components/OpsCommandDesk";
import { OpsLoginScreen } from "@/components/OpsLoginScreen";
import { getActiveOperator } from "@/lib/auth";
import { getIntakeMetrics, listIntakeRequests, listMessagesForRequest } from "@/lib/db";

export const dynamic = "force-dynamic";

export default async function OpsPage() {
  const operator = await getActiveOperator();
  if (!operator) {
    return <OpsLoginScreen />;
  }

  const metrics = getIntakeMetrics();
  const requests = listIntakeRequests("ALL").map((item) => ({
    ...item,
    messages: listMessagesForRequest(item.id),
  }));

  return (
    <OpsCommandDesk
      operatorName={operator.sub}
      initialMetrics={metrics}
      initialRequests={requests}
    />
  );
}
