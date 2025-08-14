import View from "./View.js";

class ButtonsView extends View {
  addFormHanlder(handler) {
    document.addEventListener("submit", (e) => {
      if (e.target.matches("form")) {
        e.preventDefault();
        const data = new FormData(e.target);
        handler(data);
      }
    });
  }
  addGoBackHandler(handler) {
    document.addEventListener("click", (e) => {
      const btn = e.target.closest(".btn-back");
      if (!btn) return;
      handler(null, true);
    });
  }
  _generateMarkup({ currentStep }) {
    const buttonText = currentStep === 3 ? "Confirm" : "Next Step";
    const bgColor = currentStep === 3 ? "bg-purple-600" : "bg-purple-950";
    return `
    <div
            class="buttons-container fixed bottom-0 left-0 flex w-full justify-between bg-white p-5 text-end md:static md:mt-14 md:p-0 lg:mt-16"
    >
      <button
        type="button"
        class="btn-back hover:text-gray-500 transition-colors duration-200 btn-step text-grey-500 font-ubuntu-medium ${currentStep > 0 ? "" : "hidden"} cursor-pointer"
        data-goto="${currentStep - 1}"
      >
        Go Back
      </button>
      <button
        class="btn-next btn-step transition-opacity duration-200  txt-3 font-ubuntu-medium ml-auto cursor-pointer rounded-sm ${bgColor} hover:opacity-80 px-4 py-3 text-white"
        type="submit"
        data-goto="${currentStep + 1}"
      >
        ${buttonText}
      </button>
    </div>`;
  }
}

export default new ButtonsView();
