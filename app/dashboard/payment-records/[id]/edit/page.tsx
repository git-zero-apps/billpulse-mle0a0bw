"use client";

import { createClient } from "@/lib/supabase/client";
import { useRouter, useParams } from "next/navigation";
import { useState, useEffect } from "react";
import Link from "next/link";

export default function EditPaymentRecordPage() {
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
        .from("payment_records")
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
      invoice_id: formData.get("invoice_id"),
      amount: formData.get("amount") ? Number(formData.get("amount")) : null,
      payment_method: formData.get("payment_method"),
      payment_date: formData.get("payment_date"),
      transaction_reference: formData.get("transaction_reference"),
      stripe_payment_intent_id: formData.get("stripe_payment_intent_id"),
      notes: formData.get("notes"),
    };

    const { error: updateError } = await supabase
      .from("payment_records")
      .update(updates)
      .eq("id", params.id);

    if (updateError) {
      setError(updateError.message);
      setLoading(false);
    } else {
      router.push("/dashboard/payment-records");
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
        <p className="text-sm text-red-700">Payment Record not found.</p>
      </div>
    );
  }

  return (
    <div className="max-w-2xl">
      <div className="mb-8">
        <Link href="/dashboard/payment-records" className="text-sm text-gray-500 hover:text-gray-700 mb-2 inline-flex items-center gap-1">
          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
          </svg>
          Back to Payment Records
        </Link>
        <h1 className="text-2xl font-bold text-gray-900 mt-2">Edit Payment Record</h1>
      </div>

      {error && (
        <div className="mb-6 rounded-lg bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-700">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="card space-y-6">
        <div>
          <label htmlFor="invoice_id" className="label">Invoice Id</label>
          <input id="invoice_id" name="invoice_id" type="text" className="input" defaultValue={String(record.invoice_id ?? "")} required />
        </div>
        <div>
          <label htmlFor="amount" className="label">Amount</label>
          <input id="amount" name="amount" type="number" className="input" defaultValue={String(record.amount ?? "")} required step="0.01" />
        </div>
        <div>
          <label htmlFor="payment_method" className="label">Payment Method</label>
          <input id="payment_method" name="payment_method" type="text" className="input" defaultValue={String(record.payment_method ?? "")} required />
        </div>
        <div>
          <label htmlFor="payment_date" className="label">Payment Date</label>
          <input id="payment_date" name="payment_date" type="datetime-local" className="input" defaultValue={String(record.payment_date ?? "")} />
        </div>
        <div>
          <label htmlFor="transaction_reference" className="label">Transaction Reference</label>
          <input id="transaction_reference" name="transaction_reference" type="text" className="input" defaultValue={String(record.transaction_reference ?? "")} />
        </div>
        <div>
          <label htmlFor="stripe_payment_intent_id" className="label">Stripe Payment Intent Id</label>
          <input id="stripe_payment_intent_id" name="stripe_payment_intent_id" type="text" className="input" defaultValue={String(record.stripe_payment_intent_id ?? "")} />
        </div>
        <div>
          <label htmlFor="notes" className="label">Notes</label>
          <textarea id="notes" name="notes" rows={4} className="input" defaultValue={String(record.notes ?? "")} />
        </div>

        <div className="flex items-center gap-3 pt-4 border-t">
          <button type="submit" disabled={loading} className="btn-primary">
            {loading ? "Saving..." : "Update Payment Record"}
          </button>
          <Link href="/dashboard/payment-records" className="btn-secondary">Cancel</Link>
        </div>
      </form>
    </div>
  );
}
