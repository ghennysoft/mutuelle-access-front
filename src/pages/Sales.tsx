import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Search, Plus, ArrowDownRight, ArrowUpRight } from "lucide-react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import api from "@/lib/axios";
import { getRole, can, depositTabs } from "@/lib/permissions";
import { fmt, fmtDate } from "@/lib/utils";
import { FinanceKpis } from "@/components/dashboard/FinanceKpis";

const STATUS = {
  paid:      { label: "Payé",       cls: "bg-green-100 text-green-800" },
  completed: { label: "Complété",   cls: "bg-green-100 text-green-800" },
  pending:   { label: "En attente", cls: "bg-amber-100 text-amber-800" },
  overdue:   { label: "En retard",  cls: "bg-red-100 text-red-800" },
};

export default function Sales() {
  const navigate = useNavigate();
  const role = getRole();

  const [rows, setRows] = useState([]);
  const [stats, setStats] = useState(null);
  const [tab, setTab] = useState('all');
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  const tabs = depositTabs(role);

  // Charge transactions filtrées + stats
  useEffect(() => {
    setLoading(true);
    api.get(`payments/payments/transactions/?tab=${tab}`)
      .then(r => setRows(Array.isArray(r.data) ? r.data : []))
      .catch(() => setRows([]))
      .finally(() => setLoading(false));
  }, [tab]);

  useEffect(() => {
    api.get('payments/payments/stats/').then(r => setStats(r.data)).catch(() => {});
  }, []);

  const filtered = useMemo(() => {
    if (!search) return rows;
    const q = search.toLowerCase();
    return rows.filter(r =>
      r.reference?.toLowerCase().includes(q) ||
      (r.client_display ?? '').toLowerCase().includes(q) ||
      (r.beneficiary_name ?? '').toLowerCase().includes(q) ||
      (r.agent_name ?? '').toLowerCase().includes(q)
    );
  }, [rows, search]);

  return (
    <div className="p-6 space-y-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex justify-between items-center flex-wrap gap-3">
        <div>
          <h1 className="text-3xl font-bold">Paiements & Dépôts</h1>
          <p className="text-muted-foreground">
            {['admin', 'staff'].includes(role) && "Vue globale des flux."}
            {role === 'manager' && "Activité de vos agents."}
            {role === 'agent' && "Vos dépôts et paiements clients."}
            {role === 'client' && "Vos paiements d'assurance."}
          </p>
        </div>
        <div className="flex gap-2">
          {can.createDeposit(role) && (
            <Button variant="outline" onClick={() => navigate("/deposits/add")}>
              <ArrowDownRight className="w-4 h-4 mr-2" /> Dépôt
            </Button>
          )}
          {can.createPayment(role) && (
            <Button className="bg-gradient-primary" onClick={() => navigate("/sales/add")}>
              <Plus className="w-4 h-4 mr-2" /> Paiement
            </Button>
          )}
        </div>
      </div>

      {/* KPI financiers */}
      <FinanceKpis role={role} stats={stats} />

      {/* Onglets */}
      {tabs.length > 0 && (
        <Tabs value={tab} onValueChange={setTab}>
          <TabsList>
            {tabs.map(t => <TabsTrigger key={t.id} value={t.id}>{t.label}</TabsTrigger>)}
          </TabsList>
        </Tabs>
      )}

      {/* Recherche */}
      <Card className="bg-gradient-secondary border-0 shadow-green">
        <CardContent className="p-4">
          <div className="relative max-w-sm">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground w-4 h-4" />
            <Input placeholder="Rechercher…" value={search}
              onChange={(e) => setSearch(e.target.value)} className="pl-10" />
          </div>
        </CardContent>
      </Card>

      {/* Table */}
      <Card className="bg-gradient-secondary border-0 shadow-green">
        <CardHeader>
          <CardTitle>Historique</CardTitle>
          <CardDescription>{filtered.length} transaction(s)</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Référence</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Bénéficiaire / Client</TableHead>
                {role !== 'client' && <TableHead>Initiateur / Agent</TableHead>}
                <TableHead>Montant</TableHead>
                <TableHead>Statut</TableHead>
                <TableHead>Date</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {loading && <TableRow><TableCell colSpan={7}>Chargement…</TableCell></TableRow>}
              {!loading && filtered.length === 0 && (
                <TableRow><TableCell colSpan={7} className="text-center text-muted-foreground">
                  Aucune transaction.
                </TableCell></TableRow>
              )}
              {filtered.map(tx => (
                <TableRow key={`${tx.type}-${tx.id}`}>
                  <TableCell className="font-mono text-xs">{tx.reference}</TableCell>
                  <TableCell>
                    <Badge variant="outline" className={tx.type === 'deposit'
                      ? 'bg-blue-50 text-blue-700' : 'bg-purple-50 text-purple-700'}>
                      {tx.type === 'deposit' ? 'Dépôt' : 'Paiement'}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    {tx.type === 'deposit' ? tx.beneficiary_name : tx.client_display}
                  </TableCell>
                  {role !== 'client' && (
                    <TableCell>{tx.type === 'deposit' ? tx.initiator_name : tx.agent_name}</TableCell>
                  )}
                  <TableCell className="font-bold text-primary">{fmt(tx.amount, "CDF")}</TableCell>
                  <TableCell>
                    <Badge className={STATUS[tx.status]?.cls ?? ''}>
                      {STATUS[tx.status]?.label ?? tx.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-muted-foreground">{fmtDate(tx.created_at)}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}