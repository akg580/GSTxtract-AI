# GSTxtract AI - Complete Setup Guide

## 🚀 Enhanced Features (v2.0)

### ✅ Newly Added Features:
1. **Real AI Integration** - Support for Google Gemini, OpenAI GPT-4o-mini, and Groq Llama Vision
2. **Batch Processing** - Process multiple invoices simultaneously
3. **Invoice History** - Complete database with search and filtering
4. **Analytics Dashboard** - Visual insights with charts and statistics
5. **User Authentication** - Secure sign-up/sign-in with Supabase
6. **Multi-language Support** - English, Hindi (हिंदी), Tamil (தமிழ்)
7. **Enhanced UI/UX** - Modern, responsive design with dark mode

## 📋 Prerequisites

- Node.js v14 or higher
- npm or yarn
- Google Gemini API key (free) OR OpenAI API key OR Groq API key
- Supabase account (free tier available)

## 🛠️ Installation Steps

### 1. Clone and Install Dependencies

```bash
cd GSTxtract-AI-main
npm install
```

### 2. Set Up Supabase (Free Authentication & Database)

1. Go to [https://supabase.com](https://supabase.com) and create a free account
2. Create a new project
3. Go to Project Settings > API
4. Copy your `URL` and `anon/public` key

### 3. Create Database Tables

In your Supabase project, go to SQL Editor and run:

```sql
-- Create invoices table
CREATE TABLE invoices (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  invoice_number TEXT,
  date DATE,
  vendor_name TEXT,
  vendor_gstin TEXT,
  customer_name TEXT,
  customer_gstin TEXT,
  subtotal DECIMAL(12,2),
  total_gst DECIMAL(12,2),
  total_amount DECIMAL(12,2),
  items_count INTEGER,
  confidence_score DECIMAL(5,2),
  ai_service TEXT,
  full_data JSONB,
  risks JSONB,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable Row Level Security
ALTER TABLE invoices ENABLE ROW LEVEL SECURITY;

-- Create policy for users to see only their invoices
CREATE POLICY "Users can view their own invoices"
  ON invoices FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own invoices"
  ON invoices FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete their own invoices"
  ON invoices FOR DELETE
  USING (auth.uid() = user_id);

-- Create index for faster queries
CREATE INDEX idx_invoices_user_id ON invoices(user_id);
CREATE INDEX idx_invoices_date ON invoices(date DESC);
```

### 4. Get AI API Keys (Choose ONE)

#### Option A: Google Gemini (Recommended - Best Free Tier)
1. Go to [https://makersuite.google.com/app/apikey](https://makersuite.google.com/app/apikey)
2. Create API key
3. Free tier: 60 requests per minute

#### Option B: OpenAI
1. Go to [https://platform.openai.com/api-keys](https://platform.openai.com/api-keys)
2. Create API key
3. Note: Requires payment method but GPT-4o-mini is very cheap

#### Option C: Groq (Fast & Free)
1. Go to [https://console.groq.com](https://console.groq.com)
2. Create account and get API key
3. Free tier with good limits

### 5. Configure Environment Variables

Create `.env` file in the project root:

```bash
# Choose your AI service: gemini, openai, or groq
REACT_APP_AI_SERVICE=gemini

# Add your chosen AI API key
REACT_APP_GEMINI_API_KEY=your_gemini_key_here
# REACT_APP_OPENAI_API_KEY=your_openai_key_here
# REACT_APP_GROQ_API_KEY=your_groq_key_here

# Supabase Configuration
REACT_APP_SUPABASE_URL=your_supabase_url_here
REACT_APP_SUPABASE_ANON_KEY=your_supabase_anon_key_here
```

### 6. Start Development Server

```bash
npm start
```

Open [http://localhost:3000](http://localhost:3000)

## 🎯 How to Use

### First Time Setup:
1. **Sign Up** - Create an account (top right button)
2. **Sign In** - Log in with your credentials
3. **Upload Invoice** - Navigate to Upload page
4. **Process** - Upload PDF/image of GST invoice
5. **Review** - Check extracted data and confidence scores
6. **Save** - Save to history for future reference

### Batch Processing:
1. Go to Upload page
2. Select "Upload Multiple Invoices"
3. Choose multiple files (up to 10 at once)
4. Wait for AI to process each invoice
5. Review all results together

### View History:
1. Click "History" in navigation
2. Search invoices by number, vendor, or customer
3. Click on any invoice to view full details
4. Delete invoices you no longer need

### Analytics:
1. Click "Analytics" in navigation
2. View total invoices processed
3. See total value and average confidence
4. Analyze monthly trends

### Change Language:
1. Click the globe icon (🌐) in header
2. Select: English, हिंदी, or தமிழ்
3. Entire app updates immediately

## 🌍 Supported Languages

- **English** - Full support
- **Hindi (हिंदी)** - Full UI translation
- **Tamil (தமிழ்)** - Full UI translation

## 🔐 Security Best Practices

1. **Never commit .env file** - Added to .gitignore
2. **Use environment variables** - Keep API keys secret
3. **Enable RLS on Supabase** - Row Level Security protects data
4. **Use HTTPS in production** - Protect data in transit

## 🏗️ Project Structure

```
GSTxtract-AI-main/
├── src/
│   ├── components/
│   │   ├── auth/           # Authentication components
│   │   ├── analytics/      # Analytics dashboard
│   │   ├── Header.jsx      # Enhanced navigation
│   │   ├── UploadArea.jsx  # Batch upload support
│   │   └── ...
│   ├── contexts/
│   │   ├── AuthContext.jsx     # Auth state management
│   │   └── LanguageContext.jsx # Language state
│   ├── services/
│   │   ├── aiService.js        # AI integration layer
│   │   ├── authService.js      # Supabase auth
│   │   └── databaseService.js  # Database operations
│   ├── i18n/
│   │   └── translations.js     # Multi-language text
│   └── App.jsx             # Main app with routing
├── .env                    # Environment variables (create this)
├── .env.example           # Example env file
└── package.json           # Updated dependencies
```

## 📊 AI Service Comparison

| Service | Free Tier | Speed | Accuracy | Best For |
|---------|-----------|-------|----------|----------|
| **Gemini** | 60 req/min | Fast | Excellent | Most users (recommended) |
| **OpenAI** | Paid only | Medium | Excellent | Production apps |
| **Groq** | Good limits | Very Fast | Good | High-volume processing |

## 🐛 Troubleshooting

### "Network Error" when uploading
- Check your API key is correct in `.env`
- Verify API service is set correctly (gemini/openai/groq)
- Ensure you have free quota remaining

### "Authentication Error"
- Check Supabase URL and anon key
- Verify email is confirmed (check inbox)
- Try signing out and back in

### Low Confidence Scores
- Ensure invoice image is clear and high resolution
- PDF works better than scanned images
- Try using Gemini for best accuracy

### Language Not Changing
- Clear browser cache
- Check browser console for errors
- Refresh the page

## 🚀 Deployment

### Deploy to Vercel (Recommended):

```bash
npm install -g vercel
vercel
```

Add environment variables in Vercel dashboard.

### Deploy to Netlify:

```bash
npm run build
# Upload 'build' folder to Netlify
```

Add environment variables in Netlify settings.

## 📈 Future Roadmap

- [ ] Excel/CSV bulk import
- [ ] Email invoice forwarding
- [ ] WhatsApp integration
- [ ] Mobile apps (React Native)
- [ ] Advanced fraud detection
- [ ] Integration with Tally/QuickBooks
- [ ] OCR for handwritten invoices

## 🤝 Contributing

Contributions welcome! Please:
1. Fork the repository
2. Create feature branch
3. Make your changes
4. Submit pull request

## 📄 License

MIT License - feel free to use for personal or commercial projects

## 💬 Support

For issues or questions:
- Create GitHub issue
- Email: support@gstxtract.com
- Discord: [Join our community]

## 🎉 Credits

Built with:
- React + Tailwind CSS
- Google Gemini / OpenAI / Groq
- Supabase
- Lucide Icons
- Recharts

---

**Happy Invoice Processing! 🚀**
