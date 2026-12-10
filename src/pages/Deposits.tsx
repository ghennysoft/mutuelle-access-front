import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Plus, ArrowDownRight, ArrowUpRight } from "lucide-react";
import api from "@/lib/axios";
import { getRole, can } from "@/lib/permissions";
import { fmt, fmtDate } from "@/lib/utils";

const LABELS = {
  external_manager: "Dépôt externe manager",
  external_agent:   "Dépôt externe agent",
  transfer:         "Transfert manager → agent",
};

export default function Deposits() {
  const navigate = useNavigate();
  const role = getRole();
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('payments/deposits/')
      .then(r => setRows(r.data?.results ?? r.data ?? []))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="p-6 space-y-6 max-w-7xl mx-auto">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold">Dépôts</h1>
          <p className="text-muted-foreground">Historique des crédits de solde.</p>
        </div>
        {can.createDeposit(role) && (
          <Button className="bg-gradient-primary" onClick={() => navigate("/deposits/add")}>
            <Plus className="w-4 h-4 mr-2" /> Nouveau dépôt
          </Button>
        )}
      </div>

      <Card className="bg-gradient-secondary border-0 shadow-green">
        <CardHeader>
          <CardTitle>Journal des dépôts</CardTitle>
          <CardDescription>{rows.length} entrée(s)</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Référence</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Bénéficiaire</TableHead>
                <TableHead>Initiateur</TableHead>
                <TableHead>Montant</TableHead>
                <TableHead>Ancien solde</TableHead>
                <TableHead>Nouveau solde</TableHead>
                <TableHead>Date</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {loading && <TableRow><TableCell colSpan={8}>Chargement...</TableCell></TableRow>}
              {!loading && rows.length === 0 && (
                <TableRow><TableCell colSpan={8} className="text-center text-muted-foreground">Aucun dépôt.</TableCell></TableRow>
              )}
              {rows.map(d => (
                <TableRow key={d.id}>
                  <TableCell className="font-mono text-xs">{d.reference}</TableCell>
                  <TableCell>{LABELS[d.source] ?? d.source}</TableCell>
                  <TableCell>{d.beneficiary_details?.name ?? '—'}</TableCell>
                  <TableCell>{d.initiated_by_details?.email ?? '—'}</TableCell>
                  <TableCell className="font-bold text-primary">
                    <ArrowDownRight className="inline w-3 h-3 mr-1 text-green-600" />
                    {fmt(d.amount, "CDF")}
                  </TableCell>
                  <TableCell className="text-muted-foreground">{fmt(d.old_solde, "CDF")}</TableCell>
                  <TableCell className="font-medium">{fmt(d.new_solde, "CDF")}</TableCell>
                  <TableCell className="text-muted-foreground">{fmtDate(d.created_at)}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}