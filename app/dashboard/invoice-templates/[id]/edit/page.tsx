"use client";

import { createClient } from "@/lib/supabase/client";
import { useRouter, useParams } from "next/navigation";
import { useState, useEffect } from "react";
import Link from "next/link";

export default function EditInvoiceTemplatePage() {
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
        .from("invoice_templates")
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
      logo_url: formData.get("logo_url"),
      primary_color: formData.get("primary_color"),
      secondary_color: formData.get("secondary_color"),
      font_family: formData.get("font_family"),
      layout: formData.get("layout"),
      header_text: formData.get("header_text"),
      footer_text: formData.get("footer_text"),
      default_terms: formData.get("default_terms"),
      is_default: formData.get("is_default") === "on",
    };

    const { error: updateError } = await supabase
      .from("invoice_templates")
      .update(updates)
      .eq("id", params.id);

    if (updateError) {
      setError(updateError.message);
      setLoading(false);
    } else {
      router.push("/dashboard/invoice-templates");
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
        <p className="text-sm text-red-700">Invoice Template not found.</p>
      </div>
    );
  }

  return (
    <div className="max-w-2xl">
      <div className="mb-8">
        <Link href="/dashboard/invoice-templates" className="text-sm text-gray-500 hover:text-gray-700 mb-2 inline-flex items-center gap-1">
          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
          </svg>
          Back to Invoice Templates
        </Link>
        <h1 className="text-2xl font-bold text-gray-900 mt-2">Edit Invoice Template</h1>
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
          <label htmlFor="logo_url" className="label">Logo Url</label>
          <input id="logo_url" name="logo_url" type="url" className="input" defaultValue={String(record.logo_url ?? "")} />
        </div>
        <div>
          <label htmlFor="primary_color" className="label">Primary Color</label>
          <input id="primary_color" name="primary_color" type="text" className="input" defaultValue={String(record.primary_color ?? "")} />
        </div>
        <div>
          <label htmlFor="secondary_color" className="label">Secondary Color</label>
          <input id="secondary_color" name="secondary_color" type="text" className="input" defaultValue={String(record.secondary_color ?? "")} />
        </div>
        <div>
          <label htmlFor="font_family" className="label">Font Family</label>
          <input id="font_family" name="font_family" type="text" className="input" defaultValue={String(record.font_family ?? "")} />
        </div>
        <div>
          <label htmlFor="layout" className="label">Layout</label>
          <input id="layout" name="layout" type="text" className="input" defaultValue={String(record.layout ?? "")} />
        </div>
        <div>
          <label htmlFor="header_text" className="label">Header Text</label>
          <input id="header_text" name="header_text" type="text" className="input" defaultValue={String(record.header_text ?? "")} />
        </div>
        <div>
          <label htmlFor="footer_text" className="label">Footer Text</label>
          <input id="footer_text" name="footer_text" type="text" className="input" defaultValue={String(record.footer_text ?? "")} />
        </div>
        <div>
          <label htmlFor="default_terms" className="label">Default Terms</label>
          <input id="default_terms" name="default_terms" type="text" className="input" defaultValue={String(record.default_terms ?? "")} />
        </div>
        <div className="flex items-center gap-3">
          <input id="is_default" name="is_default" type="checkbox" defaultChecked={!!record.is_default} className="h-4 w-4 rounded border-gray-300 text-brand-600 focus:ring-brand-500" />
          <label htmlFor="is_default" className="text-sm font-medium text-gray-700">Is Default</label>
        </div>

        <div className="flex items-center gap-3 pt-4 border-t">
          <button type="submit" disabled={loading} className="btn-primary">
            {loading ? "Saving..." : "Update Invoice Template"}
          </button>
          <Link href="/dashboard/invoice-templates" className="btn-secondary">Cancel</Link>
        </div>
      </form>
    </div>
  );
}
