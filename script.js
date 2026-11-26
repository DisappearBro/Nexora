const input = document.getElementById("idea-input");
const count = document.getElementById("char-count");
const response = document.getElementById("response");
const sendButton = document.getElementById("send-button");

document.getElementById("year").textContent = new Date().getFullYear();

input.addEventListener("input", () => {
  count.textContent = input.value.length;
});

document.querySelectorAll("[data-prompt], [data-fill]").forEach((button) => {
  button.addEventListener("click", () => {
    input.value = button.dataset.prompt || button.dataset.fill || "";
    count.textContent = input.value.length;
    input.focus();
  });
});

sendButton.addEventListener("click", () => {
  const idea = input.value.trim();
  if (!idea) {
    response.hidden = false;
    response.textContent = "Start with a question or idea above. Even a small thought is a good beginning.";
    input.focus();
    return;
  }

  response.hidden = false;
  response.textContent = "Your idea is a starting point. Here’s a simple way to explore it:\n\n1. Define what you want to achieve.\n2. Break it into one small, clear next step.\n3. Try that step, notice what happens, and improve your approach.\n\nYour prompt: “" + idea + "”\n\nThis is a preview response from the Nexora demo. A real AI assistant is not connected yet.";
});
const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav-links");
menuButton.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
});
nav.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => {
  nav.classList.remove("open");
  menuButton.setAttribute("aria-expanded", "false");
}));
