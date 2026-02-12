// AI Service Integration for Invoice Extraction
import { GoogleGenerativeAI } from '@google/generative-ai';

class AIService {
  constructor() {
    this.service = process.env.REACT_APP_AI_SERVICE || 'gemini';
    this.initializeService();
  }

  initializeService() {
    switch (this.service) {
      case 'gemini':
        this.client = new GoogleGenerativeAI(process.env.REACT_APP_GEMINI_API_KEY);
        this.model = this.client.getGenerativeModel({ model: 'gemini-1.5-flash' });
        break;
      case 'openai':
        // OpenAI initialization will be done per request
        this.apiKey = process.env.REACT_APP_OPENAI_API_KEY;
        break;
      case 'groq':
        // Groq initialization
        this.apiKey = process.env.REACT_APP_GROQ_API_KEY;
        break;
      default:
        this.service = 'gemini';
        this.client = new GoogleGenerativeAI(process.env.REACT_APP_GEMINI_API_KEY);
        this.model = this.client.getGenerativeModel({ model: 'gemini-1.5-flash' });
    }
  }

  async extractInvoiceData(file) {
    try {
      const base64Data = await this.fileToBase64(file);
      
      switch (this.service) {
        case 'gemini':
          return await this.extractWithGemini(base64Data, file.type);
        case 'openai':
          return await this.extractWithOpenAI(base64Data, file.type);
        case 'groq':
          return await this.extractWithGroq(base64Data, file.type);
        default:
          throw new Error('Invalid AI service');
      }
    } catch (error) {
      console.error('AI extraction error:', error);
      throw error;
    }
  }

  async extractWithGemini(base64Data, mimeType) {
    const prompt = this.getExtractionPrompt();
    
    const imagePart = {
      inlineData: {
        data: base64Data.split(',')[1],
        mimeType: mimeType
      }
    };

    const result = await this.model.generateContent([prompt, imagePart]);
    const response = await result.response;
    const text = response.text();
    
    return this.parseAIResponse(text);
  }

  async extractWithOpenAI(base64Data, mimeType) {
    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${this.apiKey}`
      },
      body: JSON.stringify({
        model: 'gpt-4o-mini',
        messages: [
          {
            role: 'user',
            content: [
              { type: 'text', text: this.getExtractionPrompt() },
              {
                type: 'image_url',
                image_url: { url: base64Data }
              }
            ]
          }
        ],
        max_tokens: 2000
      })
    });

    const data = await response.json();
    return this.parseAIResponse(data.choices[0].message.content);
  }

  async extractWithGroq(base64Data, mimeType) {
    // Groq's Llama Vision model
    const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${this.apiKey}`
      },
      body: JSON.stringify({
        model: 'llama-3.2-90b-vision-preview',
        messages: [
          {
            role: 'user',
            content: [
              { type: 'text', text: this.getExtractionPrompt() },
              {
                type: 'image_url',
                image_url: { url: base64Data }
              }
            ]
          }
        ],
        temperature: 0.1,
        max_tokens: 2000
      })
    });

    const data = await response.json();
    return this.parseAIResponse(data.choices[0].message.content);
  }

  getExtractionPrompt() {
    return `Extract all information from this Indian GST invoice image and return it in the following JSON format. Be precise and accurate:

{
  "invoiceNumber": "invoice number",
  "date": "YYYY-MM-DD",
  "vendor": {
    "name": "vendor company name",
    "gstin": "GST identification number",
    "address": "complete address"
  },
  "customer": {
    "name": "customer/buyer name",
    "gstin": "customer GSTIN",
    "address": "customer address"
  },
  "items": [
    {
      "description": "item description",
      "hsn": "HSN/SAC code",
      "qty": quantity as number,
      "rate": rate per unit as number,
      "amount": total amount as number,
      "gst": GST percentage as number
    }
  ],
  "totals": {
    "subtotal": subtotal amount,
    "cgst": CGST amount,
    "sgst": SGST amount,
    "igst": IGST amount,
    "total": final total amount
  },
  "confidence": your confidence score 0-100,
  "extractedFields": {
    "invoiceNumber": confidence 0-100,
    "date": confidence 0-100,
    "vendor": confidence 0-100,
    "customer": confidence 0-100,
    "items": confidence 0-100,
    "totals": confidence 0-100
  }
}

Return ONLY the JSON, no other text. If you cannot read certain fields, use null and reduce confidence accordingly.`;
  }

  parseAIResponse(text) {
    try {
      // Remove markdown code blocks if present
      let jsonText = text.trim();
      if (jsonText.startsWith('```json')) {
        jsonText = jsonText.replace(/```json\n?/g, '').replace(/```\n?/g, '');
      } else if (jsonText.startsWith('```')) {
        jsonText = jsonText.replace(/```\n?/g, '');
      }
      
      const data = JSON.parse(jsonText);
      
      // Add analysis and validation
      return {
        ...data,
        processedAt: new Date().toISOString(),
        aiService: this.service,
        risks: this.analyzeInvoice(data)
      };
    } catch (error) {
      console.error('Failed to parse AI response:', error);
      throw new Error('Failed to parse invoice data from AI response');
    }
  }

  analyzeInvoice(data) {
    const risks = [];
    
    // GSTIN validation
    if (data.vendor?.gstin) {
      if (!this.validateGSTIN(data.vendor.gstin)) {
        risks.push({
          level: 'high',
          type: 'Invalid GSTIN',
          description: `Vendor GSTIN ${data.vendor.gstin} appears invalid`,
          icon: 'alert-circle',
          color: 'red'
        });
      }
    }

    // Tax calculation validation
    if (data.items && data.totals) {
      const calculatedSubtotal = data.items.reduce((sum, item) => sum + (item.amount || 0), 0);
      if (Math.abs(calculatedSubtotal - data.totals.subtotal) > 1) {
        risks.push({
          level: 'medium',
          type: 'Subtotal Mismatch',
          description: `Calculated subtotal ₹${calculatedSubtotal.toFixed(2)} differs from stated ₹${data.totals.subtotal.toFixed(2)}`,
          icon: 'alert-triangle',
          color: 'orange'
        });
      }

      // GST calculation check
      const expectedGST = data.items.reduce((sum, item) => {
        return sum + (item.amount * item.gst / 100);
      }, 0);
      const totalGST = (data.totals.cgst || 0) + (data.totals.sgst || 0) + (data.totals.igst || 0);
      
      if (Math.abs(expectedGST - totalGST) > 1) {
        risks.push({
          level: 'medium',
          type: 'GST Calculation Issue',
          description: `GST amounts may not match item-wise calculations`,
          icon: 'alert-triangle',
          color: 'orange'
        });
      }
    }

    // Low confidence warning
    if (data.confidence < 85) {
      risks.push({
        level: 'review',
        type: 'Low Confidence',
        description: `Extraction confidence is ${data.confidence.toFixed(1)}%. Please verify all fields.`,
        icon: 'info',
        color: 'blue'
      });
    }

    return risks;
  }

  validateGSTIN(gstin) {
    // GSTIN format: 2 digits (state) + 10 chars (PAN) + 1 digit (entity) + 1 char (Z) + 1 check digit
    const gstinRegex = /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$/;
    return gstinRegex.test(gstin);
  }

  async fileToBase64(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result);
      reader.onerror = error => reject(error);
    });
  }

  async processBatch(files) {
    const results = [];
    for (const file of files) {
      try {
        const result = await this.extractInvoiceData(file);
        results.push({
          file: file.name,
          success: true,
          data: result
        });
      } catch (error) {
        results.push({
          file: file.name,
          success: false,
          error: error.message
        });
      }
    }
    return results;
  }
}

export default new AIService();
