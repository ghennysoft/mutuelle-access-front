import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { ArrowLeft, Wallet, TrendingUp, ArrowDownRight } from "lucide-react";
import api from "@/lib/axios";
import { fmt, fmtDate } from "@/lib/utils";
import { getRole } from "@/lib/permissions";

export default function AgentDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const role = getRole();

  const [agent, setAgent] = useState(null);
  const [deposits, setDeposits] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) return;
    setLoading(true);
    Promise.all([
      api.get(`agents/agents/${id}/`),
      api.get(`payments/deposits/?beneficiary=${id}`),
    ])
      .then(([a, d]) => {
        setAgent(a.data);
        const list = d.data?.results ?? d.data ?? [];
        setDeposits(Array.isArray(list) ? list : []);
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <div className="p-6">Chargement…</div>;
  if (!agent) return <div className="p-6">Agent introuvable.</div>;

  return (
    <div className="p-6 space-y-6 max-w-5xl mx-auto">
      <Button variant="ghost" onClick={() => navigate(-1)}>
        <ArrowLeft className="w-4 h-4 mr-2" /> Retour
      </Button>

      {/* Fiche agent */}
      <Card className="bg-gradient-secondary border-0 shadow-green">
        <CardContent className="p-6 flex items-center gap-4">
          <div className="w-16 h-16 rounded-full bg-gradient-primary flex items-center justify-center text-primary-foreground text-xl font-bold">
            {(agent.first_name?.[0] ?? "") + (agent.last_name?.[0] ?? "")}
          </div>
          <div className="flex-1">
            <h1 className="text-2xl font-bold">{agent.first_name} {agent.last_name}</h1>
            <p className="text-muted-foreground text-sm">
              ID : <span className="font-mono">{agent.agent_id}</span> · {agent.email}
            </p>
            <p className="text-muted-foreground text-sm">{agent.phone_number}</p>
          </div>
        </CardContent>
      </Card>

      {/* Finances */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card className="bg-gradient-secondary border-0 shadow-green">
          <CardContent className="p-6 flex items-center gap-3">
            <Wallet className="w-8 h-8 text-primary" />
            <div>
              <p className="text-xs text-muted-foreground">Solde (dépôts)</p>
              <p className="text-2xl font-bold">{fmt(agent.solde, "CDF")}</p>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-gradient-secondary border-0 shadow-green">
          <CardContent className="p-6 flex items-center gap-3">
            <TrendingUp className="w-8 h-8 text-green-600" />
            <div>
              <p className="text-xs text-muted-foreground">Commissions cumulées</p>
              <p className="text-2xl font-bold text-green-600">
                {fmt(agent.commission_solde, "CDF")}
              </p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Historique dépôts */}
      <Card className="bg-gradient-secondary border-0 shadow-green">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <ArrowDownRight className="w-5 h-5" /> Historique des dépôts
          </CardTitle>
          <CardDescription>{deposits.length} dépôt(s) reçu(s)</CardDescription>
        </CardHeader>
        <CardContent>
          {deposits.length === 0 ? (
            <p className="text-muted-foreground text-sm">Aucun dépôt enregistré.</p>
          ) : (
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-muted-foreground border-b">
                  <th className="py-2 pr-3">Référence</th>
                  <th className="py-2 pr-3">Source</th>
                  <th className="py-2 pr-3">Montant</th>
                  <th className="py-2 pr-3">Nouveau solde</th>
                  <th className="py-2 pr-3">Date</th>
                </tr>
              </thead>
              <tbody>
                {deposits.map(d => (
                  <tr key={d.id} className="border-b last:border-0">
                    <td className="py-2 pr-3 font-mono text-xs">{d.reference}</td>
                    <td className="py-2 pr-3">
                      {d.source === 'admin_to_manager'
                        ? `Admin → ${d.initiated_by_details?.email ?? '—'}`
                        : `Manager → ${d.initiated_by_details?.email ?? '—'}`}
                    </td>
                    <td className="py-2 pr-3 font-bold text-primary">{fmt(d.amount, "CDF")}</td>
                    <td className="py-2 pr-3">{fmt(d.new_solde, "CDF")}</td>
                    <td className="py-2 pr-3 text-muted-foreground">{fmtDate(d.created_at)}</td>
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