# 🤖 AI ChatBot

A free AI-powered chatbot web app built with **Python + Flask** and **Groq API (LLaMA 3)**. Features a clean, responsive chat UI with multiple themes and real-time AI responses.

---

## ✨ Features

- 💬 Real-time AI responses powered by LLaMA 3
- ⌨️ Typing animation while waiting for response
- 🎨 Multiple UI themes (Dark, Ocean, Nature, Bold)
- 🔒 Secure API key handling with `.env`
- ⚡ Fast responses using Groq's free API
- 📱 Responsive design for mobile & desktop

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Backend | Python, Flask |
| Frontend | HTML, CSS, JavaScript |
| AI Model | LLaMA 3.3 70B (via Groq API) |
| Config | python-dotenv |

---

## 📁 Project Structure

```
chatBot/
├── app.py               # Flask backend
├── .env                 # API keys (never share this!)
├── .env.example         # Template for environment variables
├── .gitignore           # Ignores .env and venv
├── requirements.txt     # Python dependencies
├── templates/
│   └── index.html       # Chat UI
└── static/
    └── css/
        ├── dark.css     # Dark mode theme
        ├── ocean.css    # Ocean blue theme
        ├── nature.css   # Nature green theme
        └── bold.css     # Bold red & orange theme
```

---

## 🚀 Getting Started

### 1. Clone the repository
```bash
git clone https://github.com/your-username/chatBot.git
cd chatBot
```

### 2. Create a virtual environment
```bash
python -m venv venv
venv\Scripts\activate      # Windows
source venv/bin/activate   # Mac/Linux
```

### 3. Install dependencies
```bash
pip install -r requirements.txt
```

### 4. Set up your API key
- Get a **free** API key from [console.groq.com](https://console.groq.com)
- Create a `.env` file in the root folder:
```
GROQ_API_KEY=your_api_key_here
```

### 5. Run the app
```bash
python app.py
```

Visit `http://127.0.0.1:5000` in your browser 🎉

---

## 🎨 Switching Themes

In `templates/index.html`, change the CSS link:

```html
<!-- Dark Mode -->
<link rel="stylesheet" href="{{ url_for('static', filename='css/dark.css') }}">

<!-- Ocean Blue -->
<link rel="stylesheet" href="{{ url_for('static', filename='css/ocean.css') }}">

<!-- Nature Green -->
<link rel="stylesheet" href="{{ url_for('static', filename='css/nature.css') }}">

<!-- Bold Red & Orange -->
<link rel="stylesheet" href="{{ url_for('static', filename='css/bold.css') }}">
```

---

## 📦 Requirements

```
flask
groq
python-dotenv
```

Generate with:
```bash
pip freeze > requirements.txt
```

---

## 🔒 Security

- **Never** commit your `.env` file to GitHub
- Add `.env` to `.gitignore` before pushing
- Use `.env.example` to show others what variables are needed

---

## 🐛 Common Errors & Fixes

| Error | Fix |
|-------|-----|
| `404 on /` | Add `@` before `app.route('/')` |
| `ERR_CONNECTION_REFUSED` | Make sure Flask is running in terminal |
| `GroqError: api_key not set` | Check `.env` file and `load_dotenv()` |
| `model_decommissioned` | Use `llama-3.3-70b-versatile` instead |

---

## 🤝 Contributing

Pull requests are welcome! For major changes, please open an issue first.

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

## 👨‍💻 Author

Made with ❤️ by **Your Name**  
🔗 [LinkedIn](https://linkedin.com/in/your-profile) • [GitHub](https://github.com/your-username)
```

---

⭐ If you found this helpful, give it a star on GitHub!
