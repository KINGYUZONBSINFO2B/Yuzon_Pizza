const accordionHeaders = document.querySelectorAll(".accordion-header");
if (accordionHeaders.length > 0) {
  accordionHeaders.forEach((header) => {
    header.addEventListener("click", () => {
      const content = header.nextElementSibling;
      const icon = header.querySelector(".icon");
      const isOpen = !content.classList.contains("hidden");

      document.querySelectorAll(".accordion-content").forEach((item) => {
        item.classList.add("hidden");
      });
      document
        .querySelectorAll(".accordion-header .icon")
        .forEach((itemIcon) => {
          itemIcon.classList.remove("fa-chevron-up");
          itemIcon.classList.add("fa-chevron-down");
        });
      if (!isOpen) {
        content.classList.remove("hidden");
        icon.classList.remove("fa-chevron-down");
        icon.classList.add("fa-chevron-up");
      }
    });
  });
}
