import View from "./View.js";

class planStepView extends View {
  _plans = [
    { name: "Arcade", img: "assets/images/icon-arcade.svg", monthly: 9, yearly: 90 },
    { name: "Advanced", img: "assets/images/icon-advanced.svg", monthly: 12, yearly: 120 },
    { name: "Pro", img: "assets/images/icon-pro.svg", monthly: 15, yearly: 150 },
  ];
  addHandlerTogglCycle(handler) {
    document.addEventListener("click", (e) => {
      const btn = e.target.closest(".btn-toggle");
      if (!btn) return;
      const isYearly = btn.querySelector('input[name="billingType"]').checked;
      btn.closest(".toggle-container").classList.toggle("yearly", isYearly);
      handler(isYearly);
    });
  }
  _generateMarkup(state) {
    const {
      planInfo: { billingType },
    } = state;
    return `
      <header class="step-header">
          <h1 class="step-title txt-1 font-ubuntu-bold mb-2">Select your plan</h1>
          <p class="step-description txt-2 text-grey-500">You have the option of monthly or yearly billing.</p>
      </header>
          <form action="#" class="step-form flex flex-col  mt-[clamp(0.5rem,0.456rem+0.1878vw,0.625rem)]" data-step="1" novalidate>
          <section class="step-form-content">
           <p
                class="mb-2 text-start text-base text-red-500 opacity-0 transition-opacity duration-200 invalid-input:opacity-100"
              >
                Please Select a Plan
              </p>
            <div class="flex flex-col gap-2 lg:flex-row lg:gap-6 [&_label]:flex-1">
                ${this._plans
                  .map(({ name, img, monthly, yearly }, i) => {
                    const price = this.isYearly(billingType) ? yearly : monthly;
                    const delay = i * 0.2;
                    return `
                  <label
                    data-plan="${name}"
                    data-plan-price="${price}"
                    style="animation-delay:${delay}s"
                    class="plan min-h-[100px] animate-reveal-up  flex cursor-pointer items-center gap-4 rounded-lg border border-purple-200 lg:gap-12 p-4 transition-transform duration-300 hover:-translate-y-1 hover:border-purple-600 has-checked:border-purple-600 has-checked:bg-blue-50 lg:flex-col lg:items-start"
                  >
                    <img src=${img} alt="" />
                    <div class="plan-info flex flex-col md:flex-row md:items-center grow justify-between lg:flex-col lg:justify-start lg:items-start">
                      <div class="">
                        <p class="plan-name font-ubuntu-medium text-base">${name}</p>
                        <p class="plan-price text-grey-500 text-sm">$<span class="price">${price}/${this.isYearly(billingType) ? "yr" : "mo"}</span></p>
                      </div>
                      <span class="text-sm free  ${this.isYearly(billingType) ? "flex" : "hidden"}" text-blue-950">2 months free</span>
                    </div>
                    <input value="${name}" ${state.planInfo.plan === name ? "checked" : ""} class="hidden" type="radio" name="plan" />
                  </label>
                `;
                  })
                  .join("")}
                  
            </div>
            
            <div class="toggle-container mt-4 flex justify-center gap-4 rounded-lg bg-blue-50 py-4 md:mt-8">
              <p class="yearly:text-grey-500 font-ubuntu-medium text-blue-950" data-cycle="monthly">Monthly</p>
              <label class="btn-toggle relative h-7 w-12 cursor-pointer rounded-full bg-blue-950">
                <input type="checkbox" name="billingType" ${this.isYearly(billingType) ? "checked" : ""} value="yearly" class="peer hidden" />
                <div
                  class="absolute top-1/2 left-1 size-5 -translate-y-1/2 rounded-full bg-white transition-transform duration-300 peer-checked:translate-x-5"
                ></div>
              </label>
              <p class="text-grey-500 yearly:text-blue-950 font-ubuntu-medium">Yearly</p>
            </div>
          </section>
          <div
          class="buttons-container fixed bottom-0 left-0 flex w-full justify-between bg-white p-5 text-end md:static md:p-0 md:mt-auto"
        >
        </div>
        </form>
    `;
  }
  updatePlansPrices(isYearly) {
    const plans = document.querySelectorAll(".plan");
    plans.forEach((plan, i) => {
      const { monthly, yearly } = this._plans[i];
      const price = isYearly ? yearly : monthly;
      const priceElement = plan.querySelector(".price");
      const freeMonths = plan.querySelector(".free");
      priceElement.textContent = `${price}/${isYearly ? "yr" : "mo"}`;
      freeMonths.classList.toggle("hidden", !isYearly);
      plan.dataset.planPrice = price;
    });
  }
}

export default new planStepView();
