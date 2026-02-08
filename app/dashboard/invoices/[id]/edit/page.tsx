"use client";

import { createClient } from "@/lib/supabase/client";
import { useRouter, useParams } from "next/navigation";
import { useState, useEffect } from "react";
import Link from "next/link";

export default function EditInvoicePage() {
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [record, setRecord] = useState<Record<string, unknown> | null>(null);
  const router = useRouter();
  const params = useParams();

  useEffect(() => {
    async function fetchRecord() {
      const supabase = createClient();
      const { data, error } = await supabase
        .from("invoices")
        .select("*")
        .eq("id", params.id)
        .single();

      if (error) setError(error.message);
      else setRecord(data);
      setFetching(false);
    }
    fetchRecord();
  }, [params.id]);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const formData = new FormData(e.currentTarget);
    const supabase = createClient();

    const updates: Record<string, unknown> = {
      client_id: formData.get("client_id"),
      template_id: formData.get("template_id"),
      invoice_number: formData.get("invoice_number"),
      status: formData.get("status"),
      issue_date: formData.get("issue_date"),
      due_date: formData.get("due_date"),
      subtotal: formData.get("subtotal") ? Number(formData.get("subtotal")) : null,
      tax_rate: formData.get("tax_rate") ? Number(formData.get("tax_rate")) : null,
      tax_amount: formData.get("tax_amount") ? Number(formData.get("tax_amount")) : null,
      total: formData.get("total") ? Number(formData.get("total")) : null,
      currency: formData.get("currency"),
      notes: formData.get("notes"),
      terms: formData.get("terms"),
      payment_link: formData.get("payment_link"),
      sent_date: formData.get("sent_date"),
      viewed_date: formData.get("viewed_date"),
      paid_date: formData.get("paid_date"),
      public_token: formData.get("public_token"),
    };

    const { error: updateError } = await supabase
      .from("invoices")
      .update(updates)
      .eq("id", params.id);

    if (updateError) {
      setError(updateError.message);
      setLoading(false);
    } else {
      router.push("/dashboard/invoices");
      router.refresh();
    }
  };

  if (fetching) {
    return (
      <div className="flex items-center justify-center py-24">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-brand-200 border-t-brand-600" />
      </div>
    );
  }

  if (!record) {
    return (
      <div className="rounded-lg bg-red-50 border border-red-200 p-4">
        <p className="text-sm text-red-700">Invoice not found.</p>
      </div>
    );
  }

  return (
    <div className="max-w-2xl">
      <div className="mb-8">
        <Link href="/dashboard/invoices" className="text-sm text-gray-500 hover:text-gray-700 mb-2 inline-flex items-center gap-1">
          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
          </svg>
          Back to Invoices
        </Link>
        <h1 className="text-2xl font-bold text-gray-900 mt-2">Edit Invoice</h1>
      </div>

      {error && (
        <div className="mb-6 rounded-lg bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-700">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="card space-y-6">
        <div>
          <label htmlFor="client_id" className="label">Client Id</label>
          <input id="client_id" name="client_id" type="text" className="input" defaultValue={String(record.client_id ?? "")} required />
        </div>
        <div>
          <label htmlFor="template_id" className="label">Template Id</label>
          <input id="template_id" name="template_id" type="text" className="input" defaultValue={String(record.template_id ?? "")} />
        </div>
        <div>
          <label htmlFor="invoice_number" className="label">Invoice Number</label>
          <input id="invoice_number" name="invoice_number" type="text" className="input" defaultValue={String(record.invoice_number ?? "")} required />
        </div>
        <div>
          <label htmlFor="status" className="label">Status</label>
          <input id="status" name="status" type="text" className="input" defaultValue={String(record.status ?? "")} />
        </div>
        <div>
          <label htmlFor="issue_date" className="label">Issue Date</label>
          <input id="issue_date" name="issue_date" type="text" className="input" defaultValue={String(record.issue_date ?? "")} required />
        </div>
        <div>
          <label htmlFor="due_date" className="label">Due Date</label>
          <input id="due_date" name="due_date" type="text" className="input" defaultValue={String(record.due_date ?? "")} required />
        </div>
        <div>
          <label htmlFor="subtotal" className="label">Subtotal</label>
          <input id="subtotal" name="subtotal" type="number" className="input" defaultValue={String(record.subtotal ?? "")} step="0.01" />
        </div>
        <div>
          <label htmlFor="tax_rate" className="label">Tax Rate</label>
          <input id="tax_rate" name="tax_rate" type="number" className="input" defaultValue={String(record.tax_rate ?? "")} step="0.01" />
        </div>
        <div>
          <label htmlFor="tax_amount" className="label">Tax Amount</label>
          <input id="tax_amount" name="tax_amount" type="number" className="input" defaultValue={String(record.tax_amount ?? "")} step="0.01" />
        </div>
        <div>
          <label htmlFor="total" className="label">Total</label>
          <input id="total" name="total" type="number" className="input" defaultValue={String(record.total ?? "")} step="0.01" />
        </div>
        <div>
          <label htmlFor="currency" className="label">Currency</label>
          <input id="currency" name="currency" type="text" className="input" defaultValue={String(record.currency ?? "")} />
        </div>
        <div>
          <label htmlFor="notes" className="label">Notes</label>
          <textarea id="notes" name="notes" rows={4} className="input" defaultValue={String(record.notes ?? "")} />
        </div>
        <div>
          <label htmlFor="terms" className="label">Terms</label>
          <input id="terms" name="terms" type="text" className="input" defaultValue={String(record.terms ?? "")} />
        </div>
        <div>
          <label htmlFor="payment_link" className="label">Payment Link</label>
          <input id="payment_link" name="payment_link" type="text" className="input" defaultValue={String(record.payment_link ?? "")} />
        </div>
        <div>
          <label htmlFor="sent_date" className="label">Sent Date</label>
          <input id="sent_date" name="sent_date" type="datetime-local" className="input" defaultValue={String(record.sent_date ?? "")} />
        </div>
        <div>
          <label htmlFor="viewed_date" className="label">Viewed Date</label>
          <input id="viewed_date" name="viewed_date" type="datetime-local" className="input" defaultValue={String(record.viewed_date ?? "")} />
        </div>
        <div>
          <label htmlFor="paid_date" className="label">Paid Date</label>
          <input id="paid_date" name="paid_date" type="datetime-local" className="input" defaultValue={String(record.paid_date ?? "")} />
        </div>
        <div>
          <label htmlFor="public_token" className="label">Public Token</label>
          <input id="public_token" name="public_token" type="text" className="input" defaultValue={String(record.public_token ?? "")} />
        </div>

        <div className="flex items-center gap-3 pt-4 border-t">
          <button type="submit" disabled={loading} className="btn-primary">
            {loading ? "Saving..." : "Update Invoice"}
          </button>
          <Link href="/dashboard/invoices" className="btn-secondary">Cancel</Link>
        </div>
      </form>
    </div>
  );
}
