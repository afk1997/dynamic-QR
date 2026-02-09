import QRCode from "qrcode";

export async function generateQRDataURL(
  url: string,
  options?: { color?: string; bgColor?: string }
): Promise<string> {
  return QRCode.toDataURL(url, {
    width: 1024,
    margin: 2,
    color: {
      dark: options?.color || "#000000",
      light: options?.bgColor || "#FFFFFF",
    },
    errorCorrectionLevel: "M",
  });
}

export async function generateQRSVG(
  url: string,
  options?: { color?: string; bgColor?: string }
): Promise<string> {
  return QRCode.toString(url, {
    type: "svg",
    margin: 2,
    color: {
      dark: options?.color || "#000000",
      light: options?.bgColor || "#FFFFFF",
    },
    errorCorrectionLevel: "M",
  });
}

export function generateSlug(length: number = 8): string {
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
  let result = "";
  const array = new Uint8Array(length);
  crypto.getRandomValues(array);
  for (let i = 0; i < length; i++) {
    result += chars[array[i] % chars.length];
  }
  return result;
}

export function getQRUrl(slug: string): string {
  const base = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";
  return `${base}/q/${slug}`;
}
