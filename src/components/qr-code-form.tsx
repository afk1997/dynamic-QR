"use client";

import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { QRCodePreview } from "./qr-code-preview";
import type { QRCodeFormData } from "@/lib/types";

interface QRCodeFormProps {
  initialData?: QRCodeFormData & { slug?: string };
  slug: string;
  onSubmit: (data: QRCodeFormData) => Promise<void>;
  submitLabel: string;
  loading?: boolean;
}

export function QRCodeForm({ initialData, slug, onSubmit, submitLabel, loading }: QRCodeFormProps) {
  const [destinationUrl, setDestinationUrl] = useState(initialData?.destination_url || "");
  const [label, setLabel] = useState(initialData?.label || "");
  const [qrColor, setQrColor] = useState(initialData?.qr_color || "#000000");
  const [bgColor, setBgColor] = useState(initialData?.bg_color || "#FFFFFF");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    await onSubmit({
      destination_url: destinationUrl,
      label,
      qr_color: qrColor,
      bg_color: bgColor,
    });
  }

  return (
    <div className="grid gap-8 lg:grid-cols-2">
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="space-y-2">
          <Label htmlFor="destination_url">Destination URL *</Label>
          <Input
            id="destination_url"
            type="url"
            placeholder="https://example.com"
            value={destinationUrl}
            onChange={(e) => setDestinationUrl(e.target.value)}
            required
          />
          <p className="text-xs text-muted-foreground">
            The URL people will be redirected to when they scan this QR code.
          </p>
        </div>

        <div className="space-y-2">
          <Label htmlFor="label">Label (optional)</Label>
          <Input
            id="label"
            placeholder="e.g., Business Card, Menu Link"
            value={label}
            onChange={(e) => setLabel(e.target.value)}
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="qr_color">QR Color</Label>
            <div className="flex items-center gap-2">
              <input
                type="color"
                id="qr_color"
                value={qrColor}
                onChange={(e) => setQrColor(e.target.value)}
                className="h-10 w-14 cursor-pointer rounded border p-1"
              />
              <Input
                value={qrColor}
                onChange={(e) => setQrColor(e.target.value)}
                className="font-mono"
                maxLength={7}
              />
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="bg_color">Background Color</Label>
            <div className="flex items-center gap-2">
              <input
                type="color"
                id="bg_color"
                value={bgColor}
                onChange={(e) => setBgColor(e.target.value)}
                className="h-10 w-14 cursor-pointer rounded border p-1"
              />
              <Input
                value={bgColor}
                onChange={(e) => setBgColor(e.target.value)}
                className="font-mono"
                maxLength={7}
              />
            </div>
          </div>
        </div>

        <Button type="submit" className="w-full" disabled={loading}>
          {loading ? "Saving..." : submitLabel}
        </Button>
      </form>

      <Card>
        <CardContent className="flex flex-col items-center justify-center p-8">
          <h3 className="font-semibold mb-4">Preview</h3>
          <QRCodePreview
            slug={slug}
            color={qrColor}
            bgColor={bgColor}
            size={250}
          />
          <p className="mt-3 text-xs text-muted-foreground font-mono">
            /q/{slug}
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
