import { createClient } from "@/lib/supabase/server";
import { DashboardClient } from "./dashboard-client";
import type { QRCode } from "@/lib/types";

export default async function DashboardPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  // Fetch QR codes with scan counts
  const { data: qrCodes } = await supabase
    .from("qr_codes")
    .select("*")
    .eq("user_id", user!.id)
    .order("created_at", { ascending: false });

  // Fetch scan counts for each QR code
  const qrCodesWithCounts: QRCode[] = [];
  if (qrCodes) {
    for (const qr of qrCodes) {
      const { count } = await supabase
        .from("scan_events")
        .select("*", { count: "exact", head: true })
        .eq("qr_code_id", qr.id);

      qrCodesWithCounts.push({ ...qr, scan_count: count ?? 0 });
    }
  }

  return <DashboardClient qrCodes={qrCodesWithCounts} />;
}
