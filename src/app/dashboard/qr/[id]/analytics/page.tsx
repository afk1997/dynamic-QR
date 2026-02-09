import { createClient } from "@/lib/supabase/server";
import { notFound } from "next/navigation";
import { AnalyticsClient } from "./analytics-client";
import type { QRCode, ScanEvent } from "@/lib/types";

export default async function AnalyticsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const supabase = await createClient();

  const { data: qr, error } = await supabase
    .from("qr_codes")
    .select("*")
    .eq("id", id)
    .single();

  if (error || !qr) {
    notFound();
  }

  // Fetch all scan events for this QR code
  const { data: scanEvents } = await supabase
    .from("scan_events")
    .select("*")
    .eq("qr_code_id", id)
    .order("scanned_at", { ascending: false });

  return (
    <AnalyticsClient
      qr={qr as QRCode}
      scanEvents={(scanEvents || []) as ScanEvent[]}
    />
  );
}
