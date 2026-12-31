"use strict";
const menuButton = document.getElementById("menuButton");
const navigation = document.getElementById("navigation");

menuButton.addEventListener("click", () => {
  const open = menuButton.getAttribute("aria-expanded") !== "true";
  menuButton.setAttribute("aria-expanded", String(open));
  navigation.classList.toggle("open", open);
});

navigation.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    menuButton.setAttribute("aria-expanded", "false");
    navigation.classList.remove("open");
  });
});

const filterButtons = [...document.querySelectorAll("[data-filter]")];
const experiences = [...document.querySelectorAll("[data-category]")];
filterButtons.forEach(button => {
  button.addEventListener("click", () => {
    const filter = button.dataset.filter;
    filterButtons.forEach(item => item.setAttribute("aria-pressed", String(item === button)));
    let shown = 0;
    experiences.forEach(article => {
      article.hidden = filter !== "all" && article.dataset.category !== filter;
      if (!article.hidden) shown += 1;
    });
    document.getElementById("experienceStatus").textContent = shown + " experience entries shown.";
  });
});
