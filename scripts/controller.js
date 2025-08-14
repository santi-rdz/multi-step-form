"use strict";
import * as model from "./model.js";
import addStepView from "./Views/addsView.js";
import planStepView from "./Views/planStepView.js";
import infoStepView from "./Views/infoStepView.js";
import ButtonsView from "./Views/ButtonsView.js";
import CurrentStepView from "./Views/CurrentStepView.js";
import SummaryView from "./Views/SummaryView.js";
import ConfirmedView from "./Views/ConfirmedView.js";

const stepViews = {
  0: () => infoStepView.render(model.state),
  1: () => planStepView.render(model.state),
  2: () => addStepView.render(model.state),
  3: () => SummaryView.render(model.state),
  4: () => ConfirmedView.render(model.state),
};

init();
function init() {
  stepViews[0]();
  ButtonsView.render(model.state, true);
  planStepView.addHandlerTogglCycle(controlCycle);
  ButtonsView.addFormHanlder(controlForm);
  ButtonsView.addGoBackHandler(controlForm);
  SummaryView.addChangePlanHandler(controlChangePlan);
}

function controlForm(data, goback = false) {
  if (!goback && !model.isValidForm(data, model.state.currentStep)) return;
  goback ? model.state.currentStep-- : model.state.currentStep++;
  stepViews[model.state.currentStep]?.();
  if (model.state.currentStep === 4) return;
  ButtonsView.render(model.state, true);
  CurrentStepView.updateCurrentStep(model.state);
}
function controlChangePlan(isToPlan) {
  isToPlan ? stepViews[1]() : stepViews[2]();
  model.state.currentStep = isToPlan ? 1 : 2;
  ButtonsView.render(model.state, true);
  CurrentStepView.updateCurrentStep(model.state);
}

function controlCycle(isYearly) {
  planStepView.updatePlansPrices(isYearly);
}
