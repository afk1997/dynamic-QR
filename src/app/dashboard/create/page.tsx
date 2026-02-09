"use client";

import { useState, useMemo } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { QRCodeForm } from "@/components/qr-code-form";
import { generateSlug } from "@/lib/qr";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { toast } from "sonner";
import type { QRCodeFormData } from "@/lib/types";

export default function CreateQRPage() {
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const slug = useMemo(() => generateSlug(), []);

  async function handleCreate(data: QRCodeFormData) {
    setLoading(true);

    const supabase = createClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) {
      toast.error("You must be logged in");
      setLoading(false);
      return;
    }

    const { error } = await supabase.from("qr_codes").insert({
      user_id: user.id,
      slug,
      destination_url: data.destination_url,
      label: data.label || null,
      qr_color: data.qr_color,
      bg_color: data.bg_color,
    });

    if (error) {
      toast.error(error.message);
      setLoading(false);
      return;
    }

    toast.success("QR code created!");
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

      <h1 className="text-3xl font-bold mb-2">Create QR Code</h1>
      <p className="text-muted-foreground mb-8">
        Set up your dynamic QR code with a destination URL and custom colors.
      </p>

      <QRCodeForm
        slug={slug}
        onSubmit={handleCreate}
        submitLabel="Create QR Code"
        loading={loading}
      />
    </div>
  );
}
