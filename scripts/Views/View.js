export default class View {
  _parentElement = document.querySelector(".step-content");

  render(state, isButtons = false) {
    const markup = this._generateMarkup(state);
    !isButtons
      ? (this._parentElement.innerHTML = markup)
      : (document.querySelector(".buttons-container").innerHTML = markup);
  }
  _clear() {
    this._parentElement.innerHTML = "";
  }
  isYearly(billingType) {
    return billingType === "yearly";
  }
}
