import "./styles/global.css";
import { mountHome } from "./views/home/home.js";
import { mountForm } from "./views/form/form.js";
import { mountResult } from "./views/result/result.js";

const app = document.getElementById("app");
const state = { view: "home", result: null };

function navigate(view, result = null) {
  if (result !== null) state.result = result;
  state.view = view;
  render();
  window.scrollTo({ top: 0, behavior: "instant" });
}

function render() {
  app.innerHTML = "";
  const handlers = {
    goHome: () => navigate("home"),
    goForm: () => navigate("form"),
    goResult: (result) => navigate("result", result),
  };
  switch (state.view) {
    case "home": mountHome(app, handlers); break;
    case "form": mountForm(app, handlers); break;
    case "result": mountResult(app, state.result, handlers); break;
  }
}

render();
