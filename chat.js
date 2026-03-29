const API_KEY = "AIzaSyB0r0lr4dkau6PO6eJMJkgJOsMkMERCMIc";

async function send() {
  const input = document.getElementById("msg");
  const chat = document.getElementById("chat");

  const text = input.value.trim();
  if (!text) return;

  // User msg
  chat.innerHTML += `<div class="msg user">${text}</div>`;
  input.value = "";

  // Typing
  chat.innerHTML += `<div class="msg ai" id="typing">AI is typing...</div>`;
  chat.scrollTop = chat.scrollHeight;

  try {
    const res = await fetch(
      `https://generativelanguage.googleapis.com/v1/models/gemini-1.5-flash:generateContent?key=${API_KEY}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [{ parts: [{ text }] }]
        })
      }
    );

    const data = await res.json();

    let reply = "Error: No response";

    if (data.candidates && data.candidates.length > 0) {
      reply = data.candidates[0].content.parts[0].text;
    }

    document.getElementById("typing").innerHTML = reply;

  } catch (err) {
    document.getElementById("typing").innerHTML = "❌ API Error";
  }

  chat.scrollTop = chat.scrollHeight;
}

window.send = send;