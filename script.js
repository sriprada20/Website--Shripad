document.addEventListener("DOMContentLoaded", () => {
  // Keep the mobile hero copy above the portrait at every breakpoint.
  const headerContainer = document.querySelector("#header .container");
  const headerText = document.querySelector(".header-text");
  const headerImage = document.querySelector(".header-image");

  function updateHeroOrder() {
    if (!headerContainer || !headerText || !headerImage) return;
    if (window.matchMedia("(max-width: 640px)").matches) {
      headerContainer.insertBefore(headerText, headerImage);
    } else {
      headerContainer.insertBefore(headerImage, headerText);
    }
  }
  updateHeroOrder();
  window.addEventListener("resize", updateHeroOrder);

  function updateSmallScreenLayout() {
    const isSmall = window.matchMedia("(max-width: 640px)").matches;
    document.querySelectorAll(".about-col-1, .about-col-2, .contact-left, .contact-right, .col").forEach((element) => {
      if (isSmall) {
        element.style.width = "100%";
        element.style.maxWidth = "100%";
        element.style.minWidth = "0";
      } else {
        element.style.removeProperty("width");
        element.style.removeProperty("max-width");
        element.style.removeProperty("min-width");
      }
    });
    document.querySelectorAll("#about .row, #contact .row, #skills-section .row").forEach((row) => {
      if (isSmall) row.style.flexDirection = "column";
      else row.style.removeProperty("flex-direction");
    });
  }
  updateSmallScreenLayout();
  window.addEventListener("resize", updateSmallScreenLayout);

  // 1. About Section Tabs
  const tabLinks = document.querySelectorAll(".tab-links");
  const tabContents = document.querySelectorAll(".tab-contains");

  tabLinks.forEach((link) => {
    link.addEventListener("click", () => {
      tabLinks.forEach((item) => item.classList.remove("active-link"));
      tabContents.forEach((content) => content.classList.remove("active-tab"));

      link.classList.add("active-link");
      const targetId = link.getAttribute("data-tab");
      document.getElementById(targetId).classList.add("active-tab");
    });

    // Convert keyboard-focusable text tabs into real tab buttons
    tabLinks.forEach((link) => {
      link.setAttribute("role", "tab");
      link.setAttribute("tabindex", link.classList.contains("active-link") ? "0" : "-1");
    });

    tabLinks.forEach((link) => {
      link.addEventListener("keydown", (event) => {
        if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
        const links = [...tabLinks];
        const currentIndex = links.indexOf(link);
        const nextIndex = event.key === "ArrowRight"
          ? (currentIndex + 1) % links.length
          : (currentIndex - 1 + links.length) % links.length;
        links[nextIndex].focus();
        links[nextIndex].click();
      });
    });
  });

  // 2. Mobile Side Menu
  const sideMenu = document.getElementById("sidemenu");
  const openMenu = document.getElementById("open-menu");
  const closeMenu = document.getElementById("close-menu");

  if (openMenu && closeMenu && sideMenu) {
    const isDesktopNavigation = window.matchMedia("(min-width: 1025px)").matches;
    sideMenu.style.visibility = isDesktopNavigation ? "visible" : "hidden";
    sideMenu.classList.toggle("menu-open", isDesktopNavigation);
    openMenu.setAttribute("role", "button");
    openMenu.setAttribute("tabindex", "0");
    closeMenu.setAttribute("role", "button");
    closeMenu.setAttribute("tabindex", "0");
    openMenu.setAttribute("aria-expanded", "false");

    const openSideMenu = () => {
      sideMenu.classList.add("menu-open");
      sideMenu.style.visibility = "visible";
      openMenu.setAttribute("aria-expanded", "true");
      closeMenu.focus();
    };
    const closeSideMenu = () => {
      sideMenu.classList.remove("menu-open");
      sideMenu.style.visibility = "hidden";
      openMenu.setAttribute("aria-expanded", "false");
    };
    const syncNavigationMode = () => {
      const isDesktop = window.matchMedia("(min-width: 1025px)").matches;
      if (isDesktop) {
        sideMenu.classList.add("menu-open");
        sideMenu.style.visibility = "visible";
        openMenu.setAttribute("aria-expanded", "false");
      } else {
        sideMenu.classList.remove("menu-open");
        sideMenu.style.visibility = "hidden";
        openMenu.setAttribute("aria-expanded", "false");
      }
    };
    window.addEventListener("resize", syncNavigationMode);

    openMenu.addEventListener("click", openSideMenu);
    openMenu.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") openSideMenu();
    });
    closeMenu.addEventListener("click", closeSideMenu);
    closeMenu.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") closeSideMenu();
    });
    sideMenu.querySelectorAll("a").forEach((anchor) => {
      anchor.addEventListener("click", closeSideMenu);
    });
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") closeSideMenu();
    });
  }

  // 3. Dynamic Role Typing Effect
  const roles = [
    "Full Stack Developer",
    "React & Next.js Specialist",
    "Shopify Liquid Developer",
    "MERN Stack Engineer"
  ];
  let roleIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  const typedElement = document.getElementById("typed-role");

  function typeEffect() {
    if (!typedElement) return;
    const currentRole = roles[roleIndex];

    if (isDeleting) {
      typedElement.textContent = currentRole.substring(0, charIndex - 1);
      charIndex--;
    } else {
      typedElement.textContent = currentRole.substring(0, charIndex + 1);
      charIndex++;
    }

    let speed = isDeleting ? 50 : 100;

    if (!isDeleting && charIndex === currentRole.length) {
      speed = 1800;
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
      speed = 400;
    }

    setTimeout(typeEffect, speed);
  }
  typeEffect();

  // 4. AI Portfolio Assistant Logic
  const toggleBtn = document.getElementById("ai-toggle-btn");
  const closeBtn = document.getElementById("ai-close-btn");
  const chatWindow = document.getElementById("ai-chat-window");
  const aiForm = document.getElementById("ai-input-form");
  const aiInput = document.getElementById("ai-user-input");
  const aiMessages = document.getElementById("ai-messages");
  const suggestionChips = document.querySelectorAll(".suggestion-chip");

  if (toggleBtn && closeBtn && chatWindow) {
    toggleBtn.addEventListener("click", () => {
      chatWindow.classList.toggle("hidden");
      if (!chatWindow.classList.contains("hidden") && aiInput) {
        aiInput.focus();
      }
    });

    closeBtn.addEventListener("click", () => {
      chatWindow.classList.add("hidden");
    });
  }

  // Knowledge base tailored to Shripad K Aithal
  function getAIResponse(query) {
    const q = query.toLowerCase();

    if (q.includes("skill") || q.includes("tech") || q.includes("stack") || q.includes("know")) {
      return "Shripad specializes in JavaScript, React.js (70%), Next.js (70%), Node.js (60%), Express.js (60%), Shopify Liquid (60%), PHP Laravel (50%), SQL/MySQL (50%), HTML, and CSS.";
    }
    if (q.includes("experience") || q.includes("work") || q.includes("intern") || q.includes("job")) {
      return "Shripad worked as a MERN Stack Intern at Zephyr Technologies (Jan–May 2025), a Frontend Development Intern at Grow4tech Pvt. Ltd. (Sept 2023–May 2024), and an Associate Analyst at Semnox Solutions (Aug 2022–Jun 2023).";
    }
    if (q.includes("shopify") || q.includes("ecommerce") || q.includes("e-commerce")) {
      return "Yes! Shripad has strong expertise in Shopify Liquid themes, custom e-commerce integrations, and building fast React/Next.js storefronts.";
    }
    if (q.includes("project") || q.includes("portfolio") || q.includes("build")) {
      return "His featured projects include a Full-Stack E-commerce Website built with React & Next.js, a real-time 3-D Portfolio website, and a responsive Netflix Clone.";
    }
    if (q.includes("education") || q.includes("college") || q.includes("degree") || q.includes("study")) {
      return "Shripad holds a B.Tech in Computer Science from Srinivas University, College of Engineering and Technology.";
    }
    if (q.includes("contact") || q.includes("hire") || q.includes("email") || q.includes("phone") || q.includes("location")) {
      return "You can reach Shripad at shripadaithal4@gmail.com or call +91 7204921713. He is based in Mangalore, Karnataka, India, and is open to opportunities!";
    }
    if (q.includes("resume") || q.includes("cv")) {
      return "You can view or download Shripad's full resume using the 'Resume' button in the navigation bar or the Contact section.";
    }
    if (q.includes("hi") || q.includes("hello") || q.includes("hey")) {
      return "Hello! How can I help you learn more about Shripad K Aithal's development work?";
    }

    return "I can tell you about Shripad's skills (React, Next.js, Node, Shopify), internships, projects, education, or contact details. What would you like to know?";
  }

  function appendMessage(text, sender) {
    const msgDiv = document.createElement("div");
    msgDiv.classList.add("ai-msg", sender);
    msgDiv.textContent = text;
    aiMessages.appendChild(msgDiv);
    aiMessages.scrollTop = aiMessages.scrollHeight;
    return msgDiv;
  }

  function handleUserQuery(text) {
    if (!text.trim()) return;
    appendMessage(text, "user");

    const typingDiv = appendMessage("Thinking...", "bot");
    setTimeout(() => {
      typingDiv.textContent = getAIResponse(text);
      aiMessages.scrollTop = aiMessages.scrollHeight;
    }, 450);
  }

  if (aiForm && aiInput) {
    aiForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const text = aiInput.value;
      aiInput.value = "";
      handleUserQuery(text);
    });
  }

  if (suggestionChips) {
    suggestionChips.forEach((chip) => {
      chip.addEventListener("click", () => {
        handleUserQuery(chip.getAttribute("data-query"));
      });
    });
  }

  // 5. Contact Form Submission Feedback
  const contactForm = document.getElementById("contact-form");
  const msgSpan = document.getElementById("msg");

  if (contactForm && msgSpan) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = contactForm.elements.Name.value.trim();
      const email = contactForm.elements["E-mail"].value.trim();
      const message = contactForm.elements.Message.value.trim();
      const subject = encodeURIComponent(`Portfolio enquiry from ${name}`);
      const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
      window.location.href = `mailto:shripadaithal4@gmail.com?subject=${subject}&body=${body}`;
      msgSpan.textContent = "Your email app should open with the message ready to send.";
    });
  }
});


