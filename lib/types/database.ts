// Auto-generated database types from ZERO Builder
// Do not edit manually
export interface Profiles {
  id: string;
  full_name: string;
  email: string;
  role: string;
  business_name: string | null;
  business_address: string | null;
  business_logo_url: string | null;
  default_currency: string;
  default_tax_rate?: number | null;
  default_payment_terms?: string | null;
  subscription_plan: string;
  subscription_status?: string | null;
  stripe_customer_id: string | null;
  owner_id: string | null;
  created_at: string;
  updated_at: string;
}

export interface ProfilesInsert {
  full_name: string;
  email: string;
  role?: string;
  business_name: string | null;
  business_address: string | null;
  business_logo_url: string | null;
  default_currency?: string;
  default_tax_rate?: number | null;
  default_payment_terms?: string | null;
  subscription_plan?: string;
  subscription_status?: string | null;
  stripe_customer_id: string | null;
  owner_id: string | null;
}

export interface Clients {
  id?: string;
  user_id: string;
  name: string;
  company: string | null;
  email: string;
  phone: string | null;
  address: string | null;
  total_invoiced: number;
  total_paid: number;
  total_outstanding: number;
  created_at: string;
  updated_at: string;
}

export interface ClientsInsert {
  user_id: string;
  name: string;
  company: string | null;
  email: string;
  phone: string | null;
  address: string | null;
  total_invoiced?: number;
  total_paid?: number;
  total_outstanding?: number;
}

export interface InvoiceTemplates {
  id?: string;
  user_id: string;
  name: string;
  logo_url: string | null;
  primary_color?: string | null;
  secondary_color?: string | null;
  font_family?: string | null;
  layout?: string | null;
  header_text: string | null;
  footer_text: string | null;
  default_terms: string | null;
  is_default?: boolean | null;
  created_at: string;
  updated_at: string;
}

export interface InvoiceTemplatesInsert {
  user_id: string;
  name: string;
  logo_url: string | null;
  primary_color?: string | null;
  secondary_color?: string | null;
  font_family?: string | null;
  layout?: string | null;
  header_text: string | null;
  footer_text: string | null;
  default_terms: string | null;
  is_default?: boolean | null;
}

export interface Invoices {
  id?: string;
  user_id: string;
  client_id: string;
  template_id: string | null;
  invoice_number: string;
  status: string;
  issue_date: string;
  due_date: string;
  subtotal: number;
  tax_rate: number;
  tax_amount: number;
  total: number;
  currency: string;
  notes: string | null;
  terms: string | null;
  payment_link: string | null;
  sent_date: string | null;
  viewed_date: string | null;
  paid_date: string | null;
  public_token: string | null;
  created_at: string;
  updated_at: string;
}

export interface InvoicesInsert {
  user_id: string;
  client_id: string;
  template_id: string | null;
  invoice_number: string;
  status?: string;
  issue_date: string;
  due_date: string;
  subtotal?: number;
  tax_rate?: number;
  tax_amount?: number;
  total?: number;
  currency?: string;
  notes: string | null;
  terms: string | null;
  payment_link: string | null;
  sent_date: string | null;
  viewed_date: string | null;
  paid_date: string | null;
  public_token: string | null;
}

export interface InvoiceLineItems {
  id?: string;
  invoice_id: string;
  description: string;
  quantity: number;
  unit_price: number;
  amount: number;
  sort_order: number;
  created_at: string;
  updated_at: string;
}

export interface InvoiceLineItemsInsert {
  invoice_id: string;
  description: string;
  quantity?: number;
  unit_price?: number;
  amount?: number;
  sort_order?: number;
}

export interface RecurringInvoices {
  id?: string;
  user_id: string;
  client_id: string;
  template_id: string | null;
  frequency: string;
  next_send_date: string;
  status: string;
  subtotal: number;
  tax_rate: number;
  total: number;
  currency: string;
  notes: string | null;
  terms: string | null;
  total_sent: number;
  last_sent_date: string | null;
  created_at: string;
  updated_at: string;
}

export interface RecurringInvoicesInsert {
  user_id: string;
  client_id: string;
  template_id: string | null;
  frequency: string;
  next_send_date: string;
  status?: string;
  subtotal?: number;
  tax_rate?: number;
  total?: number;
  currency?: string;
  notes: string | null;
  terms: string | null;
  total_sent?: number;
  last_sent_date: string | null;
}

export interface RecurringInvoiceLineItems {
  id?: string;
  recurring_invoice_id: string;
  description: string;
  quantity: number;
  unit_price: number;
  amount: number;
  sort_order: number;
  created_at: string;
  updated_at: string;
}

export interface RecurringInvoiceLineItemsInsert {
  recurring_invoice_id: string;
  description: string;
  quantity?: number;
  unit_price?: number;
  amount?: number;
  sort_order?: number;
}

export interface PaymentRecords {
  id?: string;
  invoice_id: string;
  amount: number;
  payment_method: string;
  payment_date: string;
  transaction_reference: string | null;
  stripe_payment_intent_id: string | null;
  notes: string | null;
  created_at: string;
  updated_at: string;
}

export interface PaymentRecordsInsert {
  invoice_id: string;
  amount: number;
  payment_method: string;
  payment_date?: string;
  transaction_reference: string | null;
  stripe_payment_intent_id: string | null;
  notes: string | null;
}

export interface InvoiceViews {
  id?: string;
  invoice_id: string;
  viewed_at: string;
  ip_address: string | null;
  user_agent: string | null;
}

export interface InvoiceViewsInsert {
  invoice_id: string;
  viewed_at?: string;
  ip_address: string | null;
  user_agent: string | null;
}
