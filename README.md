# GSTExtract - AI-Powered Invoice Processing

AI-powered invoice data extraction system for Indian businesses. Built with React, Tailwind CSS, and designed for GST compliance.

## 🚀 Features

- **Smart Extraction**: Upload invoices and extract data automatically
- **Multi-format Support**: PDF, PNG, JPG, CSV, XLS
- **GST Compliant**: Validates GSTIN format and tax calculations
- **Confidence Scoring**: Shows extraction confidence with color-coded badges
- **CSV Export**: One-click export for accounting software integration
- **Responsive Design**: Works seamlessly on desktop and mobile

## 📋 Prerequisites

- Node.js (v14 or higher)
- npm or yarn

## 🛠️ Installation

1. Clone the repository:
```bash
git clone https://github.com/yourusername/gstextract.git
cd gstextract
```

2. Install dependencies:
```bash
npm install
```

3. Start development server:
```bash
npm start
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## 📦 Build for Production

```bash
npm run build
```

This creates an optimized production build in the `build` folder.

## 🏗️ Project Structure

```
gstextract/
├── public/              # Static files
├── src/
│   ├── components/      # React components
│   │   ├── Header.jsx
│   │   ├── Hero.jsx
│   │   ├── UploadArea.jsx
│   │   ├── ProcessingLoader.jsx
│   │   ├── ResultsView.jsx
│   │   ├── InvoiceDetails.jsx
│   │   ├── LineItemsTable.jsx
│   │   ├── PaymentSummary.jsx
│   │   ├── ConfidenceBadge.jsx
│   │   └── Footer.jsx
│   ├── hooks/           # Custom React hooks
│   │   └── useFileUpload.js
│   ├── utils/           # Utility functions
│   │   ├── csvExporter.js
│   │   ├── fileValidator.js
│   │   └── formatters.js
│   ├── constants/       # Constants and sample data
│   │   └── sampleData.js
│   ├── styles/          # Global styles
│   │   └── index.css
│   ├── App.jsx          # Main app component
│   └── index.jsx        # Entry point
├── .gitignore
├── package.json
├── tailwind.config.js
└── README.md
```

## 🎨 Technology Stack

- **Frontend**: React 18
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Build Tool**: Create React App

## 📝 Usage

1. **Upload Invoice**: Drag and drop or click to upload an invoice file
2. **Processing**: Wait 2 seconds for AI extraction (simulated)
3. **Review Results**: Check extracted data and confidence scores
4. **Export**: Download as CSV for integration with accounting software

## 🔧 Configuration

### Tailwind Configuration

Customize colors and theme in `tailwind.config.js`:
```javascript
theme: {
  extend: {
    colors: {
      saffron: '#FF9933',
      'indian-green': '#138808',
    }
  }
}
```

### Sample Data

Modify sample invoice data in `src/constants/sampleData.js`

## 🚦 Future Enhancements

- [ ] Real AI integration (Google Gemini/OpenAI)
- [ ] Batch processing (multiple invoices)
- [ ] Invoice history view
- [ ] User authentication
- [ ] Cloud storage integration
- [ ] Multi-language support (Hindi, Tamil, etc.)
- [ ] Real-time GSTIN validation via API

## 👨‍💻 Author

Built by [Your Name]
- Portfolio: [your-portfolio.com]
- LinkedIn: [linkedin.com/in/yourprofile]
- GitHub: [github.com/yourusername]

