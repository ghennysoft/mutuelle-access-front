import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Package } from "lucide-react";
import { fmt } from "@/lib/utils";

const FREQ_LABEL = { daily: "Journalier", monthly: "Mensuel", annual: "Annuel" };

export function PackagesSection({ packages = [] }) {
  if (!packages.length) return null;

  return (
    <Card className="bg-gradient-secondary border-0 shadow-green">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Package className="w-5 h-5" /> Packages actifs
        </CardTitle>
        <CardDescription>{packages.length} package(s)</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {packages.map(p => (
            <div key={p.id} className="rounded-lg border p-4 bg-background/40">
              <div className="flex items-start justify-between mb-2">
                <h3 className="font-semibold text-foreground">{p.name}</h3>
                <Badge variant="outline" className="text-xs">
                  {FREQ_LABEL[p.frequency] ?? p.frequency}
                </Badge>
              </div>
              <p className="text-sm text-muted-foreground mb-3">
                {p.assurance_type ?? '—'}
              </p>
              <div className="space-y-1 text-sm">
                <Row label="Montant" value={fmt(p.amount, p.currency?.toUpperCase() || "CDF")} />
                <Row label="Plafond" value={fmt(p.plafond, "CDF")} />
                <Row
                  label="Souscriptions"
                  value={
                    <>
                      <span className="font-bold">{p.subscriptions_count}</span>
                      <span className="text-muted-foreground text-xs ml-1">
                        ({p.active_subscriptions} actives)
                      </span>
                    </>
                  }
                />
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

function Row({ label, value }) {
  return (
    <div className="flex justify-between">
      <span className="text-muted-foreground">{label}</span>
      <span className="font-medium">{value}</span>
    </div>
  );
}