import View from "./View.js";

class InfoStepView extends View {
  _generateMarkup(state) {
    const { name, email, phone } = state.personalInfo;
    return `
      <header class="step-header">
          <h1 class="step-title txt-1 font-ubuntu-bold mb-2">Personal info</h1>
          <p class="step-description txt-2 text-grey-500">Please provide your name, email address, and phone number.</p>
      </header>
      <form action="#" class="step-form flex flex-col  mt-[clamp(1.5rem,1.1479rem+1.5023vw,2.5rem)]" data-step="0" novalidate>
        <section class="step-form-content">
          <div class="">
            <div class="form-field" data-field="name">
              <label for="name" class="txt-4 mb-2 block text-blue-950">Name</label>
              <input
                value="${name ?? ""}"
                class="peer txt-2 placeholder:font-ubuntu-medium invalid-input:border-red-500 invalid-input:text-red-600 w-full rounded-sm border border-purple-200 p-4 font-medium focus:border-purple-500 focus:ring-2 focus:ring-purple-200"
                type="text"
                name="name"
                id="name"
                placeholder="e.g. Stephen King"
              />

              <p
                class="mt-1 font-ubuntu-bold text-2 text-end text-sm text-red-500 opacity-0 transition-opacity duration-200 peer-[.invalid-input]:opacity-100"
              >
                Please provide a valid name.
              </p>
            </div>
            <div class="form-field" data-field="email">
              <label for="email" class="txt-4 mb-2 block text-blue-950">Email Address</label>

              <input
                value="${email ?? ""}"
                class="peer txt-2 placeholder:font-ubuntu-medium invalid-input:border-red-500 invalid-input:text-red-600 w-full rounded-sm border border-purple-200 p-4 font-medium focus:border-purple-500 focus:ring-2 focus:ring-purple-200"
                type="text"
                name="email"
                id="email"
                placeholder="e.g. stephenking@lorem.com"
              />

              <p
                class="mt-1 text-end font-ubuntu-bold text-2 text-sm text-red-500 opacity-0 transition-opacity duration-200 peer-[.invalid-input]:opacity-100"
              >
                Please provide a valid email address.
              </p>
            </div>
            <div class="form-field" data-field="phone">
              <label for="phone" class="txt-4 mb-2 block text-blue-950">Phone</label>

              <input
                value="${phone ?? ""}"
                class="peer txt-2 placeholder:font-ubuntu-medium invalid-input:border-red-500 invalid-input:text-red-600 w-full rounded-sm border border-purple-200 p-4 font-medium focus:border-purple-500 focus:ring-2 focus:ring-purple-200"
                type="tel"
                name="phone"
                id="phone"
                placeholder="e.g. +1 234 567 890"
              />

              <p
                class="mt-1 font-ubuntu-bold text-2 text-end text-sm text-red-500 opacity-0 transition-opacity duration-200 peer-[.invalid-input]:opacity-100"
              >
                Please provide a valid Phone number.
              </p>
            </div>
          </div>
        </section>
        <div
          class="buttons-container  fixed bottom-0 left-0 flex w-full justify-between bg-white p-5 text-end md:static md:p-0 md:mt-auto "
        >
          
        </div>
      </form>`;
  }
}

export default new InfoStepView();
