import { Instrument_Sans } from "next/font/google";
import localFont from "next/font/local";

export const instrumentSans = Instrument_Sans({
  variable: "--font-instrument-sans",
  subsets: ["latin"],
  style: ["normal", "italic"],
});

// Latin subset of the W3 file from the brand handover folder.
export const hiraginoKakuGothic = localFont({
  src: "../assets/fonts/hiragino-kaku-gothic-pro-w3-latin.woff2",
  variable: "--font-hiragino",
  weight: "300",
});
