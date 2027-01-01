
const chat = document.getElementById("chat");
const form = document.getElementById("chat-form");
const input = document.getElementById("message-input");
const button = form.querySelector("button");

function addMessage(text, type) {
  const message = document.createElement("div");
  message.className = `message ${type}`;
  message.textContent = text;
  chat.appendChild(message);
  chat.scrollTop = chat.scrollHeight;
  return message;
}

form.addEventListener("submit", async (event) => {
  event.preventDefault();

  const message = input.value.trim();

  if (!message || button.disabled) return;

  addMessage(message, "user");
  input.value = "";

  button.disabled = true;
  button.textContent = "...";

  const loading = addMessage("Piszę odpowiedź...", "bot");

  try {
    const response = await fetch("/api/chat", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ message })
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || "Wystąpił błąd.");
    }

    loading.textContent = data.reply || "Brak odpowiedzi.";
  } catch (error) {
    loading.textContent =
      "Nie udało się połączyć z asystentem. Spróbuj ponownie.";
  } finally {
    button.disabled = false;
    button.textContent = "Wyślij";
    input.focus();
  }
});
