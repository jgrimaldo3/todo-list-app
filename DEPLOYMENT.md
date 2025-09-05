# 🚀 Azure Static Web Apps Deployment Guide

## Quick Deployment Options

### Option 1: Azure Portal (Recommended - Easiest)

1. **Open Azure Portal**
   - Go to https://portal.azure.com
   - Sign in with your Microsoft account

2. **Create Static Web App**
   - Click "Create a resource"
   - Search for "Static Web App"
   - Click "Create"

3. **Configuration**
   - **Subscription**: Visual Studio Enterprise Subscription
   - **Resource Group**: Create new "rg-todo-app" or use existing
   - **Name**: `todo-list-app-demo` (or your preferred name)
   - **Plan type**: Free
   - **Region**: East US 2
   - **Source**: Other (for manual upload)

4. **Deployment**
   - Click "Review + Create"
   - Click "Create"
   - Wait for deployment to complete

5. **Upload Files**
   - Go to your new Static Web App resource
   - Click "Browse" to see the default page
   - Use the Azure CLI or GitHub to deploy your files

### Option 2: GitHub Integration (Professional)

1. **Create GitHub Repository**
   ```bash
   # Create a new repository on github.com
   # Then connect your local repo:
   git remote add origin https://github.com/YOUR_USERNAME/todo-list-app.git
   git branch -M main
   git push -u origin main
   ```

2. **Deploy from GitHub**
   - In Azure Portal, create Static Web App
   - Choose "GitHub" as source
   - Authorize GitHub access
   - Select your repository
   - Branch: main
   - Build presets: Custom
   - App location: `/`
   - Output location: `/`

### Option 3: Azure CLI (Current Attempt)

```bash
# Create resource group
az group create --name "rg-todo-app" --location "East US"

# Create static web app
az staticwebapp create \
  --name "todo-list-app-demo" \
  --resource-group "rg-todo-app" \
  --location "East US2"

# Deploy files (after creation)
az staticwebapp deploy \
  --name "todo-list-app-demo" \
  --resource-group "rg-todo-app" \
  --source-path "."
```

## Your Project Structure (Ready for Deployment)

```
pm_learning_session/
├── index.html                 # Main entry point
├── styles.css                 # Clean minimalist styling
├── app.js                     # Controller layer
├── taskManager.js             # Business logic
├── storage.js                 # Data persistence
├── ui.js                      # DOM manipulation
├── package.json               # Project metadata
├── staticwebapp.config.json   # Azure SWA configuration
├── .gitignore                 # Git ignore rules
├── README.md                  # Documentation
├── test-full-app.html         # Integration tests
└── test-storage.html          # Unit tests
```

## Expected Result

Once deployed, you'll get:
- **Public URL**: `https://todo-list-app-demo.azurestaticapps.net`
- **Custom domains**: Can be added later
- **HTTPS**: Automatically enabled
- **Global CDN**: For fast loading worldwide
- **CI/CD**: Automatic deployments from GitHub (if using Option 2)

## Verification Steps

1. **Check deployment status** in Azure Portal
2. **Visit the public URL** 
3. **Test all features**:
   - Add tasks
   - Mark complete
   - Delete tasks
   - Refresh page (persistence test)

## Troubleshooting

- **Build fails**: Check staticwebapp.config.json
- **404 errors**: Verify file paths in config
- **No updates**: Check deployment logs in Azure Portal
- **Local testing**: Open index.html directly in browser

## Cost

- **Free tier**: 100 GB bandwidth/month, custom domains
- **Standard tier**: More bandwidth and advanced features
- **Your current setup**: Perfect for Free tier!

---

**Next Steps**: Choose your preferred deployment method above. Option 1 (Azure Portal) is fastest for a quick demo!
