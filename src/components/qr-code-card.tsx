"use client";

import Link from "next/link";
import { QRCode } from "@/lib/types";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { BarChart3, ExternalLink, Pencil, Trash2, Copy } from "lucide-react";
import { toast } from "sonner";
import { getQRUrl } from "@/lib/qr";

interface QRCodeCardProps {
  qr: QRCode;
  onDelete: (id: string) => void;
}

export function QRCodeCard({ qr, onDelete }: QRCodeCardProps) {
  const qrUrl = getQRUrl(qr.slug);

  function copyLink() {
    navigator.clipboard.writeText(qrUrl);
    toast.success("Link copied to clipboard");
  }

  return (
    <Card className="group hover:shadow-md transition-shadow">
      <CardContent className="p-5">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2 mb-1">
              <h3 className="font-semibold truncate">
                {qr.label || qr.slug}
              </h3>
              <Badge variant={qr.is_active ? "default" : "secondary"}>
                {qr.is_active ? "Active" : "Inactive"}
              </Badge>
            </div>
            <p className="text-sm text-muted-foreground truncate mb-1">
              {qr.destination_url}
            </p>
            <div className="flex items-center gap-3 text-xs text-muted-foreground">
              <span className="font-mono">/q/{qr.slug}</span>
              <span>{qr.scan_count ?? 0} scans</span>
              <span>{new Date(qr.created_at).toLocaleDateString()}</span>
            </div>
          </div>
          <div
            className="h-10 w-10 rounded border flex-shrink-0"
            style={{ backgroundColor: qr.qr_color }}
          />
        </div>

        <div className="flex items-center gap-1 mt-4 pt-3 border-t">
          <Button variant="ghost" size="sm" onClick={copyLink}>
            <Copy className="h-3.5 w-3.5" />
          </Button>
          <Button variant="ghost" size="sm" asChild>
            <a href={qr.destination_url} target="_blank" rel="noopener noreferrer">
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </Button>
          <Button variant="ghost" size="sm" asChild>
            <Link href={`/dashboard/qr/${qr.id}/analytics`}>
              <BarChart3 className="h-3.5 w-3.5" />
            </Link>
          </Button>
          <Button variant="ghost" size="sm" asChild>
            <Link href={`/dashboard/qr/${qr.id}`}>
              <Pencil className="h-3.5 w-3.5" />
            </Link>
          </Button>
          <Button
            variant="ghost"
            size="sm"
            className="text-destructive hover:text-destructive"
            onClick={() => onDelete(qr.id)}
          >
            <Trash2 className="h-3.5 w-3.5" />
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
