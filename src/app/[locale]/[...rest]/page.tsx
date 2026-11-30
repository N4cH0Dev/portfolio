import { notFound } from "next/navigation";

// Any unknown path under /es or /en lands here, so it renders the localized
// not-found.tsx inside the real layout (header, footer, theme) instead of a bare 404.
export default function CatchAllNotFound() {
  notFound();
}
