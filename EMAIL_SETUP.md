# Email Setup Instructions

## Setting up Resend for Contact Form

Your contact form is now configured to send emails using Resend. Follow these steps to complete the setup:

### Step 1: Get Your Resend API Key

1. Go to [https://resend.com](https://resend.com)
2. Sign up for a free account (or log in if you already have one)
3. Navigate to **API Keys** in your dashboard
4. Click **Create API Key**
5. Give it a name (e.g., "Portfolio Contact Form")
6. Copy the API key (it starts with `re_`)

### Step 2: Add API Key to Environment Variables

1. Create a file named `.env.local` in the root of your project (same level as `package.json`)
2. Add the following line:
   ```
   RESEND_API_KEY=re_your_actual_api_key_here
   ```
3. Replace `re_your_actual_api_key_here` with your actual API key from Step 1

### Step 3: Verify Your Domain (Optional but Recommended)

For production, you should verify your domain with Resend:
1. Go to **Domains** in your Resend dashboard
2. Add your domain
3. Follow the DNS verification steps
4. Update the `from` field in `app/api/contact/route.ts` to use your verified domain

Currently, the email is sent from `onboarding@resend.dev` which works for testing but may go to spam. Using your verified domain will improve deliverability.

### Step 4: Test the Contact Form

1. Start your development server: `npm run dev`
2. Navigate to the Contact section
3. Fill out and submit the form
4. Check your email inbox at `giorgimachaidze51@gmail.com`

### Troubleshooting

- **Emails not arriving?** Check your spam folder
- **API errors?** Verify your API key is correct in `.env.local`
- **Still having issues?** Check the browser console and server logs for error messages

### Important Notes

- The `.env.local` file should NEVER be committed to git (it's already in .gitignore)
- Resend free tier includes 3,000 emails/month and 100 emails/day
- All form submissions will be sent to: giorgimachaidze51@gmail.com
- You can reply directly to the emails - they include the sender's email in the reply-to field

