import { Button } from "@/components/ui/button";
import { TrendingUp, Calendar } from "lucide-react";
import { fmt } from "@/lib/utils";
// ⚠️ Adapte le chemin selon ton projet
import crmHero from "@/assets/crm-hero.jpg";

export function HeroSection({ role, data }) {
  const COPY = {
    admin: {
      title: "Tableau de bord MAS",
      text: "Vue globale de la plateforme : agents, managers, clients et finances.",
      cta: "Voir les rapports",
    },
    staff: {
      title: "Tableau de bord MAS",
      text: "Vue globale de la plateforme : agents, managers, clients et finances.",
      cta: "Voir les rapports",
    },
    manager: {
      title: "Espace Manager",
      text: `Solde actuel : ${fmt(data?.profile?.solde, "CDF")} · Gérez vos agents et dépôts.`,
      cta: "Effectuer un dépôt",
    },
    agent: {
      title: "Espace Agent",
      text: `Solde actuel : ${fmt(data?.profile?.solde, "CDF")} · Gérez vos clients et paiements.`,
      cta: "Effectuer un dépôt",
    },
    client: {
      title: "Mon espace assurance",
      text: `Total payé : ${fmt(data?.finances?.total_paid, "CDF")} · Suivez vos abonnements.`,
      cta: "Voir mes abonnements",
    },
  };

  const c = COPY[role] || {
    title: "Tableau de bord",
    text: "",
    cta: "Continuer",
  };

  return (
    <div className="relative overflow-hidden rounded-2xl bg-gradient-primary p-8 text-primary-foreground shadow-glow">
      <div
        className="absolute inset-0 opacity-20 bg-cover bg-center"
        style={{ backgroundImage: `url(${crmHero})` }}
      />
      <div className="relative z-10">
        <h1 className="text-3xl font-bold mb-2">{c.title}</h1>
        <p className="text-primary-foreground/80 mb-6 max-w-2xl">{c.text}</p>
        <div className="flex gap-4 flex-wrap">
          <Button
            variant="secondary"
            className="bg-primary-foreground text-primary hover:bg-primary-foreground/90"
          >
            <TrendingUp className="w-4 h-4 mr-2" />
            {c.cta}
          </Button>
          <Button
            variant="outline"
            className="border-primary-foreground/20 text-primary-foreground hover:bg-primary-foreground/10"
          >
            <Calendar className="w-4 h-4 mr-2" />
            Planifier une réunion
          </Button>
        </div>
      </div>
    </div>
  );
}