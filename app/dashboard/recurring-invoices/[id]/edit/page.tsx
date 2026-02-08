"use client";

import { createClient } from "@/lib/supabase/client";
import { useRouter, useParams } from "next/navigation";
import { useState, useEffect } from "react";
import Link from "next/link";

export default function EditRecurringInvoicePage() {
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
        .from("recurring_invoices")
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
      frequency: formData.get("frequency"),
      next_send_date: formData.get("next_send_date"),
      status: formData.get("status"),
      subtotal: formData.get("subtotal") ? Number(formData.get("subtotal")) : null,
      tax_rate: formData.get("tax_rate") ? Number(formData.get("tax_rate")) : null,
      total: formData.get("total") ? Number(formData.get("total")) : null,
      currency: formData.get("currency"),
      notes: formData.get("notes"),
      terms: formData.get("terms"),
      total_sent: formData.get("total_sent") ? Number(formData.get("total_sent")) : null,
      last_sent_date: formData.get("last_sent_date"),
    };

    const { error: updateError } = await supabase
      .from("recurring_invoices")
      .update(updates)
      .eq("id", params.id);

    if (updateError) {
      setError(updateError.message);
      setLoading(false);
    } else {
      router.push("/dashboard/recurring-invoices");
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
        <p className="text-sm text-red-700">Recurring Invoice not found.</p>
      </div>
    );
  }

  return (
    <div className="max-w-2xl">
      <div className="mb-8">
        <Link href="/dashboard/recurring-invoices" className="text-sm text-gray-500 hover:text-gray-700 mb-2 inline-flex items-center gap-1">
          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
          </svg>
          Back to Recurring Invoices
        </Link>
        <h1 className="text-2xl font-bold text-gray-900 mt-2">Edit Recurring Invoice</h1>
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
          <label htmlFor="frequency" className="label">Frequency</label>
          <input id="frequency" name="frequency" type="text" className="input" defaultValue={String(record.frequency ?? "")} required />
        </div>
        <div>
          <label htmlFor="next_send_date" className="label">Next Send Date</label>
          <input id="next_send_date" name="next_send_date" type="text" className="input" defaultValue={String(record.next_send_date ?? "")} required />
        </div>
        <div>
          <label htmlFor="status" className="label">Status</label>
          <input id="status" name="status" type="text" className="input" defaultValue={String(record.status ?? "")} />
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
          <label htmlFor="total_sent" className="label">Total Sent</label>
          <input id="total_sent" name="total_sent" type="number" className="input" defaultValue={String(record.total_sent ?? "")} />
        </div>
        <div>
          <label htmlFor="last_sent_date" className="label">Last Sent Date</label>
          <input id="last_sent_date" name="last_sent_date" type="datetime-local" className="input" defaultValue={String(record.last_sent_date ?? "")} />
        </div>

        <div className="flex items-center gap-3 pt-4 border-t">
          <button type="submit" disabled={loading} className="btn-primary">
            {loading ? "Saving..." : "Update Recurring Invoice"}
          </button>
          <Link href="/dashboard/recurring-invoices" className="btn-secondary">Cancel</Link>
        </div>
      </form>
    </div>
  );
}
