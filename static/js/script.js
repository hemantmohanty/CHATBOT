
const messagesDiv = document.getElementById('chatMessages');
const inputEl = document.getElementById('userInput');
const typingEl = document.getElementById('typingIndicator');

function getTime() {
    return new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

function addMessage(text, sender) {
    const wrapper = document.createElement('div');
    wrapper.classList.add('message', sender);

    const icon = sender === 'bot' ? `<div class="bot-icon">🤖</div>` : '';

    wrapper.innerHTML = `
      ${icon}
      <div>
        <div class="message-bubble">${text}</div>
        <div class="message-time">${getTime()}</div>
      </div>
    `;

    messagesDiv.appendChild(wrapper);
    messagesDiv.scrollTop = messagesDiv.scrollHeight;
}

async function sendMessage() {
    const text = inputEl.value.trim();
    if (!text) return;

    addMessage(text, 'user');
    inputEl.value = '';

    typingEl.classList.add('visible');
    messagesDiv.scrollTop = messagesDiv.scrollHeight;

    try {
        const res = await fetch('/chat', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ message: text })
        });

        const data = await res.json();
        typingEl.classList.remove('visible');
        addMessage(data.reply, 'bot');

    } catch (err) {
        typingEl.classList.remove('visible');
        addMessage('⚠️ Something went wrong. Please try again.', 'bot');
    }
}

inputEl.addEventListener('keydown', e => {
    if (e.key === 'Enter') sendMessage();
});