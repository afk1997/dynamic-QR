"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { QRCodeCard } from "@/components/qr-code-card";
import { DeleteModal } from "@/components/delete-modal";
import { Button } from "@/components/ui/button";
import { Plus, QrCode } from "lucide-react";
import { toast } from "sonner";
import type { QRCode } from "@/lib/types";

export function DashboardClient({ qrCodes }: { qrCodes: QRCode[] }) {
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [deleting, setDeleting] = useState(false);
  const router = useRouter();

  async function handleDelete() {
    if (!deleteId) return;
    setDeleting(true);

    const supabase = createClient();
    const { error } = await supabase
      .from("qr_codes")
      .delete()
      .eq("id", deleteId);

    if (error) {
      toast.error("Failed to delete QR code");
    } else {
      toast.success("QR code deleted");
      router.refresh();
    }

    setDeleting(false);
    setDeleteId(null);
  }

  return (
    <>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold">Your QR Codes</h1>
          <p className="text-muted-foreground mt-1">
            Manage and track your dynamic QR codes
          </p>
        </div>
        <Button asChild>
          <Link href="/dashboard/create">
            <Plus className="h-4 w-4 mr-2" />
            Create QR Code
          </Link>
        </Button>
      </div>

      {qrCodes.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 text-center">
          <div className="rounded-full bg-muted p-6 mb-4">
            <QrCode className="h-10 w-10 text-muted-foreground" />
          </div>
          <h2 className="text-xl font-semibold mb-2">No QR codes yet</h2>
          <p className="text-muted-foreground mb-6 max-w-sm">
            Create your first dynamic QR code to start tracking scans and managing your links.
          </p>
          <Button asChild>
            <Link href="/dashboard/create">
              <Plus className="h-4 w-4 mr-2" />
              Create your first QR code
            </Link>
          </Button>
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {qrCodes.map((qr) => (
            <QRCodeCard
              key={qr.id}
              qr={qr}
              onDelete={setDeleteId}
            />
          ))}
        </div>
      )}

      <DeleteModal
        open={!!deleteId}
        onClose={() => setDeleteId(null)}
        onConfirm={handleDelete}
        loading={deleting}
      />
    </>
  );
}
