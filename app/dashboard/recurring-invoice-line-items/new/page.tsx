"use client";

import { createClient } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";
import { useState } from "react";
import Link from "next/link";

export default function NewRecurringInvoiceLineItemPage() {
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
      recurring_invoice_id: formData.get("recurring_invoice_id"),
      description: formData.get("description"),
      quantity: formData.get("quantity") ? Number(formData.get("quantity")) : null,
      unit_price: formData.get("unit_price") ? Number(formData.get("unit_price")) : null,
      amount: formData.get("amount") ? Number(formData.get("amount")) : null,
      sort_order: formData.get("sort_order") ? Number(formData.get("sort_order")) : null,
    };

    const { error: insertError } = await supabase.from("recurring_invoice_line_items").insert(record);

    if (insertError) {
      setError(insertError.message);
      setLoading(false);
    } else {
      router.push("/dashboard/recurring-invoice-line-items");
      router.refresh();
    }
  };

  return (
    <div className="max-w-2xl">
      <div className="mb-8">
        <Link href="/dashboard/recurring-invoice-line-items" className="text-sm text-gray-500 hover:text-gray-700 mb-2 inline-flex items-center gap-1">
          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
          </svg>
          Back to Recurring Invoice Line Items
        </Link>
        <h1 className="text-2xl font-bold text-gray-900 mt-2">Add Recurring Invoice Line Item</h1>
      </div>

      {error && (
        <div className="mb-6 rounded-lg bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-700">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="card space-y-6">
        <div>
          <label htmlFor="recurring_invoice_id" className="label">Recurring Invoice Id</label>
          <input id="recurring_invoice_id" name="recurring_invoice_id" type="text" className="input" placeholder="Enter recurring invoice id" required />
        </div>
        <div>
          <label htmlFor="description" className="label">Description</label>
          <textarea id="description" name="description" rows={4} className="input" placeholder="Enter description" required />
        </div>
        <div>
          <label htmlFor="quantity" className="label">Quantity</label>
          <input id="quantity" name="quantity" type="number" className="input" placeholder="Enter quantity" step="0.01" />
        </div>
        <div>
          <label htmlFor="unit_price" className="label">Unit Price</label>
          <input id="unit_price" name="unit_price" type="number" className="input" placeholder="Enter unit price" step="0.01" />
        </div>
        <div>
          <label htmlFor="amount" className="label">Amount</label>
          <input id="amount" name="amount" type="number" className="input" placeholder="Enter amount" step="0.01" />
        </div>
        <div>
          <label htmlFor="sort_order" className="label">Sort Order</label>
          <input id="sort_order" name="sort_order" type="number" className="input" placeholder="Enter sort order" />
        </div>

        <div className="flex items-center gap-3 pt-4 border-t">
          <button type="submit" disabled={loading} className="btn-primary">
            {loading ? "Saving..." : "Create Recurring Invoice Line Item"}
          </button>
          <Link href="/dashboard/recurring-invoice-line-items" className="btn-secondary">Cancel</Link>
        </div>
      </form>
    </div>
  );
}
