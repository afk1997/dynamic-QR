"use client";

import { useEffect, useState } from "react";
import { generateQRDataURL, generateQRSVG, getQRUrl } from "@/lib/qr";
import { Button } from "@/components/ui/button";
import { Download } from "lucide-react";

interface QRCodePreviewProps {
  slug: string;
  color?: string;
  bgColor?: string;
  size?: number;
}

export function QRCodePreview({ slug, color = "#000000", bgColor = "#FFFFFF", size = 200 }: QRCodePreviewProps) {
  const [dataUrl, setDataUrl] = useState<string>("");
  const qrUrl = getQRUrl(slug);

  useEffect(() => {
    generateQRDataURL(qrUrl, { color, bgColor }).then(setDataUrl);
  }, [qrUrl, color, bgColor]);

  async function downloadPNG() {
    const url = await generateQRDataURL(qrUrl, { color, bgColor });
    const link = document.createElement("a");
    link.download = `qr-${slug}.png`;
    link.href = url;
    link.click();
  }

  async function downloadSVG() {
    const svg = await generateQRSVG(qrUrl, { color, bgColor });
    const blob = new Blob([svg], { type: "image/svg+xml" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.download = `qr-${slug}.svg`;
    link.href = url;
    link.click();
    URL.revokeObjectURL(url);
  }

  if (!dataUrl) {
    return (
      <div
        className="animate-pulse bg-muted rounded-lg"
        style={{ width: size, height: size }}
      />
    );
  }

  return (
    <div className="flex flex-col items-center gap-3">
      <img
        src={dataUrl}
        alt={`QR Code for ${slug}`}
        width={size}
        height={size}
        className="rounded-lg border"
      />
      <div className="flex gap-2">
        <Button variant="outline" size="sm" onClick={downloadPNG}>
          <Download className="h-3 w-3 mr-1" />
          PNG
        </Button>
        <Button variant="outline" size="sm" onClick={downloadSVG}>
          <Download className="h-3 w-3 mr-1" />
          SVG
        </Button>
      </div>
    </div>
  );
}
