# Azure Architecture Chatbot

An AI-powered chatbot that provides expert Azure Solutions Architect guidance. Available as both CLI and web application.

## 🚀 Deploy to Azure (FREE)

Want a public-facing web chatbot? **[See deployment guide →](DEPLOY.md)**

Deploy for free on Azure Static Web Apps in 5 minutes!

## 💻 Local CLI Usage

### Quick Start

1. **Install Node.js dependencies:**
   ```bash
   npm install
   npm run build
   ```

2. **Set up Python environment:**
   ```bash
   cd src/chatbot
   python -m venv ../../.venv
   source ../../.venv/bin/activate  # On Windows: ..\.venv\Scripts\activate
   pip install anthropic
   ```

3. **Set your API key:**
   ```bash
   export ANTHROPIC_API_KEY="sk-ant-your-key-here"
   ```

4. **Run the chatbot:**
   ```bash
   python azure_architecture_bot.py
   ```

## 🌐 Web Application

The project includes a modern web interface that can be deployed to Azure:

- Beautiful chat interface
- Conversation history persistence
- Mobile-friendly design
- FREE hosting on Azure

**[Deploy to Azure →](DEPLOY.md)**

## 📁 Project Structure

```
azure-architecture-chatbot/
├── public/              # Web frontend
│   ├── index.html      # Chat interface
│   └── app.js          # Frontend logic
├── api/                # Azure Functions backend
│   ├── function_app.py # Chat API endpoints
│   └── requirements.txt
├── src/
│   ├── chatbot/        # CLI chatbot
│   │   └── azure_architecture_bot.py
│   └── mcp-server/     # MCP server for Azure docs
│       └── azure-docs-server.ts
└── DEPLOY.md           # Deployment guide
```

## ✨ Features

### CLI Chatbot
- Interactive conversation
- Persistent chat history
- Expert Azure architecture guidance
- Clear history command

### Web Application
- Modern, responsive UI
- Session-based conversations
- Real-time responses
- Global deployment with CDN

## 🛠️ Development

### MCP Server
```bash
npm run start:mcp
```

### Local Web App Testing
```bash
npm install -g @azure/static-web-apps-cli
swa start public --api-location api
```

## 📚 Documentation

- [Deployment Guide](DEPLOY.md) - Deploy to Azure for free
- [Azure Static Web Apps](https://docs.microsoft.com/azure/static-web-apps/)
- [Anthropic API](https://docs.anthropic.com/)

## 💰 Costs

- **CLI**: Free (only API usage)
- **Web**: FREE tier on Azure Static Web Apps + Azure Functions
  - 100 GB bandwidth/month
  - 1 million function requests/month

## 🤝 Contributing

Feel free to open issues or submit PRs!

## 📝 License

MIT
