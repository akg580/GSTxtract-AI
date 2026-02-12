# 🚀 GSTxtract AI v2.0 - Quick Reference Card

## ⚡ Quick Start (5 Minutes)

```bash
cd GSTxtract-AI-Enhanced
npm install
cp .env.example .env
# Edit .env with your API keys
npm start
```

## 🔑 Get Free API Keys (Under 5 Minutes Each)

### 1. Google Gemini (RECOMMENDED)
```
🌐 https://makersuite.google.com/app/apikey
📝 Click "Create API Key"
✅ Free: 60 requests/minute
⚙️ Add to .env: REACT_APP_GEMINI_API_KEY=your_key
```

### 2. Supabase (Required for Auth)
```
🌐 https://supabase.com
📝 Create Project → Settings → API
✅ Free: Unlimited users, 500MB storage
⚙️ Copy URL and anon key to .env
```

### 3. Optional: Groq (Faster Alternative)
```
🌐 https://console.groq.com
📝 Create account → API Keys
✅ Free: Good limits
⚙️ Add to .env: REACT_APP_GROQ_API_KEY=your_key
```

---

## 📂 File Structure Cheat Sheet

```
src/
├── services/          # Backend logic
│   ├── aiService.js       → AI extraction (Gemini/OpenAI/Groq)
│   ├── authService.js     → User authentication
│   └── databaseService.js → Invoice storage
│
├── contexts/          # Global state
│   ├── AuthContext.jsx    → Login/logout state
│   └── LanguageContext.jsx→ Language switching
│
├── i18n/             # Translations
│   └── translations.js    → EN/HI/TA strings
│
└── components/       # UI pieces
    ├── auth/
    │   ├── SignIn.jsx     → Login page
    │   └── SignUp.jsx     → Register page (YOU CREATE)
    ├── EnhancedUploadArea.jsx → Upload with batch
    ├── InvoiceHistory.jsx → Past invoices (YOU CREATE)
    └── analytics/
        └── AnalyticsDashboard.jsx → Charts (YOU CREATE)
```

---

## 🎯 What's Already Done

✅ AI Integration (3 providers)
✅ Authentication setup
✅ Database service
✅ Multi-language (EN/HI/TA)
✅ Batch upload UI
✅ Enhanced header with auth
✅ Sign-in page
✅ Complete documentation

---

## 📝 What YOU Need to Create

Based on the patterns in INTEGRATION_GUIDE.md:

### 1. SignUp Component (10 min)
```jsx
// Copy SignIn.jsx
// Add fullName field
// Use useAuth().signUp(email, password, fullName)
```

### 2. InvoiceHistory Component (20 min)
```jsx
// Table of invoices from databaseService.getInvoices()
// Search bar with databaseService.searchInvoices()
// Delete button with databaseService.deleteInvoice()
```

### 3. AnalyticsDashboard Component (15 min)
```jsx
// Import Recharts
// Get stats with databaseService.getInvoiceStats()
// Display cards + line chart
```

### 4. Update Main App.jsx (15 min)
```jsx
// Replace imports
// Add AuthProvider + LanguageProvider
// Connect all pages with routing
```

**Total Time: ~1 hour to complete!**

---

## 🗄️ Supabase SQL (Copy-Paste)

```sql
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

ALTER TABLE invoices ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view their own invoices"
  ON invoices FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own invoices"
  ON invoices FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete their own invoices"
  ON invoices FOR DELETE USING (auth.uid() = user_id);

CREATE INDEX idx_invoices_user_id ON invoices(user_id);
CREATE INDEX idx_invoices_date ON invoices(date DESC);
```

---

## 🎨 Color Scheme

```css
Primary: #FF9933 (Saffron)
Secondary: #138808 (Green)
Dark: #000080 (Navy)
Success: #10B981
Warning: #F59E0B
Error: #EF4444
```

---

## 🌍 Language Codes

| Code | Language | Native Name |
|------|----------|-------------|
| en   | English  | English     |
| hi   | Hindi    | हिंदी       |
| ta   | Tamil    | தமிழ்        |

Usage:
```jsx
const { t } = useLanguage();
<h1>{t('heroTitle')}</h1>
```

---

## 🔧 Useful Commands

```bash
# Install single dependency
npm install package-name

# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install

# Build for production
npm run build

# Check for errors
npm run test

# Format code (if prettier installed)
npm run format
```

---

## 🐛 Debug Checklist

Problem | Check This
--------|------------
"Module not found" | Run `npm install`
AI not working | Check API key in .env
Login fails | Verify Supabase URL/key
Page won't load | Check browser console
Styling broken | Restart dev server
Database error | Check Supabase SQL

---

## 📱 Responsive Breakpoints

```css
sm: 640px   /* Mobile landscape */
md: 768px   /* Tablet */
lg: 1024px  /* Desktop */
xl: 1280px  /* Large desktop */
2xl: 1536px /* Extra large */
```

---

## ✨ Features at a Glance

Feature | Status | File
--------|--------|-----
AI Extraction | ✅ Done | aiService.js
Batch Upload | ✅ Done | EnhancedUploadArea.jsx
User Auth | ✅ Done | AuthContext.jsx
Multi-Lang | ✅ Done | translations.js
History | ⚠️ Create | InvoiceHistory.jsx
Analytics | ⚠️ Create | AnalyticsDashboard.jsx
Sign Up | ⚠️ Create | SignUp.jsx

---

## 🎓 Key Concepts

### 1. Context API
```jsx
// Provide
<AuthProvider>
  <App />
</AuthProvider>

// Consume
const { user, signIn } = useAuth();
```

### 2. AI Service
```jsx
import aiService from './services/aiService';

const result = await aiService.extractInvoiceData(file);
// Returns: { invoiceNumber, items, totals, confidence, risks }
```

### 3. Database
```jsx
import databaseService from './services/databaseService';

await databaseService.saveInvoice(userId, invoiceData);
const invoices = await databaseService.getInvoices(userId);
```

---

## 🚀 Deployment Quick Links

| Platform | Free Tier | Deploy Command |
|----------|-----------|----------------|
| Vercel | Yes | `vercel` |
| Netlify | Yes | Drag build folder |
| Render | Yes | Connect GitHub |

---

## 📞 Support

- 📚 Full Guide: `SETUP_GUIDE.md`
- 🔗 Integration: `INTEGRATION_GUIDE.md`
- 💡 Issues: Create GitHub issue
- 📧 Email: your-email@example.com

---

**Print this and keep it handy while coding! 🖨️**
