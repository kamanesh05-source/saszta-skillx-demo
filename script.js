const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

menuToggle.addEventListener("click", () => {
  const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isOpen));
  navLinks.classList.toggle("open");
});

navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    menuToggle.setAttribute("aria-expanded", "false");
    navLinks.classList.remove("open");
  });
});

const chatLauncher = document.querySelector(".chat-launcher");
const chatPanel = document.querySelector(".chat-panel");
const chatClose = document.querySelector(".chat-close");
const chatForm = document.querySelector(".chat-form");
const chatInput = document.querySelector("#chat-input");
const chatMessages = document.querySelector(".chat-messages");

const courseAnswers = {
  "corex": "CoreX is our hands-on, hardware-first track, with Smart IoT Systems, Drone Technology, Hybrid & EV Engineering, and AutoCAD Design.",
  "techx": "TechX is our future-first, industry-built track. Featured programs include AI & Machine Learning, Full Stack Dev with AI, and Cloud Engineering, plus three more.",
  "digix": "DigiX focuses on market-ready skills, with a Digital Marketing & SEO program.",
  "medix": "MediX offers precision skills for healthcare, including Medical Coding and Applied Psychology.",
  "ui/ux": "Our UI/UX Design program is a 16-week, project-led course covering research, wireframes, visual design and portfolio-ready case studies.",
  "design": "Our UI/UX Design program is best for you if you enjoy solving problems visually. It runs for 16 weeks and includes mentor feedback and portfolio projects.",
  "full-stack": "The Full-Stack Development program is 20 weeks and covers modern web development, practical applications and a complete portfolio project.",
  "development": "Choose Full-Stack Development if you enjoy coding and want to build complete websites or applications. It is a 20-week practical program.",
  "marketing": "Digital Marketing is a 12-week program covering strategy, content, performance campaigns and measurable growth.",
  "admissions": "Admissions start with a short course consultation. We will confirm your learning goals, suggested program, schedule and next steps.",
  "fee": "Fees vary by program and enrollment option. Email admissions@saszta.com for the current fee details and available payment plans.",
  "fees": "Fees vary by program and enrollment option. Email admissions@saszta.com for the current fee details and available payment plans.",
  "duration": "UI/UX Design takes 16 weeks, Full-Stack Development takes 20 weeks, and Digital Marketing takes 12 weeks.",
  "certificate": "You receive a course completion certificate after meeting the program project and attendance requirements.",
  "mentor": "Each course combines live guidance, project feedback and support from experienced mentors.",
  "contact": "For personal guidance, email admissions@saszta.com. Our admissions team can help with course selection, fees and schedules."
};

function openChat() {
  chatPanel.classList.add("open");
  chatPanel.setAttribute("aria-hidden", "false");
  chatLauncher.setAttribute("aria-expanded", "true");
  setTimeout(() => chatInput.focus(), 220);
}

function closeChat() {
  chatPanel.classList.remove("open");
  chatPanel.setAttribute("aria-hidden", "true");
  chatLauncher.setAttribute("aria-expanded", "false");
  chatLauncher.focus();
}

function addMessage(text, type) {
  const message = document.createElement("div");
  message.className = `message ${type}-message`;
  message.textContent = text;
  chatMessages.appendChild(message);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

function getAnswer(question) {
  const text = question.toLowerCase();

  if (text.includes("corex") || text.includes("iot") || text.includes("drone") || text.includes("autocad") || text.includes("ev engineering")) return courseAnswers.corex;
  if (text.includes("techx") || text.includes("machine learning") || text.includes("cloud engineering")) return courseAnswers.techx;
  if (text.includes("digix") || text.includes("seo")) return courseAnswers.digix;
  if (text.includes("medix") || text.includes("medical coding") || text.includes("psychology")) return courseAnswers.medix;
  if (text.includes("right course") || text.includes("which course")) {
    return "Tell me your goal: hardware and engineering (CoreX), AI and software (TechX), marketing (DigiX), or healthcare (MediX). I can point you to the matching track.";
  }
  if (text.includes("ui") || text.includes("ux") || text.includes("design")) return courseAnswers["ui/ux"];
  if (text.includes("full-stack") || text.includes("coding") || text.includes("development")) return courseAnswers["full-stack"];
  if (text.includes("marketing") || text.includes("campaign")) return courseAnswers["marketing"];
  if (text.includes("admission") || text.includes("enroll") || text.includes("join")) return courseAnswers.admissions;
  if (text.includes("fee") || text.includes("cost") || text.includes("price")) return courseAnswers.fee;
  if (text.includes("long") || text.includes("duration") || text.includes("week")) return courseAnswers.duration;
  if (text.includes("certificate") || text.includes("certification")) return courseAnswers.certificate;
  if (text.includes("mentor")) return courseAnswers.mentor;
  if (text.includes("contact") || text.includes("phone") || text.includes("email") || text.includes("call")) return courseAnswers.contact;

  return "I can best answer that for a specific course, admission, fee or schedule question. For a personal consultation, email admissions@saszta.com.";
}

chatLauncher.addEventListener("click", () => {
  chatPanel.classList.contains("open") ? closeChat() : openChat();
});
chatClose.addEventListener("click", closeChat);

chatForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const question = chatInput.value.trim();
  if (!question) return;
  addMessage(question, "user");
  chatInput.value = "";
  const suggestions = document.querySelector(".chat-suggestions");
  if (suggestions) suggestions.remove();

  window.setTimeout(() => addMessage(getAnswer(question), "bot"), 320);
});

document.querySelectorAll(".chat-suggestions button").forEach((button) => {
  button.addEventListener("click", () => {
    const question = button.dataset.question;
    addMessage(question, "user");
    button.parentElement.remove();
    window.setTimeout(() => addMessage(getAnswer(question), "bot"), 320);
  });
});

document.querySelectorAll(".course-button").forEach((button) => {
  button.addEventListener("click", () => {
    const track = button.dataset.track;
    openChat();
    addMessage(`Tell me about ${track}`, "user");
    window.setTimeout(() => addMessage(getAnswer(track), "bot"), 320);
  });
});
