import View from "./View.js";

class SummaryView extends View {
  addChangePlanHandler(handler) {
    document.addEventListener("click", (e) => {
      const btn = e.target.closest(".change");
      if (!btn) return;
      const isToPlan = btn.classList.contains("change-plan");
      handler(isToPlan);
    });
  }
  _generateAddsMarkup(adds, billingType) {
    return adds.length > 0
      ? adds
          .map(
            ({ name, price }) =>
              `
          <li class="add flex justify-between">
            <p class="add-name">${name}</p>
            <p class="add-price text-blue-950">+$${price}/${billingType === "yearly" ? "yr" : "mo"}</p>
          </li>`,
          )
          .join("")
      : `No Add-ons Selected!
                          <a class="block change change-adds  underline w-fit text-grey-500 change cursor-pointer hover:text-purple-600">Add</a>
`;
  }

  _generateMarkup(state) {
    const {
      planInfo: { plan, price, billingType },
      adds,
    } = state;
    const addsTotal = adds.reduce((acc, curr) => +curr.price + acc, 0);
    const total = price + addsTotal;
    return `
      <header class="step-header">
          <h1 class="step-title txt-1 font-ubuntu-bold mb-2">Finishing up</h1>
          <p class="step-description txt-2 text-grey-500">Double-check everything looks OK before confirming.</p>
      </header>
          <form action="#" class="step-form flex flex-col mt-[clamp(1.5rem,1.1479rem+1.5023vw,2.5rem)]" data-step="3" novalidate>
          <section class="step-form-content">
            <div class="space-y-2 md:space-y-4">
              <div class="summary divide-grey-500 space-y-4 divide-y-[0.5px] rounded-lg bg-blue-50 p-4">
                <div class="plan-summary flex items-center justify-between pb-4 txt-2">
                  <div>
                    <p class="plan font-ubuntu-medium text-lg md:text-xl   "><span class="plan-name">${plan}</span> <span class="plan-cycle">(${billingType})</span></p>
                    <a class=" underline text-grey-500 change change-plan cursor-pointer hover:text-purple-600">Change</a>
                  </div>
                  <span class="plan-price font-ubuntu-bold text-lg md:text-xl ">$${price}/${billingType === "yearly" ? "yr" : "mo"}</span>
                </div>
                <ul class="plan-adds space-y-2 text-grey-500"">
                
                 ${this._generateAddsMarkup(adds, billingType)}
            
                </ul>
                 
              </div>
              <div class="total-container flex justify-between px-4">
                <p class="total text-grey-500 text-lg">Total <span class="cycle">(per ${billingType === "yearly" ? "Year" : "Month"})</span></p>
                <span class="total-price font-ubuntu-bold txt-1 text-purple-600">+${total}/${billingType === "yearly" ? "yr" : "mo"}</span>
              </div>
            </div>
          </section>
          <div
          class="buttons-container fixed bottom-0 left-0 flex w-full justify-between bg-white p-5 text-end md:static md:mt-auto md:p-0 "
        >
        </div>
        </form>
    `;
  }
}

export default new SummaryView();
