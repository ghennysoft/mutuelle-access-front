import { useParams } from "react-router-dom";
import { SaleForm } from "@/components/forms/sale-form";

const SaleEdit = () => {
  const { id } = useParams();

  // Données mockées - à remplacer par un appel API
  const saleData = {
    id: id,
    client: "Jean Dupont",
    produit: "Assurance Santé",
    montant: 450000,
    commission: 45000,
    statut: "Finalisée",
    dateVente: "2024-03-15",
    dateCloture: "2024-03-20",
  };

  return <SaleForm mode="edit" initialData={saleData} />;
};

export default SaleEdit;