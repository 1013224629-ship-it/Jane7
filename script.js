const messages = document.getElementById("messages");
const chatForm = document.getElementById("chatForm");
const chatInput = document.getElementById("chatInput");

const appendMessage = (text, role) => {
  const item = document.createElement("article");
  item.className = `bubble ${role}`;
  item.innerHTML = `<p>${text}</p>`;
  messages.appendChild(item);
  messages.scrollTop = messages.scrollHeight;
};

chatForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const value = chatInput.value.trim();
  if (!value) return;

  appendMessage(value, "user");
  appendMessage("已记录你的问题，我将基于稳健性、流动性和收益性给出建议。", "ai");
  chatInput.value = "";
});

document.querySelectorAll(".quick-card").forEach((card) => {
  card.addEventListener("click", () => {
    chatInput.value = card.textContent;
    chatInput.focus();
  });
});
