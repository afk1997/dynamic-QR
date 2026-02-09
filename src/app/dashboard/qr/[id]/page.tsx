import { createClient } from "@/lib/supabase/server";
import { notFound } from "next/navigation";
import { EditQRClient } from "./edit-client";

export default async function EditQRPage({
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

  return <EditQRClient qr={qr} />;
}
