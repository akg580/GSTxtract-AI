<<<<<<< HEAD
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
=======
// src/services/aiService.js
import { GoogleGenerativeAI } from '@google/generative-ai';

export const GST_COMPLIANCE_RULES = {
  mandatoryFields: [
    { field: 'invoiceNumber',       label: 'Invoice Number',      rule: 'Rule 46(b)', description: 'Consecutive serial number, unique per FY' },
    { field: 'date',                label: 'Invoice Date',        rule: 'Rule 46(c)', description: 'Date of issue of invoice' },
    { field: 'vendor.name',         label: 'Supplier Name',       rule: 'Rule 46(a)', description: 'Name, address and GSTIN of supplier' },
    { field: 'vendor.gstin',        label: 'Supplier GSTIN',      rule: 'Rule 46(a)', description: '15-digit GSTIN of registered supplier' },
    { field: 'vendor.address',      label: 'Supplier Address',    rule: 'Rule 46(a)', description: 'Complete address of supplier' },
    { field: 'customer.name',       label: 'Recipient Name',      rule: 'Rule 46(d)', description: 'Name and address of recipient' },
    { field: 'placeOfSupply',       label: 'Place of Supply',     rule: 'Rule 46(g)', description: 'State name and code for CGST/SGST vs IGST' },
    { field: 'totals.total',        label: 'Total Invoice Value', rule: 'Rule 46(m)', description: 'Total value of supply in Indian rupees' },
    { field: 'totals.totalInWords', label: 'Amount in Words',     rule: 'Rule 46(n)', description: 'Total amount in words' },
  ],
  gstinFormat:         /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$/,
  invoiceNumberFormat: /^[a-zA-Z0-9\/\-]+$/,
  hsnCodeFormat:       /^[0-9]{4,8}$/,
  validGSTRates:       [0, 0.1, 0.25, 1, 1.5, 3, 5, 6, 7.5, 12, 18, 28],
  stateCodes: {
    '01':'Jammu & Kashmir', '02':'Himachal Pradesh', '03':'Punjab',         '04':'Chandigarh',
    '05':'Uttarakhand',     '06':'Haryana',           '07':'Delhi',          '08':'Rajasthan',
    '09':'Uttar Pradesh',   '10':'Bihar',             '11':'Sikkim',         '12':'Arunachal Pradesh',
    '13':'Nagaland',        '14':'Manipur',           '15':'Mizoram',        '16':'Tripura',
    '17':'Meghalaya',       '18':'Assam',             '19':'West Bengal',    '20':'Jharkhand',
    '21':'Odisha',          '22':'Chhattisgarh',      '23':'Madhya Pradesh', '24':'Gujarat',
    '25':'Daman & Diu',     '26':'Dadra & NH',        '27':'Maharashtra',    '28':'Andhra Pradesh (Old)',
    '29':'Karnataka',       '30':'Goa',               '31':'Lakshadweep',    '32':'Kerala',
    '33':'Tamil Nadu',      '34':'Puducherry',        '35':'Andaman & Nicobar','36':'Telangana',
    '37':'Andhra Pradesh',  '38':'Ladakh',            '97':'Other Territory','99':'Centre Jurisdiction',
  },
};

const EXTRACTION_PROMPT = `You are an expert Indian GST invoice parser. Extract ALL data from the invoice in this image.

CRITICAL: Return ONLY a valid JSON object. No markdown, no backticks, no explanation.

Every invoice is DIFFERENT. Extract exactly what is printed in THIS specific invoice.

JSON structure:
{
  "invoiceNumber": "exact number as printed",
  "invoiceType": "TAX_INVOICE",
  "date": "YYYY-MM-DD",
  "dueDate": "YYYY-MM-DD or null",
  "vendor": { "name": "...", "gstin": "15-char or null", "pan": "or null", "address": "...", "stateCode": "2-digit or null", "stateName": "or null", "phone": "or null", "email": "or null" },
  "customer": { "name": "...", "gstin": "or null", "pan": "or null", "address": "...", "stateCode": "or null", "stateName": "or null", "phone": "or null", "email": "or null" },
  "placeOfSupply": "state and code",
  "supplyType": "INTRA_STATE or INTER_STATE",
  "isRCM": false,
  "referenceNumber": "or null",
  "items": [{ "srNo": 1, "description": "...", "hsn": "...", "unit": "NOS", "qty": 0.0, "rate": 0.0, "discount": 0.0, "taxableAmount": 0.0, "gstRate": 0.0, "cgstRate": 0.0, "cgstAmount": 0.0, "sgstRate": 0.0, "sgstAmount": 0.0, "igstRate": 0.0, "igstAmount": 0.0, "cessRate": 0.0, "cessAmount": 0.0, "totalAmount": 0.0 }],
  "totals": { "subtotal": 0.0, "totalDiscount": 0.0, "taxableValue": 0.0, "cgst": 0.0, "sgst": 0.0, "igst": 0.0, "cess": 0.0, "roundOff": 0.0, "total": 0.0, "totalInWords": "or null" },
  "bankDetails": { "bankName": "or null", "accountNumber": "or null", "ifsc": "or null", "accountName": "or null" },
  "signaturePresent": false,
  "sealPresent": false,
  "termsAndConditions": "or null",
  "notes": "or null",
  "confidence": 90,
  "fieldConfidence": { "invoiceNumber": 90, "date": 90, "vendor": 90, "customer": 85, "items": 85, "totals": 90, "hsn": 80, "gstin": 85 },
  "extractionWarnings": []
}

Rules:
- Extract ONLY data visible in this image — never invent values
- Intra-state: cgstRate=sgstRate=gstRate/2, igstRate=0
- Inter-state: igstRate=gstRate, cgstRate=sgstRate=0
- All numeric fields must be numbers, not strings
- Missing fields → null`;

class AIService {
  constructor() {
    this.service = (process.env.REACT_APP_AI_SERVICE || 'groq').toLowerCase().trim();
    this._init();
  }

  _init() {
    try {
      if (this.service === 'gemini' && process.env.REACT_APP_GEMINI_API_KEY) {
        const client = new GoogleGenerativeAI(process.env.REACT_APP_GEMINI_API_KEY.trim());
        this.geminiModel = client.getGenerativeModel({ model: 'gemini-1.5-flash' });
      }
      if (this.service === 'openai') this.openaiKey = process.env.REACT_APP_OPENAI_API_KEY?.trim();
      if (this.service === 'groq')   this.groqKey   = process.env.REACT_APP_GROQ_API_KEY?.trim();
    } catch (e) {
      console.warn('[AIService] init warning:', e.message);
>>>>>>> 0ee8af4 (changes done)
    }
  }

  async extractInvoiceData(file) {
<<<<<<< HEAD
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

=======
    if (file === 'sample') return this._getSampleData();

    const isPDF = file.type === 'application/pdf';

    // Groq vision does NOT support PDF
    if (this.service === 'groq' && isPDF) {
      throw new Error(
        'Groq does not support PDF files. Please upload a JPG or PNG image, ' +
        'or switch to Gemini by setting REACT_APP_AI_SERVICE=gemini in your .env file.'
      );
    }

    const base64 = await this._toBase64(file);
    try {
      const rawData = await this._extractWithRetry(base64, file.type, isPDF);
      return this._enrichWithCompliance(rawData, file.name);
    } catch (err) {
      throw new Error(
        `AI extraction failed: ${err.message}. ` +
        `Ensure your ${this.service.toUpperCase()} API key is set in .env`
      );
    }
  }

>>>>>>> 0ee8af4 (changes done)
  async processBatch(files) {
    const results = [];
    for (const file of files) {
      try {
<<<<<<< HEAD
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
=======
        const data = await this.extractInvoiceData(file);
        results.push({ file: file.name, success: true, data });
      } catch (err) {
        results.push({ file: file.name, success: false, error: err.message });
>>>>>>> 0ee8af4 (changes done)
      }
    }
    return results;
  }
<<<<<<< HEAD
}

export default new AIService();
=======

  async _extractWithRetry(base64, mimeType, isPDF, maxAttempts = 2) {
    let lastErr;
    for (let attempt = 0; attempt < maxAttempts; attempt++) {
      try {
        switch (this.service) {
          case 'gemini': return await this._gemini(base64, mimeType, isPDF);
          case 'openai': return await this._openai(base64, mimeType);
          case 'groq':   return await this._groq(base64, mimeType);
          default: throw new Error(`Unknown REACT_APP_AI_SERVICE="${this.service}". Use: gemini, openai, or groq.`);
        }
      } catch (err) {
        lastErr = err;
        if (attempt < maxAttempts - 1) {
          console.warn(`[AIService] attempt ${attempt + 1} failed, retrying…`, err.message);
          await new Promise(r => setTimeout(r, 1200));
        }
      }
    }
    throw lastErr;
  }

  async _gemini(base64, mimeType, isPDF) {
    if (!this.geminiModel) throw new Error('Gemini API key not configured (REACT_APP_GEMINI_API_KEY)');
    const result = await this.geminiModel.generateContent([
      { text: EXTRACTION_PROMPT },
      { inlineData: { data: base64.split(',')[1], mimeType: isPDF ? 'application/pdf' : (mimeType || 'image/jpeg') } },
    ]);
    return this._parse(result.response.text());
  }

  async _openai(base64, mimeType) {
    if (!this.openaiKey) throw new Error('OpenAI API key not configured (REACT_APP_OPENAI_API_KEY)');
    const res = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${this.openaiKey}` },
      body: JSON.stringify({
        model: 'gpt-4o-mini',
        messages: [{ role: 'user', content: [
          { type: 'text', text: EXTRACTION_PROMPT },
          { type: 'image_url', image_url: { url: base64 } },
        ]}],
        temperature: 0,
        max_tokens: 4000,
      }),
    });
    const data = await res.json();
    if (data.error) throw new Error(data.error.message);
    return this._parse(data.choices[0].message.content);
  }

  // ⚠️  THE MAIN FIX: llama-3.2-90b-vision-preview was DEPRECATED
  async _groq(base64, mimeType) {
    if (!this.groqKey) throw new Error('Groq API key not configured (REACT_APP_GROQ_API_KEY)');

    const imageUrl = base64.startsWith('data:') ? base64 : `data:${mimeType || 'image/jpeg'};base64,${base64}`;

    const res = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${this.groqKey}` },
      body: JSON.stringify({
        model: 'meta-llama/llama-4-scout-17b-16e-instruct', // ← FIXED (was deprecated model)
        messages: [{ role: 'user', content: [
          { type: 'text', text: EXTRACTION_PROMPT },
          { type: 'image_url', image_url: { url: imageUrl } },
        ]}],
        temperature: 0,       // ← FIXED: was missing, caused non-deterministic output
        max_tokens: 4000,
      }),
    });

    if (!res.ok) {
      const errBody = await res.json().catch(() => ({}));
      throw new Error(errBody?.error?.message || `Groq HTTP ${res.status}`);
    }

    const data = await res.json();
    if (data.error) throw new Error(data.error.message);
    return this._parse(data.choices[0].message.content);
  }

  // ← FIXED: now handles markdown fences, trailing commas, validates result
  _parse(text) {
    if (!text || typeof text !== 'string') throw new Error('Empty response from AI');

    let clean = text
      .replace(/^```json\s*/im, '')
      .replace(/^```\s*/im, '')
      .replace(/\s*```$/im, '')
      .trim();

    const match = clean.match(/\{[\s\S]*\}/);
    if (!match) throw new Error('AI response contained no JSON — check your API key and try again');

    let parsed;
    try {
      parsed = JSON.parse(match[0]);
    } catch {
      const fixed = match[0].replace(/,(\s*[}\]])/g, '$1');
      parsed = JSON.parse(fixed);
    }

    if (!parsed.invoiceNumber && !parsed.vendor && !parsed.items) {
      throw new Error('AI did not return invoice data. Ensure the file is a legible GST invoice.');
    }

    return parsed;
  }

  _toBase64(file) {
    return new Promise((res, rej) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload  = () => res(reader.result);
      reader.onerror = () => rej(new Error('Failed to read file'));
    });
  }

  _enrichWithCompliance(data, filename = '') {
    const complianceReport        = this._runComplianceCheck(data);
    const calculationVerification = this._verifyCalculations(data);
    return {
      ...data, filename,
      processedAt: new Date().toISOString(),
      aiService:   this.service,
      complianceReport,
      calculationVerification,
      overallRisk: this._overallRisk(complianceReport, calculationVerification),
    };
  }

  _runComplianceCheck(data) {
    const issues = [], passed = [];

    for (const rule of GST_COMPLIANCE_RULES.mandatoryFields) {
      const val = this._get(data, rule.field);
      const missing = val === null || val === undefined || val === '' || val === 'null';
      if (missing) {
        issues.push({ severity: 'HIGH', category: 'Missing Field', field: rule.field, label: rule.label, rule: rule.rule, message: `${rule.label} is missing. Required under ${rule.rule}.`, description: rule.description, fix: `Add ${rule.label} to the invoice.` });
      } else {
        passed.push({ field: rule.field, label: rule.label, rule: rule.rule });
      }
    }

    if (data.vendor?.gstin) {
      const r = this.validateGSTIN(data.vendor.gstin);
      if (!r.valid) {
        issues.push({ severity: 'HIGH', category: 'Invalid GSTIN', field: 'vendor.gstin', label: 'Vendor GSTIN', rule: 'Rule 46(a)', message: `Vendor GSTIN "${data.vendor.gstin}" is invalid. ${r.reason}`, description: 'GSTIN: 2-digit state + 10-char PAN + 1 digit + Z + 1 check digit.', fix: 'Verify at https://www.gst.gov.in' });
      } else {
        passed.push({ field: 'vendor.gstin', label: `Vendor GSTIN (${GST_COMPLIANCE_RULES.stateCodes[data.vendor.gstin.substring(0, 2)] || ''})`, rule: 'Rule 46(a)' });
      }
    }

    if (data.customer?.gstin && data.customer.gstin !== 'URP') {
      const r = this.validateGSTIN(data.customer.gstin);
      if (!r.valid) {
        issues.push({ severity: 'MEDIUM', category: 'Invalid GSTIN', field: 'customer.gstin', label: 'Customer GSTIN', rule: 'Rule 46(d)', message: `Customer GSTIN "${data.customer.gstin}" appears invalid. ${r.reason}`, description: 'Verify customer GSTIN format.', fix: 'Check GSTN portal.' });
      }
    }

    const hasIGST = (data.totals?.igst || 0) > 0;
    const hasCGST = ((data.totals?.cgst || 0) + (data.totals?.sgst || 0)) > 0;
    if (data.supplyType === 'INTRA_STATE' && hasIGST && !hasCGST) {
      issues.push({ severity: 'HIGH', category: 'Tax Type Mismatch', field: 'supplyType', label: 'Tax Type', rule: 'Section 8, IGST Act', message: 'Intra-state supply charged with IGST instead of CGST+SGST.', description: 'For intra-state use CGST + SGST.', fix: 'Replace IGST with equal CGST + SGST.' });
    } else if (data.supplyType === 'INTER_STATE' && !hasIGST && hasCGST) {
      issues.push({ severity: 'HIGH', category: 'Tax Type Mismatch', field: 'supplyType', label: 'Tax Type', rule: 'Section 7, IGST Act', message: 'Inter-state supply charged with CGST+SGST instead of IGST.', description: 'For inter-state only IGST applies.', fix: 'Replace CGST+SGST with IGST.' });
    } else if (data.supplyType) {
      passed.push({ field: 'supplyType', label: 'Tax type matches supply type', rule: 'IGST Act' });
    }

    if (Array.isArray(data.items)) {
      data.items.forEach((item, idx) => {
        if (item.gstRate !== undefined && item.gstRate !== null && !GST_COMPLIANCE_RULES.validGSTRates.includes(Number(item.gstRate))) {
          issues.push({ severity: 'MEDIUM', category: 'Invalid GST Rate', field: `items[${idx}].gstRate`, label: `Line ${item.srNo || idx + 1} GST Rate`, rule: 'GST Rate Schedule', message: `GST rate ${item.gstRate}% on "${item.description}" is not a standard rate.`, description: 'Valid: 0%, 0.1%, 0.25%, 1%, 1.5%, 3%, 5%, 6%, 7.5%, 12%, 18%, 28%.', fix: `Verify for HSN ${item.hsn}.` });
        }
        if (item.hsn && !GST_COMPLIANCE_RULES.hsnCodeFormat.test(String(item.hsn))) {
          issues.push({ severity: 'MEDIUM', category: 'HSN Format', field: `items[${idx}].hsn`, label: `Line ${item.srNo || idx + 1} HSN`, rule: 'Rule 46(h)', message: `HSN "${item.hsn}" appears invalid.`, description: '4-8 digit numeric.', fix: 'Verify at GST HSN portal.' });
        }
      });
    }

    if (data.invoiceNumber && !GST_COMPLIANCE_RULES.invoiceNumberFormat.test(data.invoiceNumber)) {
      issues.push({ severity: 'LOW', category: 'Invoice Number Format', field: 'invoiceNumber', label: 'Invoice Number', rule: 'Rule 46(b)', message: `Invoice number "${data.invoiceNumber}" contains disallowed characters.`, description: 'Only alphabets, numerals, hyphens and slashes allowed.', fix: 'Remove special characters.' });
    }

    if (!data.signaturePresent && !data.sealPresent) {
      issues.push({ severity: 'LOW', category: 'Missing Signature', field: 'signatureOrSeal', label: 'Signature/Seal', rule: 'Rule 46(s)', message: 'No signature or seal detected.', description: 'Must bear signature of supplier or authorised rep.', fix: 'Sign before issuance.' });
    } else if (data.signaturePresent || data.sealPresent) {
      passed.push({ field: 'signatureOrSeal', label: 'Signature/Seal present', rule: 'Rule 46(s)' });
    }

    const score = this._score(issues, passed);
    return { score, issues, passed, totalChecks: issues.length + passed.length, passedCount: passed.length, issueCount: issues.length, highCount: issues.filter(i => i.severity === 'HIGH').length, mediumCount: issues.filter(i => i.severity === 'MEDIUM').length, lowCount: issues.filter(i => i.severity === 'LOW').length, status: score >= 90 ? 'COMPLIANT' : score >= 70 ? 'PARTIALLY_COMPLIANT' : 'NON_COMPLIANT' };
  }

  _verifyCalculations(data) {
    const warnings = [], verified = [];
    if (!data.items || !data.totals) return { warnings, verified, allMatch: true };

    data.items.forEach((item, idx) => {
      const expected = Math.round(((item.qty || 0) * (item.rate || 0) - (item.discount || 0)) * 100) / 100;
      const actual   = item.taxableAmount || item.amount || 0;
      if (Math.abs(expected - actual) > 1) {
        warnings.push({ type: 'ITEM_AMOUNT_MISMATCH', item: idx + 1, description: item.description, expected, found: actual, diff: Math.abs(expected - actual), message: `Item ${idx + 1}: Expected ₹${expected.toFixed(2)}, found ₹${actual.toFixed(2)}` });
      } else { verified.push(`Item ${idx + 1} taxable amount correct`); }
    });

    const calcSub   = data.items.reduce((s, i) => s + (i.taxableAmount || i.amount || 0), 0);
    const statedSub = data.totals.taxableValue || data.totals.subtotal || 0;
    if (Math.abs(calcSub - statedSub) > 2) {
      warnings.push({ type: 'SUBTOTAL_MISMATCH', expected: calcSub, found: statedSub, message: `Subtotal: calc ₹${calcSub.toFixed(2)} vs stated ₹${statedSub.toFixed(2)}` });
    } else { verified.push('Subtotal matches line items'); }

    const calcIGST = data.items.reduce((s, i) => s + (i.igstAmount || 0), 0);
    if (Math.abs(calcIGST - (data.totals.igst || 0)) > 2) {
      warnings.push({ type: 'IGST_MISMATCH', expected: calcIGST, found: data.totals.igst, message: `IGST: item-wise ₹${calcIGST.toFixed(2)} vs total ₹${(data.totals.igst || 0).toFixed(2)}` });
    } else { verified.push('IGST total matches item-wise sum'); }

    const calcTotal = statedSub + (data.totals.cgst || 0) + (data.totals.sgst || 0) + (data.totals.igst || 0) + (data.totals.cess || 0) + (data.totals.roundOff || 0);
    if (Math.abs(calcTotal - (data.totals.total || 0)) > 2) {
      warnings.push({ type: 'FINAL_TOTAL_MISMATCH', expected: calcTotal, found: data.totals.total, message: `Final total: calc ₹${calcTotal.toFixed(2)} vs stated ₹${(data.totals.total || 0).toFixed(2)}` });
    } else { verified.push('Final invoice total is mathematically correct'); }

    return { warnings, verified, allMatch: warnings.length === 0 };
  }

  validateGSTIN(gstin) {
    if (!gstin || typeof gstin !== 'string') return { valid: false, reason: 'Empty GSTIN' };
    const c = gstin.trim().toUpperCase();
    if (c.length !== 15) return { valid: false, reason: `Length is ${c.length}, expected 15` };
    if (!GST_COMPLIANCE_RULES.gstinFormat.test(c)) return { valid: false, reason: 'Format mismatch' };
    if (!GST_COMPLIANCE_RULES.stateCodes[c.substring(0, 2)]) return { valid: false, reason: `Unknown state code ${c.substring(0, 2)}` };
    return { valid: true, state: GST_COMPLIANCE_RULES.stateCodes[c.substring(0, 2)], stateCode: c.substring(0, 2) };
  }

  _overallRisk(cr, cv) {
    const hasFatalCalc = cv.warnings.some(w => ['FINAL_TOTAL_MISMATCH', 'SUBTOTAL_MISMATCH'].includes(w.type));
    if (cr.highCount > 0 || hasFatalCalc) return 'HIGH';
    if (cr.mediumCount > 0 || cv.warnings.length > 0) return 'MEDIUM';
    if (cr.lowCount > 0) return 'LOW';
    return 'CLEAR';
  }

  _score(issues, passed) {
    const total = issues.length + passed.length;
    if (!total) return 100;
    const penalty = issues.reduce((s, i) => s + (i.severity === 'HIGH' ? 10 : i.severity === 'MEDIUM' ? 5 : 2), 0);
    return Math.max(0, Math.min(100, Math.round(100 - penalty)));
  }

  _get(obj, path) {
    return path.split('.').reduce((o, k) => (o && o[k] !== undefined ? o[k] : null), obj);
  }

  _getSampleData() {
    const raw = {
      invoiceNumber: 'TSI/2024-25/0157', invoiceType: 'TAX_INVOICE',
      date: '2024-12-15', dueDate: '2025-01-14',
      vendor: { name: 'Tech Supplies India Pvt Ltd', gstin: '27AABCT1234B1Z5', pan: 'AABCT1234B', address: '123 MG Road, Fort, Mumbai, Maharashtra 400001', stateCode: '27', stateName: 'Maharashtra', phone: '+91-22-4567-8901', email: 'billing@techsupplies.in' },
      customer: { name: 'Innovate Solutions Pvt Ltd', gstin: '29AABCI5678C1Z9', pan: 'AABCI5678C', address: '456 Brigade Road, Bengaluru, Karnataka 560001', stateCode: '29', stateName: 'Karnataka', phone: '+91-80-2345-6789', email: 'accounts@innovatesol.in' },
      placeOfSupply: 'Karnataka (29)', supplyType: 'INTER_STATE', isRCM: false, referenceNumber: 'PO-ISPL-2024-447',
      items: [
        { srNo: 1, description: 'Dell XPS 15 9530 Laptop (i7-13700H, 32GB, 1TB SSD)', hsn: '84713010', unit: 'NOS', qty: 2, rate: 95000, discount: 5000, taxableAmount: 185000, gstRate: 18, cgstRate: 0, cgstAmount: 0, sgstRate: 0, sgstAmount: 0, igstRate: 18, igstAmount: 33300, cessRate: 0, cessAmount: 0, totalAmount: 218300 },
        { srNo: 2, description: 'Logitech MX Master 3 Wireless Mouse', hsn: '84716060', unit: 'NOS', qty: 5, rate: 4500, discount: 0, taxableAmount: 22500, gstRate: 18, cgstRate: 0, cgstAmount: 0, sgstRate: 0, sgstAmount: 0, igstRate: 18, igstAmount: 4050, cessRate: 0, cessAmount: 0, totalAmount: 26550 },
        { srNo: 3, description: 'Anker 10-in-1 USB-C Hub', hsn: '85176290', unit: 'NOS', qty: 3, rate: 3500, discount: 0, taxableAmount: 10500, gstRate: 18, cgstRate: 0, cgstAmount: 0, sgstRate: 0, sgstAmount: 0, igstRate: 18, igstAmount: 1890, cessRate: 0, cessAmount: 0, totalAmount: 12390 },
      ],
      totals: { subtotal: 218000, totalDiscount: 5000, taxableValue: 218000, cgst: 0, sgst: 0, igst: 39240, cess: 0, roundOff: -0.40, total: 257239.60, totalInWords: 'Two Lakh Fifty Seven Thousand Two Hundred Thirty Nine Rupees and Sixty Paise Only' },
      bankDetails: { bankName: 'HDFC Bank', accountNumber: '50100234567890', ifsc: 'HDFC0001234', accountName: 'Tech Supplies India Pvt Ltd' },
      signaturePresent: true, sealPresent: true,
      termsAndConditions: 'Payment due within 30 days.',
      notes: 'All items carry standard 1-year manufacturer warranty.',
      confidence: 98.5,
      fieldConfidence: { invoiceNumber: 99, date: 99, vendor: 98, customer: 97, items: 96, totals: 98, hsn: 94, gstin: 99 },
      extractionWarnings: [],
    };
    return this._enrichWithCompliance(raw, 'sample-invoice.pdf');
  }
}

export default new AIService();
>>>>>>> 0ee8af4 (changes done)
