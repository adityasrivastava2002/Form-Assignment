import { useContext } from "react";
import { FormContext } from "../../context/FormContext";
import { useSectionValidation } from "../../hooks/useSectionValidation";
import { FormLayout } from "../FormLayout";

export function ProfileSection() {
  const { step, state, dispatch } = useContext(FormContext);
  const errors = useSectionValidation("profile", state.profile);

  const update = (f, v) =>
    dispatch({ type: "UPDATE_FIELD", section: "profile", field: f, value: v });

  return (
    <FormLayout title="Profile Information" step={step}>
      <input placeholder="First Name" value={state.profile.firstName} onChange={e => update("firstName", e.target.value)} />
      <span>{errors.firstName}</span>

      <input placeholder="Last Name" value={state.profile.lastName} onChange={e => update("lastName", e.target.value)} />
      <span>{errors.lastName}</span>

      <input placeholder="Email" value={state.profile.email} onChange={e => update("email", e.target.value)}/>
      <span>{errors.email}</span>

      <input placeholder="Phone" value={state.profile.phone} onChange={e => update("phone", e.target.value)} type="number" />
      <span>{errors.phone}</span>
    </FormLayout>
  );
}
