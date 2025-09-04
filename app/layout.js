import { MainMenu } from "components/MainMenu";
import "../styles/globals.css";
import { Poppins, Aboreto } from "next/font/google";
import { Footer } from "components/Footer/Footer";
import { config } from "@fortawesome/fontawesome-svg-core";
import "@fortawesome/fontawesome-svg-core/styles.css";

config.autoAddCss = false;

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "700"],
  display: "swap",
  variable: "--font-poppins",
});
const aboreto = Aboreto({
  subsets: ["latin"],
  weight: ["400"],
  display: "swap",
  variable: "--font-aboreto",
});

const RootLayout = ({ children }) => {
  return (
    <html lang="en" className={`${poppins.variable} ${aboreto.variable}`}>
      <body className="font-body">
        <MainMenu />
        {children}
        <Footer />
      </body>
    </html>
  );
};

export default RootLayout;
