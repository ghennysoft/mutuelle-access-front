import {
  Card, CardContent, CardDescription, CardHeader, CardTitle,
} from "@/components/ui/card";
import { fmt, fmtDate } from "@/lib/utils";

const STATUS_LABEL = {
  paid: "Payé",
  pending: "En attente",
  overdue: "En retard",
  cancelled: "Annulé",
  refunded: "Remboursé",
};

const STATUS_STYLE = {
  paid: "bg-green-500/10 text-green-600",
  pending: "bg-yellow-500/10 text-yellow-700",
  overdue: "bg-red-500/10 text-red-600",
  cancelled: "bg-gray-500/10 text-gray-600",
  refunded: "bg-blue-500/10 text-blue-600",
};

function StatusBadge({ status }) {
  return (
    <span
      className={`px-2 py-1 rounded-full text-xs font-medium ${
        STATUS_STYLE[status] || "bg-muted text-muted-foreground"
      }`}
    >
      {STATUS_LABEL[status] || status}
    </span>
  );
}

export function RecentPaymentsTable({ payments = [] }) {
  if (!payments?.length) {
    return (
      <Card className="bg-gradient-secondary border-0 shadow-green">
        <CardHeader>
          <CardTitle>Paiements récents</CardTitle>
          <CardDescription>Aucune transaction à afficher</CardDescription>
        </CardHeader>
      </Card>
    );
  }

  return (
    <Card className="bg-gradient-secondary border-0 shadow-green">
      <CardHeader>
        <CardTitle>Paiements récents</CardTitle>
        <CardDescription>Les 10 dernières transactions</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-muted-foreground border-b">
                <th className="py-2 pr-4 font-medium">Référence</th>
                <th className="py-2 pr-4 font-medium">Client</th>
                <th className="py-2 pr-4 font-medium">Montant</th>
                <th className="py-2 pr-4 font-medium">Méthode</th>
                <th className="py-2 pr-4 font-medium">Statut</th>
                <th className="py-2 pr-4 font-medium">Date</th>
              </tr>
            </thead>
            <tbody>
              {payments.map((p) => (
                <tr key={p.id} className="border-b last:border-0 hover:bg-muted/30">
                  <td className="py-2 pr-4 font-mono text-xs">{p.reference}</td>
                  <td className="py-2 pr-4">
                    {p.client_details
                      ? `${p.client_details.first_name ?? ""} ${
                          p.client_details.last_name ?? ""
                        }`.trim() || "—"
                      : "—"}
                  </td>
                  <td className="py-2 pr-4 font-medium">
                    {fmt(p.amount, "CDF")}
                  </td>
                  <td className="py-2 pr-4 capitalize">{p.method}</td>
                  <td className="py-2 pr-4">
                    <StatusBadge status={p.status} />
                  </td>
                  <td className="py-2 pr-4 text-muted-foreground">
                    {fmtDate(p.created_at)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  );
}