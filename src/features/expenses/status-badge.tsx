import { Badge } from "../../components/ui/badge";
import type { Bill } from "../../lib/store";
import { daysUntil } from "../../lib/utils";

export default function statusBadge(bill: Bill) {
  if (bill.paid)
    return (
      <Badge className="bg-success text-success-foreground animate-pop rounded-lg">
        Paga
      </Badge>
    );
  const d = daysUntil(bill.dueDate);
  if (d < 0)
    return (
      <Badge className="bg-destructive text-destructive-foreground rounded-lg">
        Vencida
      </Badge>
    );
  if (d <= 5)
    return (
      <Badge className="bg-warning text-warning-foreground rounded-lg">
        Vence logo
      </Badge>
    );
  return (
    <Badge className="bg-primary-soft text-primary-soft-foreground rounded-lg">
      Não paga
    </Badge>
  );
}
