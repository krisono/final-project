import { loadData } from "./model.js";

function route() {
  const hash = window.location.hash || "#home";
  const nav = document.querySelector(".nav-holder");

  nav.classList.toggle("nav-dark", hash !== "#home");

  document.querySelectorAll(".nav-links a").forEach(function (link) {
    link.classList.remove("active");
    if (link.getAttribute("href") === hash) {
      link.classList.add("active");
    }
  });

  loadData(hash);
}

window.addEventListener("hashchange", route);
route();
