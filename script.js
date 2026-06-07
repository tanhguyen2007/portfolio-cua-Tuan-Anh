const infoData = window.PORTFOLIO_INFO || {};

const applyInfoData = () => {
  document.querySelectorAll("[data-key]").forEach((item) => {
    const key = item.dataset.key;

    if (Object.prototype.hasOwnProperty.call(infoData, key)) {
      item.textContent = infoData[key] || "";
    }
  });
};

applyInfoData();

const menuButton = document.querySelector(".menu-button");
const nav = document.querySelector(".site-nav");
const navLinks = document.querySelectorAll(".site-nav a");

if (menuButton && nav) {
  menuButton.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
  });
}

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    nav?.classList.remove("open");
    menuButton?.setAttribute("aria-expanded", "false");
  });
});

const observedSections = [...navLinks]
  .map((link) => {
    const href = link.getAttribute("href");
    return href?.startsWith("#") ? document.querySelector(href) : null;
  })
  .filter(Boolean);

if ("IntersectionObserver" in window && observedSections.length) {
  const sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        const link = document.querySelector(`.site-nav a[href="#${entry.target.id}"]`);

        if (entry.isIntersecting && link) {
          navLinks.forEach((navLink) => navLink.classList.remove("active"));
          link.classList.add("active");
        }
      });
    },
    { rootMargin: "-40% 0px -50% 0px", threshold: 0.01 }
  );

  observedSections.forEach((section) => sectionObserver.observe(section));
}
