import { useContext } from "react";
import { FormProvider, FormContext } from "./context/FormContext";
import { ProfileSection } from "./components/sections/ProfileSection";
import { AddressSection } from "./components/sections/AddressSection";
import { PaymentSection } from "./components/sections/PaymentSection";
import { NavigationButtons } from "./components/NavigationButtons";
import "./index.css";
import { validators } from "./validations/validators";
import toast, { Toaster } from "react-hot-toast";

function MainCOmp() {
  const { step, setStep, state, dispatch } = useContext(FormContext);
  const pages = [<ProfileSection />, <AddressSection />, <PaymentSection />];

  const handleNext = () => {
    const sections = ["profile", "address", "payment"];
    const sectionName = sections[step];
    const errors = validators[sectionName](state[sectionName]);

    if (Object.keys(errors).length > 0) {
      toast.error("Fill all the fields of this page to proceed");
      return;
    }

    if (step === pages.length - 1) {
      console.log("FORM DATA:", state);
      console.log("Payload that can be used sending data in API:", {...state.profile, ...state.address, ...state.payment});
      toast.success("Form Submitted");
      dispatch({ type: "RESET_FORM" });
      setStep(0);
    } else {
      setStep(step + 1);
    }

  };

  return (
    <>
      {pages[step]}
      <NavigationButtons
        step={step}
        onNext={handleNext}
        onPrev={() => setStep(step - 1)}
        isLast={step === pages.length - 1}
      />
    </>
  );
}

export default function App() {
  return (
    <FormProvider>
      <div className="container">
        <MainCOmp />
      </div>
      <Toaster/>
    </FormProvider>
  );
}
