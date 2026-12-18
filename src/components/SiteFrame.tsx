"use client";

import Link from "next/link";
import { ArrowUpRight, Github, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { SiteFooter, SiteLogo, SiteTitle } from "./SiteAppearance";
import { appURL, projectURL } from "@/lib/config";

const nav = [
  ["首页", "/"],
  ["功能介绍", "/#features"],
  ["NAS 私有部署", "/#nas"],
  ["常见问题", "/#questions"],
  ["自行部署", "/#deploy"],
  ["帮助文档", "/help/"],
];

export function Header({ help = false }: { help?: boolean }) {
  const [open, setOpen] = useState(false);
  const [current, setCurrent] = useState(help ? "/help/" : "/");
  useEffect(() => {
    if (help) return;
    const sections = Array.from(document.querySelectorAll("main > div > section[id]"));
    const update = () => {
      const nearEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 4;
      let link = "/";
      for (const section of sections) {
        if (nearEnd || section.getBoundingClientRect().top <= 122) link = "/#" + section.id;
      }
      setCurrent(link);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, [help]);
  return <header className="site-head" onKeyDown={e => { if (e.key === "Escape") setOpen(false); }}>
    <div className="wrap head-inner" onClick={e => { if ((e.target as Element).closest("a")) setOpen(false); }}>
      <Link href="/" className="brand" aria-label="文件快传首页">
        <SiteLogo><span className="plane-mark" /></SiteLogo>
        <SiteTitle />
      </Link>
      <nav id="site-nav" className={open ? "nav open" : "nav"} aria-label="主导航">
        {nav.map(([label, href]) => <Link key={href} href={href}
          aria-current={href === current ? "page" : undefined}>{label}</Link>)}
      </nav>
      <div className="actions">
        <a className="github" href={projectURL} aria-label="GitHub 主仓库" target="_blank" rel="noreferrer">
          <Github size={19} /><span>GitHub</span>
        </a>
        <a className="button small" href={appURL}>打开应用 <ArrowUpRight size={17}/></a>
        <button className="menu" aria-controls="site-nav" aria-expanded={open} aria-label="导航菜单" onClick={() => setOpen(!open)}>
          {open ? <X/> : <Menu/>}
        </button>
      </div>
    </div>
  </header>;
}

export function Footer() {
  return <SiteFooter><footer className="site-foot"><div className="wrap">
    <span>文件快传 · MIT License</span>
    <Link href="/help/">帮助文档</Link>
    <a href={projectURL}>GitHub</a>
    <a href={projectURL + "/issues"}>问题反馈</a>
    <a href="https://qm.qq.com/q/Rh9mWRdPwe">QQ 交流群</a>
  </div></footer></SiteFooter>;
}
