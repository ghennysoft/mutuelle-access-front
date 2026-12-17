import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, User, Package, DollarSign, Plus } from "lucide-react";
import api from "@/lib/axios";
import { fmt, fmtDate } from "@/lib/utils";
import { ClientBeneficiariesSection } from "@/components/clients/ClientBeneficiariesSection";
import { getRole, can } from "@/lib/permissions";

const STATUS_CLS = {
  paid: "bg-green-100 text-green-800",
  pending: "bg-amber-100 text-amber-800",
  overdue: "bg-red-100 text-red-800",
};

export default function ClientDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const role = getRole();

  const [client, setClient] = useState(null);
  const [subscriptions, setSubscriptions] = useState([]);
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) return;
    setLoading(true);
    Promise.all([
      api.get(`clients/clients/${id}/`),
      api.get(`subscriptions/subscriptions/?client=${id}`),
      api.get(`payments/payments/?client=${id}`),
    ])
      .then(([c, s, p]) => {
        setClient(c.data);
        const subs = s.data?.results ?? s.data ?? [];
        setSubscriptions(Array.isArray(subs) ? subs : []);
        const pays = p.data?.results ?? p.data ?? [];
        setPayments(Array.isArray(pays) ? pays : []);
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <div className="p-6">Chargement…</div>;
  if (!client) return <div className="p-6">Client introuvable.</div>;

  const activeSub = subscriptions.find(s => s.is_active) ?? subscriptions[0];

  return (
    <div className="p-6 space-y-6 max-w-6xl mx-auto">
      <div className="flex items-center justify-between">
        <Button variant="ghost" onClick={() => navigate("/clients")}>
          <ArrowLeft className="w-4 h-4 mr-2" /> Retour
        </Button>
        {can.createPayment(role) && (
          <Button className="bg-gradient-primary" onClick={() => navigate("/sales/add")}>
            <Plus className="w-4 h-4 mr-2" /> Nouveau paiement
          </Button>
        )}
      </div>

      {/* Fiche client */}
      <Card className="bg-gradient-secondary border-0 shadow-green">
        <CardContent className="p-6 flex items-center gap-4">
          <div className="w-16 h-16 rounded-full bg-gradient-primary flex items-center justify-center text-primary-foreground text-xl font-bold">
            {(client.first_name?.[0] ?? "") + (client.last_name?.[0] ?? "")}
          </div>
          <div className="flex-1">
            <h1 className="text-2xl font-bold">
              {client.first_name} {client.last_name}
            </h1>
            <p className="text-muted-foreground text-sm">
              ID : <span className="font-mono">{client.client_id}</span>
              {client.phone_number && <> · {client.phone_number}</>}
            </p>
            <Badge variant={client.is_active ? "default" : "secondary"} className="mt-1">
              {client.is_active ? "Actif" : "Inactif"}
            </Badge>
          </div>
        </CardContent>
      </Card>

      {/* Abonnement + Package */}
      {activeSub && (
        <Card className="bg-gradient-secondary border-0 shadow-green">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Package className="w-5 h-5" /> Abonnement actif
            </CardTitle>
          </CardHeader>
          <CardContent>
            {activeSub.package ? (
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <Info label="Package" value={activeSub.package_details?.name ?? activeSub.package} />
                <Info label="Fréquence" value={activeSub.package_details?.frequency ?? "—"} />
                <Info label="Montant" value={fmt(activeSub.package_details?.amount, "CDF")} />
                <Info label="Plafond" value={fmt(activeSub.package_details?.plafond, "CDF")} />
              </div>
            ) : (
              <p className="text-muted-foreground">Aucun package lié.</p>
            )}
          </CardContent>
        </Card>
      )}

      {/* Bénéficiaires */}
      {activeSub && (
        <ClientBeneficiariesSection subscriptionId={activeSub.id} />
      )}

      {/* Paiements du client uniquement */}
      <Card className="bg-gradient-secondary border-0 shadow-green">
        <CardHeader>
          <CardTitle>Paiements du client</CardTitle>
          <CardDescription>{payments.length} paiement(s)</CardDescription>
        </CardHeader>
        <CardContent>
          {payments.length === 0 ? (
            <p className="text-muted-foreground text-sm">Aucun paiement.</p>
          ) : (
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-muted-foreground border-b">
                  <th className="py-2 pr-3">Référence</th>
                  <th className="py-2 pr-3">Montant</th>
                  <th className="py-2 pr-3">Statut</th>
                  <th className="py-2 pr-3">Date</th>
                </tr>
              </thead>
              <tbody>
                {payments.map(p => (
                  <tr key={p.id} className="border-b last:border-0">
                    <td className="py-2 pr-3 font-mono text-xs">{p.reference}</td>
                    <td className="py-2 pr-3 font-bold text-primary">{fmt(p.amount, "CDF")}</td>
                    <td className="py-2 pr-3">
                      <Badge className={STATUS_CLS[p.status] ?? ''}>{p.status}</Badge>
                    </td>
                    <td className="py-2 pr-3 text-muted-foreground">{fmtDate(p.created_at)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

function Info({ label, value }) {
  return (
    <div>
      <p className="text-xs text-muted-foreground">{label}</p>
      <p className="font-semibold">{value ?? "—"}</p>
    </div>
  );
}