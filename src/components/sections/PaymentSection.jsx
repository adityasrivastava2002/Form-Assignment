import { useContext } from "react";
import { FormContext } from "../../context/FormContext";
import { useSectionValidation } from "../../hooks/useSectionValidation";
import { FormLayout } from "../FormLayout";

export function PaymentSection() {
  const { step, state, dispatch } = useContext(FormContext);
  const errors = useSectionValidation("payment", state.payment);

  const update = (f, v) =>
    dispatch({ type: "UPDATE_FIELD", section: "payment", field: f, value: v });

  return (
    <FormLayout title="Payment" step={step}>
      <select value={state.payment.method} onChange={e => update("method", e.target.value)}>
        <option value="">Select Method</option>
        <option value="card">Card</option>
        <option value="cash">Cash</option>
      </select>
      <span>{errors.method}</span>

      {state.payment.method === "card" && (
        <>
          <input placeholder="Card Number" value={state.payment.cardNumber} onChange={e => update("cardNumber", e.target.value)} type="number" />
          <span>{errors.cardNumber}</span>

          <input placeholder="Expiry" value={state.payment.expiry} onChange={e => update("expiry", e.target.value)} />
          <span>{errors.expiry}</span>

          <input placeholder="CVV" value={state.payment.cvv} onChange={e => update("cvv", e.target.value)} type="number" />
          <span>{errors.cvv}</span>
        </>
      )}
    </FormLayout>
  );
}
