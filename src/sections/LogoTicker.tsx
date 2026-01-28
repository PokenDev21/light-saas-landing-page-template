import acmeLogo from "@/assets/logo-acme.png";
import quantumLogo from "@/assets/logo-quantum.png";
import echoLogo from "@/assets/logo-echo.png";
import celestialLogo from "@/assets/logo-celestial.png";
import apexLogo from "@/assets/logo-apex.png";

import Image from "next/image";

export const LogoTicker = () => {
  return (
    <div className="py-8 md:py-12 bg-white">
      <div className="container">
        <div className="flex overflow-hidden [mask-image:linear-gradient(to_right,transparent,black,transparent)] [-webkit-mask-image:linear-gradient(to_right,transparent,black,transparent)]">
          <div className="flex gap-14 flex-none py-4">
            <Image
              src={acmeLogo}
              alt="Acme logo"
              className="logo-ticker-image"
            ></Image>
            <Image
              src={quantumLogo}
              alt="Quantum logo"
              className="logo-ticker-image"
            ></Image>
            <Image
              src={echoLogo}
              alt="Echo logo"
              className="logo-ticker-image"
            ></Image>
            <Image
              src={celestialLogo}
              alt="Celestial logo"
              className="logo-ticker-image"
            ></Image>
            <Image
              src={apexLogo}
              alt="Apex logo"
              className="logo-ticker-image"
            ></Image>
          </div>
        </div>
      </div>
    </div>
  );
};
