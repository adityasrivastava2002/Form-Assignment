export const initialFormState = {
  profile: {
    firstName: "",
    lastName: "",
    email: "",
    phone: ""
  },
  address: {
    country: "",
    state: "",
    city: "",
    zip: ""
  },
  payment: {
    method: "",
    cardNumber: "",
    expiry: "",
    cvv: ""
  }
};

export function formReducer(state, action) {
  switch (action.type) {
    case "UPDATE_FIELD":
      return {
        ...state,
        [action.section]: {
          ...state[action.section],
          [action.field]: action.value
        }
      };

    case "RESET_FORM":
      return initialFormState;

    default:
      return state;
  }
}
