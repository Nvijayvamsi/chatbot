const chatList = document.getElementById("chatList");
const chatForm = document.getElementById("chatForm");
const userInput = document.getElementById("userInput");

// More dynamic: chatbot knowledge base
const responses = {
  hi: "Hello! How can I help you?",
  hello: "Hi there! Nice to see you.",
  "how are you": "I’m just a bot, but I’m doing great 😄",
  bye: "Goodbye! Have a great day!",
  thanks: "You’re welcome! 😊",
  help: "I can respond to greetings like hi, hello, bye, and more!"
};

// Initial bot greeting
addMessage("bot", "👋 Hi, I’m your chatbot! Ask me something...");

// Handle form submit
chatForm.addEventListener("submit", function (e) {
  e.preventDefault();
  const message = userInput.value.trim();
  if (message === "") return;

  // Show user message
  addMessage("user", message);

  // Normalize input (case-insensitive)
  const lowerMessage = message.toLowerCase();

  // Dynamic response: check in responses object
  if (responses[lowerMessage]) {
    addMessage("bot", responses[lowerMessage]);
  } else {
    addMessage("bot", "🤖 Sorry, I don’t understand that. Try 'help'.");
  }

  userInput.value = "";
});

// Function to add message
function addMessage(sender, text) {
  const li = document.createElement("li");
  li.className = sender;
  li.textContent = text;
  chatList.appendChild(li);
  chatList.scrollTop = chatList.scrollHeight; // Auto scroll
}
