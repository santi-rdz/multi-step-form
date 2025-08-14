export const state = {
  currentStep: 0,

  personalInfo: {
    name: "",
    email: "",
    phone: "",
  },
  planInfo: {
    plan: "",
    price: "",
    billingType: "monthly",
  },
  adds: [],
};

export function isValidForm(data) {
  if (state.currentStep === 0) {
    const { name, email, phone } = Object.fromEntries(data);
    const dataObj = { name, email, phone };

    if (!validateInputs(dataObj)) return;
    setPersonalInfo(dataObj);
  }
  if (state.currentStep === 1) {
    const selectedPlan = data.get("plan");
    togglePlanAlert(selectedPlan);
    if (!selectedPlan) return;
    const dataObj = { plan: selectedPlan, price: getPlanPrice(), billingType: getBillingType() };
    setPlanInfo(dataObj);
  }
  if (state.currentStep === 2) {
    const addsSelected = document.querySelectorAll('input[name="add"]:checked');
    if (!addsSelected) return;
    const addLabes = Array.from(addsSelected, (checkbox) => checkbox.closest(".add"));
    setAddsInfo(addLabes);
  }
  return true;
}
function togglePlanAlert(selectedPlan) {
  document.querySelector(".step-form").classList.toggle("invalid-input", !selectedPlan);
}
function getPlanPrice() {
  const selectedPlanEL = document.querySelector(`input[name="plan"]:checked`);
  return +selectedPlanEL.closest(".plan").dataset.planPrice;
}
function validateInputs(dataObj) {
  toggleInputsErrors(dataObj);
  return allValid(dataObj);
}
function toggleInputsErrors(dataObj) {
  const { name, email, phone } = dataObj;
  const inputName = document.querySelector('input[name="name"]');
  const inputEmail = document.querySelector('input[name="email"]');
  const inputPhone = document.querySelector('input[name="phone"]');

  inputName.classList.toggle("invalid-input", !isValidName(name.trim()));
  inputEmail.classList.toggle("invalid-input", !isValidEmail(email.trim()));
  inputPhone.classList.toggle("invalid-input", !isValidPhone(phone.trim()));
}
const setAddsInfo = (addLabes) =>
  (state.adds = addLabes.map((addEL) => {
    return {
      name: addEL.dataset.add,
      price: addEL.dataset.price,
      id: addEL.dataset.index,
    };
  }));
const setPersonalInfo = (dataObj) => entries(dataObj).forEach(([key, value]) => (state.personalInfo[key] = value));
const setPlanInfo = (dataObj) => entries(dataObj).forEach(([key, value]) => (state.planInfo[key] = value));
const entries = (obj) => Object.entries(obj);
const isValidEmail = (email) => email !== "" && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
const isValidName = (name) => name !== "" && name.split(" ").length >= 2;
const isValidPhone = (phone) => phone !== "" && getPhoneRegex().test(phone);
const allValid = ({ name, email, phone }) => isValidName(name) && isValidEmail(email) && isValidPhone(phone);
const getPhoneRegex = () => /^\+?[\d\s\-()]{7,}$/;
const getBillingType = () => (isYearly() ? "yearly" : "monthly");
const isYearly = () => document.querySelector('input[name="billingType"]').checked;
