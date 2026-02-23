import { supabase } from './authService';

class DatabaseService {
  async saveInvoice(userId, invoiceData) {
    const { data, error } = await supabase
      .from('invoices')
      .insert([
        {
          user_id: userId,
          invoice_number: invoiceData.invoiceNumber,
          date: invoiceData.date,
          vendor_name: invoiceData.vendor?.name,
          vendor_gstin: invoiceData.vendor?.gstin,
          customer_name: invoiceData.customer?.name,
          customer_gstin: invoiceData.customer?.gstin,
          subtotal: invoiceData.totals?.subtotal,
          total_gst: (invoiceData.totals?.cgst || 0) + (invoiceData.totals?.sgst || 0) + (invoiceData.totals?.igst || 0),
          total_amount: invoiceData.totals?.total,
          items_count: invoiceData.items?.length || 0,
          confidence_score: invoiceData.confidence,
          ai_service: invoiceData.aiService,
          full_data: invoiceData,
          risks: invoiceData.risks || [],
          created_at: new Date().toISOString()
        }
      ])
      .select();

    if (error) throw error;
    return data[0];
  }

  async getInvoices(userId, limit = 50, offset = 0) {
    const { data, error } = await supabase
      .from('invoices')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: false })
      .range(offset, offset + limit - 1);

    if (error) throw error;
    return data;
  }

  async getInvoiceById(userId, invoiceId) {
    const { data, error } = await supabase
      .from('invoices')
      .select('*')
      .eq('id', invoiceId)
      .eq('user_id', userId)
      .single();

    if (error) throw error;
    return data;
  }

  async deleteInvoice(userId, invoiceId) {
    const { error } = await supabase
      .from('invoices')
      .delete()
      .eq('id', invoiceId)
      .eq('user_id', userId);

    if (error) throw error;
  }

  async searchInvoices(userId, searchTerm) {
    const { data, error } = await supabase
      .from('invoices')
      .select('*')
      .eq('user_id', userId)
      .or(`invoice_number.ilike.%${searchTerm}%,vendor_name.ilike.%${searchTerm}%,customer_name.ilike.%${searchTerm}%`)
      .order('created_at', { ascending: false });

    if (error) throw error;
    return data;
  }

  async getInvoiceStats(userId) {
    const { data, error } = await supabase
      .from('invoices')
      .select('total_amount, created_at, confidence_score')
      .eq('user_id', userId);

    if (error) throw error;

    // Calculate statistics
    const totalInvoices = data.length;
    const totalValue = data.reduce((sum, inv) => sum + (inv.total_amount || 0), 0);
    const avgConfidence = data.reduce((sum, inv) => sum + (inv.confidence_score || 0), 0) / (totalInvoices || 1);

    // Group by month
    const monthlyData = data.reduce((acc, inv) => {
      const month = new Date(inv.created_at).toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
      if (!acc[month]) {
        acc[month] = { count: 0, value: 0 };
      }
      acc[month].count++;
      acc[month].value += inv.total_amount || 0;
      return acc;
    }, {});

    return {
      totalInvoices,
      totalValue,
      avgConfidence,
      monthlyData: Object.entries(monthlyData).map(([month, data]) => ({
        month,
        ...data
      }))
    };
  }
}

const databaseService = new DatabaseService();
export default databaseService;
