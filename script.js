const menuBtn = document.getElementById("menu-btn");
const nav = document.getElementById("nav");
const preloader = document.getElementById("preloader");
const progressText = document.getElementById("preloader-progress");
const progressFill = document.getElementById("loader-fill");
const scrollMeterFill = document.getElementById("scroll-meter-fill");

if (preloader && progressText && progressFill) {
  const start = performance.now();
  let value = 0;
  let timerId = null;

  const paintProgress = (nextValue) => {
    value = Math.max(0, Math.min(100, nextValue));
    progressText.textContent = `${Math.round(value)}%`;
    progressFill.style.width = `${value}%`;
  };

  timerId = window.setInterval(() => {
    if (value >= 92) {
      return;
    }

    paintProgress(value + Math.random() * 7);
  }, 110);

  const closePreloader = () => {
    if (timerId) {
      window.clearInterval(timerId);
    }

    paintProgress(100);

    window.setTimeout(() => {
      preloader.classList.add("hide");
      document.body.classList.remove("loading");
      document.body.classList.add("intro-ready");
    }, 180);

    window.setTimeout(() => {
      preloader.remove();
    }, 980);
  };

  const minSplashTime = 1400;

  window.addEventListener("load", () => {
    const elapsed = performance.now() - start;
    const wait = Math.max(minSplashTime - elapsed, 0);
    window.setTimeout(closePreloader, wait);
  });
}

if (menuBtn && nav) {
  menuBtn.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", String(isOpen));
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      nav.classList.remove("open");
      menuBtn.setAttribute("aria-expanded", "false");
    });
  });
}

if (scrollMeterFill) {
  const updateScrollMeter = () => {
    const scrollTop = window.scrollY;
    const total = document.documentElement.scrollHeight - window.innerHeight;
    const progress = total > 0 ? (scrollTop / total) * 100 : 0;
    scrollMeterFill.style.width = `${progress}%`;
  };

  updateScrollMeter();
  window.addEventListener("scroll", updateScrollMeter, { passive: true });
  window.addEventListener("resize", updateScrollMeter);
}

const sectionLinks = [...document.querySelectorAll(".nav a")];
const sections = sectionLinks
  .map((link) => document.querySelector(link.getAttribute("href")))
  .filter(Boolean);

if (sectionLinks.length && sections.length) {
  const sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) {
          return;
        }

        const id = `#${entry.target.id}`;
        sectionLinks.forEach((link) => {
          const active = link.getAttribute("href") === id;
          link.classList.toggle("active", active);
        });
      });
    },
    { threshold: 0.45 }
  );

  sections.forEach((section) => sectionObserver.observe(section));
}

const revealItems = [...document.querySelectorAll(".reveal")];

revealItems.forEach((item, index) => {
  item.style.transitionDelay = `${index * 60}ms`;
});

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.16 }
);

revealItems.forEach((item) => revealObserver.observe(item));

const heroMedia = document.getElementById("hero-media");
if (heroMedia) {
  window.addEventListener("mousemove", (event) => {
    const relativeX = event.clientX / window.innerWidth - 0.5;
    const relativeY = event.clientY / window.innerHeight - 0.5;

    heroMedia.style.transform = `rotateY(${relativeX * 4}deg) rotateX(${relativeY * -3}deg)`;
  });
}

const emailForm = document.getElementById("email-form");

if (emailForm) {
  emailForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = document.getElementById("contact-name")?.value.trim() || "";
    const email = document.getElementById("contact-email")?.value.trim() || "";
    const message = document.getElementById("contact-message")?.value.trim() || "";

    const subject = encodeURIComponent(`Novo contato pelo site - ${name}`);
    const bodyText = [
      `Nome: ${name}`,
      `Email: ${email}`,
      "",
      "Mensagem:",
      message,
    ].join("\n");
    const body = encodeURIComponent(bodyText);

    window.location.href = `mailto:contato@version27.com.br?subject=${subject}&body=${body}`;
  });
}
