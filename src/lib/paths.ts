export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || "";

export function assetUrl(path: string): string {
  if (!path) return path;
  if (path.startsWith("http://") || path.startsWith("https://")) return path;
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${BASE_PATH}${normalized}`;
}

export function pdfDownloadUrl(profile: "digital" | "print"): string {
  if (BASE_PATH) {
    return profile === "print"
      ? `${BASE_PATH}/editions/AURA-Issue-001-Print.pdf`
      : `${BASE_PATH}/editions/AURA-Issue-001-Digital.pdf`;
  }
  return `/api/issue/001/pdf?profile=${profile}`;
}
