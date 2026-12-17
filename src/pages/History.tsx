import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow, TableFooter,
} from "@/components/ui/table";
import { Wallet, TrendingUp, Receipt, History as HistoryIcon } from "lucide-react";
import api from "@/lib/axios";
import { fmt } from "@/lib/utils";
import { getRole } from "@/lib/permissions";

const PERIODS = [
  { value: 'day',   label: 'Jour' },
  { value: 'week',  label: 'Semaine' },
  { value: 'month', label: 'Mois' },
  { value: 'year',  label: 'Année' },
  { value: 'all',   label: 'Tout' },
];

export default function History() {
  const role = getRole();
  const [period, setPeriod] = useState('day');
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    api.get(`payments/payment-history?period=${period}`)
      .then(r => setData(r.data))
      .catch(() => setData({ series: [], grand_total: {} }))
      .finally(() => setLoading(false));
  }, [period]);

  const gt = data?.grand_total ?? {};

  return (
    <div className="p-6 space-y-6 max-w-7xl mx-auto">
      <div>
        <h1 className="text-3xl font-bold flex items-center gap-2">
          <HistoryIcon className="w-7 h-7" /> Historique
        </h1>
        <p className="text-muted-foreground">
          Dépôts, collectes et commissions par période.
        </p>
      </div>

      {/* Filtres période */}
      <Tabs value={period} onValueChange={setPeriod}>
        <TabsList>
          {PERIODS.map(p => (
            <TabsTrigger key={p.value} value={p.value}>{p.label}</TabsTrigger>
          ))}
        </TabsList>
      </Tabs>

      {/* Totaux globaux */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <KpiCard icon={Wallet} label="Total dépôts" value={fmt(gt.deposits, "CDF")}
                 sub={`${gt.deposit_count ?? 0} opération(s)`} />
        <KpiCard icon={Receipt} label="Total collectes" value={fmt(gt.collections, "CDF")}
                 sub={`${gt.payment_count ?? 0} paiement(s)`} />
        <KpiCard icon={TrendingUp} label="Total commissions" value={fmt(gt.commissions, "CDF")} />
      </div>

      {/* Tableau par période */}
      <Card className="bg-gradient-secondary border-0 shadow-green">
        <CardHeader>
          <CardTitle>Détail par période</CardTitle>
          <CardDescription>
            {loading ? "Chargement…" : `${data?.series?.length ?? 0} bloc(s)`}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Période</TableHead>
                <TableHead className="text-right">Dépôts</TableHead>
                <TableHead className="text-right">Collectes</TableHead>
                <TableHead className="text-right">Commissions</TableHead>
                <TableHead className="text-right">Nb paiements</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {!loading && data?.series?.length === 0 && (
                <TableRow>
                  <TableCell colSpan={5} className="text-center text-muted-foreground">
                    Aucune donnée pour cette période.
                  </TableCell>
                </TableRow>
              )}
              {data?.series?.map(row => (
                <TableRow key={row.period_start ?? row.period_label}>
                  <TableCell className="font-medium">{row.period_label}</TableCell>
                  <TableCell className="text-right">{fmt(row.totals.deposits, "CDF")}</TableCell>
                  <TableCell className="text-right">{fmt(row.totals.collections, "CDF")}</TableCell>
                  <TableCell className="text-right text-green-600">{fmt(row.totals.commissions, "CDF")}</TableCell>
                  <TableCell className="text-right">{row.totals.payment_count}</TableCell>
                </TableRow>
              ))}
            </TableBody>
            {data?.series?.length > 0 && (
              <TableFooter>
                <TableRow className="font-bold">
                  <TableCell>Total</TableCell>
                  <TableCell className="text-right">{fmt(gt.deposits, "CDF")}</TableCell>
                  <TableCell className="text-right">{fmt(gt.collections, "CDF")}</TableCell>
                  <TableCell className="text-right">{fmt(gt.commissions, "CDF")}</TableCell>
                  <TableCell className="text-right">{gt.payment_count}</TableCell>
                </TableRow>
              </TableFooter>
            )}
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}

function KpiCard({ icon: Icon, label, value, sub=null }) {
  return (
    <Card className="bg-gradient-secondary border-0 shadow-green">
      <CardContent className="p-5 flex items-center gap-3">
        <div className="w-10 h-10 rounded-lg bg-gradient-primary flex items-center justify-center">
          <Icon className="w-5 h-5 text-primary-foreground" />
        </div>
        <div className="min-w-0">
          <p className="text-xs text-muted-foreground">{label}</p>
          <p className="text-lg font-bold">{value ?? "—"}</p>
          {sub && <p className="text-xs text-muted-foreground">{sub}</p>}
        </div>
      </CardContent>
    </Card>
  );
}