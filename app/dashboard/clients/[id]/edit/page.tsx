"use client";

import { createClient } from "@/lib/supabase/client";
import { useRouter, useParams } from "next/navigation";
import { useState, useEffect } from "react";
import Link from "next/link";

export default function EditClientPage() {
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
        .from("clients")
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
      name: formData.get("name"),
      company: formData.get("company"),
      email: formData.get("email"),
      phone: formData.get("phone"),
      address: formData.get("address"),
      total_invoiced: formData.get("total_invoiced") ? Number(formData.get("total_invoiced")) : null,
      total_paid: formData.get("total_paid") ? Number(formData.get("total_paid")) : null,
      total_outstanding: formData.get("total_outstanding") ? Number(formData.get("total_outstanding")) : null,
    };

    const { error: updateError } = await supabase
      .from("clients")
      .update(updates)
      .eq("id", params.id);

    if (updateError) {
      setError(updateError.message);
      setLoading(false);
    } else {
      router.push("/dashboard/clients");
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
        <p className="text-sm text-red-700">Client not found.</p>
      </div>
    );
  }

  return (
    <div className="max-w-2xl">
      <div className="mb-8">
        <Link href="/dashboard/clients" className="text-sm text-gray-500 hover:text-gray-700 mb-2 inline-flex items-center gap-1">
          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
          </svg>
          Back to Clients
        </Link>
        <h1 className="text-2xl font-bold text-gray-900 mt-2">Edit Client</h1>
      </div>

      {error && (
        <div className="mb-6 rounded-lg bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-700">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="card space-y-6">
        <div>
          <label htmlFor="name" className="label">Name</label>
          <input id="name" name="name" type="text" className="input" defaultValue={String(record.name ?? "")} required />
        </div>
        <div>
          <label htmlFor="company" className="label">Company</label>
          <input id="company" name="company" type="text" className="input" defaultValue={String(record.company ?? "")} />
        </div>
        <div>
          <label htmlFor="email" className="label">Email</label>
          <input id="email" name="email" type="email" className="input" defaultValue={String(record.email ?? "")} required />
        </div>
        <div>
          <label htmlFor="phone" className="label">Phone</label>
          <input id="phone" name="phone" type="text" className="input" defaultValue={String(record.phone ?? "")} />
        </div>
        <div>
          <label htmlFor="address" className="label">Address</label>
          <input id="address" name="address" type="text" className="input" defaultValue={String(record.address ?? "")} />
        </div>
        <div>
          <label htmlFor="total_invoiced" className="label">Total Invoiced</label>
          <input id="total_invoiced" name="total_invoiced" type="number" className="input" defaultValue={String(record.total_invoiced ?? "")} step="0.01" />
        </div>
        <div>
          <label htmlFor="total_paid" className="label">Total Paid</label>
          <input id="total_paid" name="total_paid" type="number" className="input" defaultValue={String(record.total_paid ?? "")} step="0.01" />
        </div>
        <div>
          <label htmlFor="total_outstanding" className="label">Total Outstanding</label>
          <input id="total_outstanding" name="total_outstanding" type="number" className="input" defaultValue={String(record.total_outstanding ?? "")} step="0.01" />
        </div>

        <div className="flex items-center gap-3 pt-4 border-t">
          <button type="submit" disabled={loading} className="btn-primary">
            {loading ? "Saving..." : "Update Client"}
          </button>
          <Link href="/dashboard/clients" className="btn-secondary">Cancel</Link>
        </div>
      </form>
    </div>
  );
}
