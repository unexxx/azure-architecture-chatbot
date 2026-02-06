# 🚀 Deploy to Azure (FREE)

This guide shows you how to deploy your chatbot to Azure Static Web Apps for **FREE**.

## 📋 Prerequisites

1. Azure account ([Free tier available](https://azure.microsoft.com/free/))
2. GitHub account
3. Anthropic API key

## 🎯 Quick Deploy (5 minutes)

### Step 1: Push to GitHub

```bash
# Initialize git if not already done
git init
git add .
git commit -m "Initial commit"

# Create a new repository on GitHub, then:
git remote add origin https://github.com/YOUR_USERNAME/azure-architecture-chatbot.git
git branch -M main
git push -u origin main
```

### Step 2: Create Azure Static Web App

1. Go to [Azure Portal](https://portal.azure.com)
2. Click **"Create a resource"** → Search for **"Static Web App"**
3. Click **"Create"**
4. Fill in the details:
   - **Subscription**: Your subscription
   - **Resource Group**: Create new or use existing
   - **Name**: `azure-architecture-chatbot` (or any name)
   - **Plan Type**: **Free** ✅
   - **Region**: Choose closest to you
   - **Deployment Details**:
     - Source: **GitHub**
     - Sign in to GitHub
     - Organization: Your GitHub username
     - Repository: `azure-architecture-chatbot`
     - Branch: `main`
   - **Build Details**:
     - Build Presets: **Custom**
     - App location: `/public`
     - Api location: `/api`
     - Output location: *(leave empty)*

5. Click **"Review + create"** → **"Create"**

### Step 3: Configure API Key

1. After deployment, go to your Static Web App in Azure Portal
2. Click **"Configuration"** in the left menu
3. Click **"+ Add"** under Application settings
4. Add:
   - **Name**: `ANTHROPIC_API_KEY`
   - **Value**: Your Anthropic API key (sk-ant-...)
5. Click **"OK"** → **"Save"**

### Step 4: Get Your Public URL

1. Go to **"Overview"** page
2. Copy the **URL** (e.g., `https://nice-ocean-123abc.azurestaticapps.net`)
3. **That's it!** Your chatbot is live! 🎉

## 🔄 Updates

Every time you push to GitHub, your site automatically redeploys!

```bash
git add .
git commit -m "Update chatbot"
git push
```

## 💰 Cost Breakdown (FREE Tier)

- **Static Web Apps**: FREE tier
  - 100 GB bandwidth/month
  - Custom domains + SSL
  - Global CDN
  
- **Azure Functions**: FREE tier
  - 1 million requests/month
  - 400,000 GB-seconds compute/month

- **Total**: $0/month for typical usage ✅

## 🛠️ Local Development

### Test Locally

```bash
# Install Azure Static Web Apps CLI
npm install -g @azure/static-web-apps-cli

# Install Python dependencies
cd api
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
pip install -r requirements.txt
cd ..

# Set your API key
export ANTHROPIC_API_KEY="your-key-here"

# Start development server
swa start public --api-location api
```

Open http://localhost:4280

## 📁 Project Structure

```
azure-architecture-chatbot/
├── public/              # Frontend (served by Static Web Apps)
│   ├── index.html      # Web interface
│   └── app.js          # Frontend logic
├── api/                # Backend (Azure Functions)
│   ├── function_app.py # Chat API endpoints
│   ├── requirements.txt
│   └── host.json
├── src/
│   ├── chatbot/        # Original CLI chatbot
│   └── mcp-server/     # MCP server
└── .github/
    └── workflows/      # Auto-deployment
```

## 🔐 Security Notes

- Never commit `local.settings.json` with your API key
- Always use Azure Configuration for secrets
- The `.gitignore` is already configured

## 🐛 Troubleshooting

**Deployment failed?**
- Check GitHub Actions tab in your repository
- Verify API key is set in Azure Configuration

**Chat not working?**
- Open browser console (F12) to see errors
- Check if ANTHROPIC_API_KEY is set correctly
- Verify you have credits in your Anthropic account

**Need help?**
- Check Azure Static Web Apps [docs](https://docs.microsoft.com/azure/static-web-apps/)
- Check Azure Functions [Python guide](https://docs.microsoft.com/azure/azure-functions/functions-reference-python)

## ✨ Features

- ✅ Web-based chat interface
- ✅ Conversation history (per session)
- ✅ Mobile-friendly design
- ✅ Clear history button
- ✅ FREE hosting
- ✅ Auto-deploy on push
- ✅ Global CDN
- ✅ Custom domains supported

---

**Ready to deploy? Follow Step 1 above!** 🚀
