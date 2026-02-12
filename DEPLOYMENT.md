# Deployment Guide

## Fully Automated Setup 🚀

The GitHub Actions workflow will automatically:
1. ✅ Create the Amplify app (if it doesn't exist)
2. ✅ Build the project
3. ✅ Deploy to AWS
4. ✅ Give you the live URL

## Setup Instructions

### 1. Create AWS IAM User for GitHub Actions

1. Go to [IAM Console](https://console.aws.amazon.com/iam/)
2. Create a new user: "github-actions-amplify"
3. Create custom policy with these permissions:

```json
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Effect": "Allow",
      "Action": [
        "amplify:CreateApp",
        "amplify:CreateBranch",
        "amplify:CreateDeployment",
        "amplify:StartDeployment",
        "amplify:GetApp",
        "amplify:GetBranch",
        "amplify:ListApps",
        "amplify:UpdateApp"
      ],
      "Resource": "*"
    }
  ]
}
```

4. Attach the policy to the user
5. Create access key → Store the **Access Key ID** and **Secret Access Key**

### 2. Create GitHub Repository

```bash
# Create repo on GitHub first, then:
git remote add origin git@github.com:YOUR_USERNAME/valentine-connections.git
```

### 3. Add GitHub Secrets

Go to your GitHub repo → Settings → Secrets and variables → Actions → New repository secret

Add these two secrets:
- `AWS_ACCESS_KEY_ID`: Your IAM access key
- `AWS_SECRET_ACCESS_KEY`: Your IAM secret key

**That's it!** No need to manually create the Amplify app - GitHub Actions will do it automatically.

### 4. Push and Deploy

```bash
git add .
git commit -m "Initial commit"
git push -u origin main
```

The GitHub Action will automatically:
1. Install dependencies
2. Build the app
3. Deploy to AWS Amplify

### 6. Get Your URL

Your app will be available at: `https://main.YOUR_APP_ID.amplifyapp.com`

## Manual Deployment

If you prefer manual deployment:

```bash
npm run build
# Then upload dist/ folder in Amplify console
```

## Cost

Free tier includes:
- 1000 build minutes/month
- 15GB served/month
- 5GB storage

This app uses ~604KB, so you can handle 25,000+ visits per month for free! 💕
