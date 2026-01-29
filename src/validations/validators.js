export const validators = {
  profile(data) {
    const e = {};
    if (!data.firstName) e.firstName = "Required";
    if (!data.lastName) e.lastName = "Required";
    if (!data.email.includes("@")) e.email = "Invalid email";
    if (data.phone.length < 10) e.phone = "Invalid phone";
    return e;
  },

  address(data) {
    const e = {};
    if (!data.country) e.country = "Required";
    if (!data.state) e.state = "Required";
    if (!data.city) e.city = "Required";
    if (!data.zip) e.zip = "Required";
    return e;
  },

  payment(data) {
    const e = {};
    if (!data.method) e.method = "Required";
    if (data.method === "card") {
      if (data.cardNumber.length < 12) e.cardNumber = "Invalid";
      if (!data.expiry) e.expiry = "Required";
      if (data.cvv.length !== 3) e.cvv = "Invalid";
    }
    return e;
  }
};
