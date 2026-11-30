import { IBM_Plex_Mono, IBM_Plex_Sans, Rethink_Sans } from "next/font/google";

/** Single source for the site's three faces, shared by the root layout and the global 404. */
export const rethinkSans = Rethink_Sans({
  subsets: ["latin", "latin-ext"],
  variable: "--font-rethink-sans",
  display: "swap",
});

export const ibmPlexSans = IBM_Plex_Sans({
  subsets: ["latin", "latin-ext"],
  variable: "--font-ibm-plex-sans",
  display: "swap",
});

export const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500"],
  variable: "--font-ibm-plex-mono",
  display: "swap",
});

export const fontVariables = `${rethinkSans.variable} ${ibmPlexSans.variable} ${ibmPlexMono.variable}`;
