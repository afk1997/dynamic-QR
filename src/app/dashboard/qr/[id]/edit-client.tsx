"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";
import { QRCodeForm } from "@/components/qr-code-form";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { ArrowLeft } from "lucide-react";
import { toast } from "sonner";
import type { QRCode, QRCodeFormData } from "@/lib/types";

export function EditQRClient({ qr }: { qr: QRCode }) {
  const [loading, setLoading] = useState(false);
  const [isActive, setIsActive] = useState(qr.is_active);
  const router = useRouter();

  async function handleUpdate(data: QRCodeFormData) {
    setLoading(true);

    const supabase = createClient();
    const { error } = await supabase
      .from("qr_codes")
      .update({
        destination_url: data.destination_url,
        label: data.label || null,
        qr_color: data.qr_color,
        bg_color: data.bg_color,
        is_active: isActive,
      })
      .eq("id", qr.id);

    if (error) {
      toast.error(error.message);
      setLoading(false);
      return;
    }

    toast.success("QR code updated!");
    router.push("/dashboard");
    router.refresh();
  }

  return (
    <div>
      <Button variant="ghost" size="sm" asChild className="mb-4">
        <Link href="/dashboard">
          <ArrowLeft className="h-4 w-4 mr-1" />
          Back to dashboard
        </Link>
      </Button>

      <h1 className="text-3xl font-bold mb-2">Edit QR Code</h1>
      <p className="text-muted-foreground mb-6">
        Update your QR code settings. The QR image updates in real time.
      </p>

      <div className="mb-6 flex items-center gap-3">
        <Label htmlFor="is_active" className="text-sm font-medium">
          Status:
        </Label>
        <button
          id="is_active"
          type="button"
          role="switch"
          aria-checked={isActive}
          onClick={() => setIsActive(!isActive)}
          className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
            isActive ? "bg-primary" : "bg-muted"
          }`}
        >
          <span
            className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
              isActive ? "translate-x-6" : "translate-x-1"
            }`}
          />
        </button>
        <span className="text-sm text-muted-foreground">
          {isActive ? "Active" : "Inactive"}
        </span>
      </div>

      <QRCodeForm
        slug={qr.slug}
        initialData={{
          destination_url: qr.destination_url,
          label: qr.label || "",
          qr_color: qr.qr_color,
          bg_color: qr.bg_color,
        }}
        onSubmit={handleUpdate}
        submitLabel="Save Changes"
        loading={loading}
      />
    </div>
  );
}
