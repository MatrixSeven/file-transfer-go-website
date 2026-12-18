"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { ArrowRight, ArrowUp, BookOpen, ChevronDown, Search, X } from "lucide-react";
import { Header, Footer } from "@/components/SiteFrame";
import type { HelpSection } from "@/lib/help-content";
import styles from "./help.module.css";

export default function HelpPageClient({ sections }: { sections: HelpSection[] }) {
  const [active, setActive] = useState(sections[0].slug);
  const [query, setQuery] = useState("");
  const [expanded, setExpanded] = useState(false);
  const input = useRef<HTMLInputElement>(null);
  const ids = useMemo(() => sections.flatMap(s => [s.slug, ...s.children.map(c => c.id)]), [sections]);
  const searching = Boolean(query.trim());
  const current = sections.find(s => s.slug === active || s.children.some(c => c.id === active));

  useEffect(() => {
    const targets = ids.map(id => document.getElementById(id)!);
    const sync = () => {
      let id = ids[0];
      for (const target of targets) {
        if (target.getBoundingClientRect().top > (window.innerWidth <= 900 ? 172 : 121)) break;
        id = target.id;
      }
      setActive(id);
    };
    const jump = () => {
      const id = location.hash.slice(1);
      document.getElementById(id === "desktop-share" ? "desktop-fail" : id)?.scrollIntoView();
      sync();
    };
    const frame = requestAnimationFrame(jump);
    window.addEventListener("hashchange", jump);
    window.addEventListener("scroll", sync, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("hashchange", jump);
      window.removeEventListener("scroll", sync);
    };
  }, [ids]);

  const results = useMemo(() => {
    if (!query.trim()) return [];
    const words = query.trim().toLowerCase().split(/\s+/);
    return sections.flatMap(section => section.children
      .filter(item => words.every(word => (section.title + item.title + item.text).toLowerCase().includes(word)))
      .map(item => ({
        id: item.id,
        title: item.title,
        group: section.title,
        score: words.filter(word => item.title.toLowerCase().includes(word)).length,
      }))).sort((a, b) => b.score - a.score);
  }, [sections, query]);

  function closeMenu() {
    setQuery("");
    setExpanded(false);
    input.current?.blur();
  }

  return <>
    <Header help />
    <main className={styles.guide} id="guide">
      <div className={styles.banner}>
        <div className="wrap">
          <h1>帮助文档</h1>
          <p>从第一次传文件，到解决连接和部署问题。</p>
          <div className={styles.shortcuts}>
            <a href="#nas-setup">NAS 私有部署 <ArrowRight size={14}/></a>
            <a href="#p2p-fail">P2P 连不上 <ArrowRight size={14}/></a>
            <a href="#receive-stuck">传输卡在 0% <ArrowRight size={14}/></a>
            <a href="#ws-error">WebSocket 1006 <ArrowRight size={14}/></a>
          </div>
        </div>
      </div>
      <div className={`wrap ${styles.layout}`}>
        <aside className={styles.aside} onKeyDown={e => { if (e.key === "Escape") closeMenu(); }}>
          <div className={styles.controls}>
            <div className={styles.search}>
              <Search size={18}/>
              <input type="text" ref={input} placeholder="搜索文档，例如 TURN" aria-label="搜索文档" value={query}
                onChange={e => setQuery(e.target.value)}
                onKeyDown={e => {
                  if (e.key === "Enter" && !e.nativeEvent.isComposing && results.length) {
                    const target = results[0].id;
                    closeMenu();
                    requestAnimationFrame(() => {
                      if (location.hash === "#" + target) document.getElementById(target)?.scrollIntoView();
                      else location.hash = target;
                    });
                  }
                }}/>
              {query && <button aria-label="清空搜索" onClick={() => { setQuery(""); input.current?.focus(); }}><X size={17}/></button>}
            </div>
            <button className={styles.toggle} aria-expanded={expanded || searching} aria-controls="directory"
              onClick={() => expanded || searching ? closeMenu() : setExpanded(true)}>
              目录 <ChevronDown size={16}/>
            </button>
          </div>
          <nav aria-label="文档目录" className={styles.directory} id="directory" data-open={expanded || searching}
            onClick={e => { if ((e.target as HTMLElement).closest("a")) closeMenu(); }}>
            {searching ? <>
              <p role="status">{results.length ? `找到 ${results.length} 个章节` : "未找到章节，试试“取件码”或“中继”。"}</p>
              {results.map(r => <a key={r.id} href={"#" + r.id}><small>{r.group}</small>{r.title}</a>)}
            </> : sections.map(s => <div key={s.slug}>
              <a aria-current={s === current ? "location" : undefined} href={"#" + s.slug}>{s.title}</a>
              {s === current && <div className={styles.submenu}>
                {s.children.map(c => <a key={c.id} href={"#" + c.id} aria-current={active === c.id ? "location" : undefined}>{c.title}</a>)}
              </div>}
            </div>)}
          </nav>
        </aside>
        <article className={styles.article}>
          {sections.map(s => <section key={s.slug} id={s.slug}>
            <h2><BookOpen size={24}/>{s.title}</h2>
            <div className={`prose max-w-none ${styles.content}`} dangerouslySetInnerHTML={{ __html: s.contentHtml }}/>
          </section>)}
          <a className="more" href="#guide">回到顶部 <ArrowUp size={16}/></a>
        </article>
      </div>
    </main>
    <Footer/>
  </>;
}
