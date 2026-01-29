import { useEffect, useState } from "react";
import { validators } from "../validations/validators";

export function useSectionValidation(section, data) {
  const [errors, setErrors] = useState({});

  useEffect(() => {
    setErrors(validators[section](data));
  }, [section, data]);

  return errors;
}
