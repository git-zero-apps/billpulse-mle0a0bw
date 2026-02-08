"use client";

import { createClient } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";
import { useState } from "react";
import Link from "next/link";

export default function NewRecurringInvoicePage() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const formData = new FormData(e.currentTarget);
    const supabase = createClient();
    const { data: { user } } = await supabase.auth.getUser();

    const record: Record<string, unknown> = {
      user_id: user?.id,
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

    const { error: insertError } = await supabase.from("recurring_invoices").insert(record);

    if (insertError) {
      setError(insertError.message);
      setLoading(false);
    } else {
      router.push("/dashboard/recurring-invoices");
      router.refresh();
    }
  };

  return (
    <div className="max-w-2xl">
      <div className="mb-8">
        <Link href="/dashboard/recurring-invoices" className="text-sm text-gray-500 hover:text-gray-700 mb-2 inline-flex items-center gap-1">
          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
          </svg>
          Back to Recurring Invoices
        </Link>
        <h1 className="text-2xl font-bold text-gray-900 mt-2">Add Recurring Invoice</h1>
      </div>

      {error && (
        <div className="mb-6 rounded-lg bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-700">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="card space-y-6">
        <div>
          <label htmlFor="client_id" className="label">Client Id</label>
          <input id="client_id" name="client_id" type="text" className="input" placeholder="Enter client id" required />
        </div>
        <div>
          <label htmlFor="template_id" className="label">Template Id</label>
          <input id="template_id" name="template_id" type="text" className="input" placeholder="Enter template id" />
        </div>
        <div>
          <label htmlFor="frequency" className="label">Frequency</label>
          <input id="frequency" name="frequency" type="text" className="input" placeholder="Enter frequency" required />
        </div>
        <div>
          <label htmlFor="next_send_date" className="label">Next Send Date</label>
          <input id="next_send_date" name="next_send_date" type="text" className="input" placeholder="Enter next send date" required />
        </div>
        <div>
          <label htmlFor="status" className="label">Status</label>
          <input id="status" name="status" type="text" className="input" placeholder="Enter status" />
        </div>
        <div>
          <label htmlFor="subtotal" className="label">Subtotal</label>
          <input id="subtotal" name="subtotal" type="number" className="input" placeholder="Enter subtotal" step="0.01" />
        </div>
        <div>
          <label htmlFor="tax_rate" className="label">Tax Rate</label>
          <input id="tax_rate" name="tax_rate" type="number" className="input" placeholder="Enter tax rate" step="0.01" />
        </div>
        <div>
          <label htmlFor="total" className="label">Total</label>
          <input id="total" name="total" type="number" className="input" placeholder="Enter total" step="0.01" />
        </div>
        <div>
          <label htmlFor="currency" className="label">Currency</label>
          <input id="currency" name="currency" type="text" className="input" placeholder="Enter currency" />
        </div>
        <div>
          <label htmlFor="notes" className="label">Notes</label>
          <textarea id="notes" name="notes" rows={4} className="input" placeholder="Enter notes" />
        </div>
        <div>
          <label htmlFor="terms" className="label">Terms</label>
          <input id="terms" name="terms" type="text" className="input" placeholder="Enter terms" />
        </div>
        <div>
          <label htmlFor="total_sent" className="label">Total Sent</label>
          <input id="total_sent" name="total_sent" type="number" className="input" placeholder="Enter total sent" />
        </div>
        <div>
          <label htmlFor="last_sent_date" className="label">Last Sent Date</label>
          <input id="last_sent_date" name="last_sent_date" type="datetime-local" className="input" placeholder="Enter last sent date" />
        </div>

        <div className="flex items-center gap-3 pt-4 border-t">
          <button type="submit" disabled={loading} className="btn-primary">
            {loading ? "Saving..." : "Create Recurring Invoice"}
          </button>
          <Link href="/dashboard/recurring-invoices" className="btn-secondary">Cancel</Link>
        </div>
      </form>
    </div>
  );
}
