import type { ReactElement } from "react";
import { bouchra } from "@/config/bouchra";

export function Brand({ className = "" }: Readonly<{ className?: string }>): ReactElement {
  return (
    <span className={`brand-pair ${className}`.trim()}>
      <img
        className="brand-logo"
        src={bouchra.logo}
        alt="Bouchra Unique Interior"
        width={1080}
        height={719}
      />
      <img
        className="expo-logo"
        src={bouchra.expoLogo}
        alt="Djoloff Expo"
        width={1280}
        height={1280}
      />
    </span>
  );
}
