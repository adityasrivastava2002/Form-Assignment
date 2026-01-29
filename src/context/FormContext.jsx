import React, { createContext, useReducer, useState } from "react";
import { formReducer, initialFormState } from "../reducers/formReducer";

export const FormContext = createContext(null);

export function FormProvider({ children }) {
  const [state, dispatch] = useReducer(formReducer, initialFormState);
  const [step, setStep] = useState(0);

  return (
    <FormContext.Provider
      value={{ state, dispatch, step, setStep }}
    >
      {children}
    </FormContext.Provider>
  );
}
