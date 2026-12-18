"use client";

import Image from "next/image";
import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { appURL } from "@/lib/config";

type Appearance = {
  logo: string;
  gradient: string;
  footer: boolean;
  footer_text: string;
};

const defaults: Appearance = { logo: "", gradient: "", footer: true, footer_text: "" };
const Brand = createContext(defaults);

export default function SiteAppearance({ children }: { children: ReactNode }) {
  const [site, setSite] = useState(defaults);
  useEffect(() => {
    if (process.env.NEXT_PUBLIC_SYNC_APPEARANCE !== "true") return;
    const ctrl = new AbortController();
    fetch(new URL("api/appearance", appURL), { credentials: "omit", signal: ctrl.signal })
      .then((response) => response.json())
      .then(({ success, appearance }) => {
        if (!success || ctrl.signal.aborted) return;
        const logo = appearance.logo ? new URL(appearance.logo, appURL).href : "";
        setSite({ ...defaults, ...appearance, logo });
      })
      .catch(() => { /* Static pages remain usable when the app is offline. */ });
    return () => ctrl.abort();
  }, []);

  useEffect(() => {
    if (!site.logo) return;
    const icon = document.createElement("link");
    icon.rel = "icon";
    icon.href = site.logo;
    document.head.appendChild(icon);
    return () => icon.remove();
  }, [site.logo]);

  return <Brand.Provider value={site}>{children}</Brand.Provider>;
}

export function SiteLogo({ children }: { children: ReactNode }) {
  const { logo } = useContext(Brand);
  const [failed, setFailed] = useState(false);
  if (!logo || failed) return <>{children}</>;
  return <Image unoptimized alt="" src={logo} width={36} height={36} referrerPolicy="no-referrer"
    className="site-logo size-9 shrink-0 rounded-lg object-contain" onError={() => setFailed(true)} />;
}

export function SiteTitle() {
  const { gradient } = useContext(Brand);
  if (!/^#[a-f0-9]{6}(,#[a-f0-9]{6}){2}$/i.test(gradient)) return <>文件快传</>;
  return (
    <span className="inline-block bg-clip-text text-transparent"
      style={{ backgroundImage: `linear-gradient(to right, ${gradient})` }}>
      文件快传
    </span>
  );
}

export function SiteFooter({ children }: { children: ReactNode }) {
  const { footer, footer_text } = useContext(Brand);
  if (!footer) return null;
  if (!footer_text) return <>{children}</>;
  return <footer className="whitespace-pre-line break-words border-t border-slate-200 px-5 py-6 text-center text-sm text-slate-500">{footer_text}</footer>;
}
