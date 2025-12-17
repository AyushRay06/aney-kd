import { NextRequest } from "next/server";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const width = searchParams.get("width") || "300";
  const height = searchParams.get("height") || "300";
  const text = searchParams.get("text") || "Product Image";

  // Create a simple SVG placeholder
  const svg = `
    <svg width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="100%" height="100%" fill="#f3f4f6"/>
      <rect x="20%" y="20%" width="60%" height="60%" fill="#e5e7eb" rx="8"/>
      <text x="50%" y="45%" font-family="Arial, sans-serif" font-size="16" fill="#6b7280" text-anchor="middle">${text}</text>
      <text x="50%" y="60%" font-family="Arial, sans-serif" font-size="12" fill="#9ca3af" text-anchor="middle">${width}x${height}</text>
      <circle cx="35%" cy="35%" r="8" fill="#d1d5db"/>
      <path d="M 40% 50% L 50% 40% L 60% 50% L 65% 45% L 75% 55% L 75% 70% L 25% 70% Z" fill="#e5e7eb"/>
    </svg>
  `;

  return new Response(svg, {
    headers: {
      "Content-Type": "image/svg+xml",
      "Cache-Control": "public, max-age=31536000",
    },
  });
}
