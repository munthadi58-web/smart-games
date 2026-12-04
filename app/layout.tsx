import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SMART GAMES — Play. Think. Win.",
  description: "Play free brain, memory, puzzle and knowledge games. Challenge yourself and climb the leaderboard.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
