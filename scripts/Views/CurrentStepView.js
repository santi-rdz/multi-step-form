class CurrentStepView {
  _parentElement = document.querySelector(".steps");
  updateCurrentStep({ currentStep }) {
    const activeStep = this._parentElement.querySelector(".active");
    activeStep.classList.remove("active");
    const newActiveStep = document.querySelector(`.step[data-step="${currentStep}"]`);
    newActiveStep.classList.add("active");
  }
}
export default new CurrentStepView();
