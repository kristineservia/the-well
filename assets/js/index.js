import { renderHomeView } from "./home-view.js";

// ROUTER FUNCTION -App's URL HASH Navigation Method-

function router() {
  //the 'window.location.hash' line returns whatever comes after the # symbol on the browser's URL.
  const route = window.location.hash;

  //if the URL doesn't have a "#/section to view", assign it the default of "#/home".
  if (route === "") {
    window.location.hash = "#/home";
    return;
  }

  if (route === "#/home") {
    document.querySelector("#gallery__home-view").hidden = false;
    document.querySelector("#gallery__about-view").hidden = true;
    document.querySelector("#gallery__login-view").hidden = true;
    document.querySelector("#gallery__gallery-view").hidden = true;
    renderHomeView();
  }

  if (route === "#/about") {
    document.querySelector("#gallery__home-view").hidden = true;
    document.querySelector("#gallery__about-view").hidden = false;
    document.querySelector("#gallery__login-view").hidden = true;
    document.querySelector("#gallery__gallery-view").hidden = true;
    console.log("'About' route activated!");
  }

  if (route === "#/login") {
    document.querySelector("#gallery__home-view").hidden = true;
    document.querySelector("#gallery__about-view").hidden = true;
    document.querySelector("#gallery__login-view").hidden = false;
    document.querySelector("#gallery__gallery-view").hidden = true;
    console.log("'Login' route activated!");
  }

  if (route === "#/gallery") {
    document.querySelector("#gallery__home-view").hidden = true;
    document.querySelector("#gallery__about-view").hidden = true;
    document.querySelector("#gallery__login-view").hidden = true;
    document.querySelector("#gallery__gallery-view").hidden = false;
    console.log("'Gallery' route activated!");
  }

  if (route === "#/create-new-set") {
    console.log("'Create' route activated!");
  }

  if (
    route !== "#/home" &&
    route !== "#/about" &&
    route !== "#/login" &&
    route !== "#/gallery" &&
    route !== "#/create-new-set"
  ) {
    window.location.hash = "#/home";
  }

  console.log(route);
}

//Run the Router function once when the page first loads
router();

//Run the Router function again when the page has a hash change
window.addEventListener("hashchange", router);
