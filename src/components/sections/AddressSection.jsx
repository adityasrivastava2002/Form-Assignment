import { useContext } from "react";
import { FormContext } from "../../context/FormContext";
import { useSectionValidation } from "../../hooks/useSectionValidation";
import { FormLayout } from "../FormLayout";

export function AddressSection() {
  const { step, state, dispatch } = useContext(FormContext);
  const errors = useSectionValidation("address", state.address);

  const update = (f, v) =>
    dispatch({ type: "UPDATE_FIELD", section: "address", field: f, value: v });

  return (
    <FormLayout title="Address Details" step={step}>
      <input placeholder="Country" value={state.address.country} onChange={e => update("country", e.target.value)} />
      <span>{errors.country}</span>

      <input placeholder="State" value={state.address.state} onChange={e => update("state", e.target.value)} />
      <span>{errors.state}</span>

      <input placeholder="City" value={state.address.city} onChange={e => update("city", e.target.value)} />
      <span>{errors.city}</span>

      <input placeholder="Zip Code" value={state.address.zip} onChange={e => update("zip", e.target.value)} type="number" />
      <span>{errors.zip}</span>
    </FormLayout>
  );
}
