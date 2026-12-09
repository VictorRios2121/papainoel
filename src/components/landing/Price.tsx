import { CASH_TOTAL_LABEL, INSTALLMENT_LABEL, PRICE_LABEL, SERVICE_FEE_LABEL } from "@/lib/offer";

export function Price({ compact = false }: { compact?: boolean }) {
  return (
    <div data-testid="full-price" className={`full-price ${compact ? "full-price-compact" : ""}`}>
      <p>{PRICE_LABEL} à vista ou {INSTALLMENT_LABEL}</p>
      <p>Mais taxa de serviço de {SERVICE_FEE_LABEL}</p>
      <p className="cash-total">Total à vista <strong>{CASH_TOTAL_LABEL}</strong></p>
    </div>
  );
}