import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import { UAParser } from "ua-parser-js";

function getSupabase() {
  return createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!
  );
}

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params;

  // Look up the QR code
  const supabase = getSupabase();
  const { data: qr, error } = await supabase
    .from("qr_codes")
    .select("id, destination_url, is_active")
    .eq("slug", slug)
    .single();

  if (error || !qr || !qr.is_active) {
    return new NextResponse(
      `<!DOCTYPE html>
      <html>
        <head><title>QR Code Not Found</title>
        <style>
          body { font-family: system-ui, sans-serif; display: flex; align-items: center; justify-content: center; min-height: 100vh; margin: 0; background: #f9fafb; }
          .container { text-align: center; padding: 2rem; }
          h1 { font-size: 1.5rem; color: #111827; margin-bottom: 0.5rem; }
          p { color: #6b7280; }
        </style>
        </head>
        <body>
          <div class="container">
            <h1>QR Code Not Found</h1>
            <p>This QR code does not exist or has been deactivated.</p>
          </div>
        </body>
      </html>`,
      { status: 404, headers: { "Content-Type": "text/html" } }
    );
  }

  // Log scan event asynchronously — don't block the redirect
  const userAgent = request.headers.get("user-agent") || "";
  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip") ||
    "unknown";

  // Fire and forget — do not await
  logScanEvent(qr.id, userAgent, ip);

  return NextResponse.redirect(qr.destination_url, 302);
}

async function logScanEvent(qrCodeId: string, userAgent: string, ip: string) {
  try {
    // Parse user agent
    const parser = new UAParser(userAgent);
    const device = parser.getDevice();
    const os = parser.getOS();
    const browser = parser.getBrowser();

    let deviceType = "desktop";
    if (device.type === "mobile") deviceType = "mobile";
    else if (device.type === "tablet") deviceType = "tablet";

    // Geo lookup (best effort, skip for localhost/private IPs)
    let country: string | null = null;
    let city: string | null = null;

    if (ip !== "unknown" && ip !== "127.0.0.1" && ip !== "::1" && !ip.startsWith("192.168.") && !ip.startsWith("10.")) {
      try {
        const geoRes = await fetch(`http://ip-api.com/json/${ip}?fields=country,city`, {
          signal: AbortSignal.timeout(2000),
        });
        if (geoRes.ok) {
          const geo = await geoRes.json();
          country = geo.country || null;
          city = geo.city || null;
        }
      } catch {
        // Geo lookup failed — that's fine
      }
    }

    await getSupabase().from("scan_events").insert({
      qr_code_id: qrCodeId,
      ip_address: ip,
      country,
      city,
      device_type: deviceType,
      os: os.name || null,
      browser: browser.name || null,
      user_agent: userAgent,
    });
  } catch {
    // Non-critical — don't let logging failures affect anything
  }
}
