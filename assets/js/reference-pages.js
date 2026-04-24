document.querySelectorAll('a[href="#!"]').forEach((link) => {
  link.dataset.placeholderLink = "true";
  link.setAttribute("aria-disabled", "true");
  link.addEventListener("click", (event) => {
    event.preventDefault();
  });
});
