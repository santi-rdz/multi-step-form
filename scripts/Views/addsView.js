import View from "./View.js";

class addStepView extends View {
  _adds = [
    { name: "Online Service", desc: "Access to multiplayer games", monthly: 1, yearly: 10 },
    { name: "Larger Storage", desc: "Extra 1TB of cloud save", monthly: 2, yearly: 20 },
    { name: "Customizable Profile", desc: "Custom theme on your profile", monthly: 2, yearly: 20 },
  ];
  _generateMarkup(state) {
    const {
      planInfo: { billingType },
    } = state;
    console.log(state.adds);
    return ` 
      <header class="step-header">
          <h1 class="step-title txt-1 font-ubuntu-bold mb-2">Pick add-ons</h1>
          <p class="step-description txt-2 text-grey-500">Add-ons help enhance your gaming experience.</p>
      </header>
          <form action="#" class="step-form flex flex-col mt-[clamp(1.5rem,1.1479rem+1.5023vw,2.5rem)]" data-step="2" novalidate>
          <section class="step-form-content">
            <div class="space-y-2 md:space-y-4"> 
               
                ${this._adds
                  .map(({ name, desc, monthly, yearly }, i) => {
                    const price = this.isYearly(billingType) ? yearly : monthly;
                    const isChecked = state.adds.some((add) => add.id == i);
                    const delay = i * 0.2;
                    return `
                    
                  <label
                    data-add="${name}"
                    data-price="${price}"
                    style="animation-delay:${delay}s"
                    data-index="${i}"

                    class="add flex animate-reveal-up has-checked:border-purple-600 has-checked:bg-purple-50 cursor-pointer items-center gap-4 rounded-lg border border-purple-200 p-4"
                  >
                    <input value="${name.toLowerCase()}" ${isChecked ? "checked" : ""} class="peer hidden" name="add" type="checkbox" />
                    <div class="flex size-5 items-center justify-center rounded-sm border border-purple-200 bg-white peer-checked:bg-purple-600">
                      <img src="assets/images/icon-checkmark.svg" alt="" />
                    </div>
                    <div class="add-info">
                      <p class="add-title font-ubuntu-bold">${name}</p>
                      <p class="add-description text-grey-500">${desc}</p>
                    </div>
                    <p class="add-price ml-auto text-purple-600">
                      +$${price}/${this.isYearly(billingType) ? "yr" : "mo"}
                    </p>
                  </label>
                `;
                  })
                  .join("")}
            </div>
          </section>
          <div
          class="buttons-container fixed bottom-0 left-0 flex w-full justify-between bg-white p-5 text-end md:static md:mt-auto md:p-0"
        >
        </div>
        </form>
    `;
  }
}

export default new addStepView();
