import View from "./View.js";

class ConfirmedView extends View {
  _generateMarkup(state) {
    return ` 
    <div class="flex grow flex-col items-center justify-center gap-4">
      <img class="mb-4  animate-reveal-zoom" src="assets/images/icon-thank-you.svg" alt="" />
      <h3 class="txt-1 font-ubuntu-bold">Thank you <span>${state.personalInfo.name.split(" ")[0]}!</span></h3>
      <p class="text-grey-500 text-center text-balance">
        Thanks for confirming your subscription! We hope you have fun using our platform. If you ever need support, please
        feel free to email us at support@loremgaming.com.
      </p>
    </div>
    `;
  }
}

export default new ConfirmedView();
