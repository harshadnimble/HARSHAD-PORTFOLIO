import HomePage from "./home-page";
import { Poppins } from "next/font/google";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  variable: "--font-poppins",
});

export default function Home() {
  return <div className={`${poppins.variable} font-[family-name:var(--font-poppins)] [--font-display:var(--font-poppins)] [--font-sans:var(--font-poppins)]`}><HomePage /></div>;
}
