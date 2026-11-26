import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import Markdown from "react-markdown";
import remarkGfm from "remark-gfm";
import original from "../docs/PRD_v0.6.md?raw";
import originalUrl from "../docs/PRD_v0.6.md?url";
import sourceUrl from "../docs/SOURCES_v0.6.md?url&no-inline";
import flowUrl from "../design/flow_roles.png";
import { Icon } from "./components";
import { version } from "../package.json";

export const sections = original
  .split(/(?=^## \d{2}｜)/m)
  .slice(1)
  .map((body) => ({
    id: body.match(/^## (\d{2})/)![1],
    title: body.split("\n")[0].replace(/^## /, "").trim(),
    body,
  }));
const flows: Record<string, string> = {
  "06": "R03 · 推荐调整",
  "07": "R03 · 推荐结果",
  "08": "R03 / R04 · 范围与保护",
  "09": "R04 · 会话与提醒",
  "10": "R03 / R04 · 正逆向流程",
  "11": "R03 / R04 · 保存与撤销",
  "12": "R04 · 事件边界",
  "13": "R07 · 候选进入草稿",
};

function PrdMarkdown({ body, title }: { body: string; title: string }) {
  return (
    <Markdown
      remarkPlugins={[remarkGfm]}
      components={{
        table: ({ children, node }) => (
          <div
            className="prd-table-scroll"
            tabIndex={0}
            role="region"
            aria-label={`${title} 第${node?.position?.start.line}行表格，可横向滚动`}
          >
            <table>{children}</table>
          </div>
        ),
        img: ({ src, alt }) => (
          <img
            src={src === "../design/flow_roles.png" ? flowUrl : src}
            alt={alt}
          />
        ),
        a: ({ href, children }) => (
          <a
            href={href === "SOURCES_v0.6.md" ? sourceUrl : href}
            download={
              href === "SOURCES_v0.6.md" ? "SOURCES_v0.6.md" : undefined
            }
          >
            {children}
          </a>
        ),
      }}
    >
      {body}
    </Markdown>
  );
}

function PrdSection({ body, title }: { body: string; title: string }) {
  const label = "原型验证参数（非生产规则）";
  const start = body.indexOf(`### ${label}`);
  const end = body.indexOf("少推仍可能出现；", start);
  if (start < 0 || end < 0) return <PrdMarkdown body={body} title={title} />;
  return (
    <>
      <PrdMarkdown body={body.slice(0, start)} title={title} />
      <details className="prototype-parameters">
        <summary>{label}</summary>
        <PrdMarkdown
          body={body.slice(start + `### ${label}`.length, end)}
          title={`${title} 原型参数`}
        />
      </details>
      <PrdMarkdown body={body.slice(end)} title={title} />
    </>
  );
}

export default function Reader() {
  const location = useLocation();
  const current = new URLSearchParams(location.search).get("section") ?? "01";
  const [query, setQuery] = useState("");
  const results = query.trim()
    ? sections.filter((s) =>
        s.body.toLocaleLowerCase().includes(query.trim().toLocaleLowerCase()),
      )
    : [];
  useEffect(() => {
    if (!location.search) return;
    const section = document.getElementById(`section-${current}`);
    section?.scrollIntoView({ behavior: "instant", block: "start" });
    section?.focus({ preventScroll: true });
  }, [current, location.key, location.search]);
  useEffect(() => {
    let previous: boolean | null = null;
    const disclosure = () =>
      document.querySelector<HTMLDetailsElement>(".prototype-parameters");
    const expand = () => {
      const node = disclosure();
      if (node && previous === null) {
        previous = node.open;
        node.open = true;
      }
    };
    const restore = () => {
      const node = disclosure();
      if (node && previous !== null) node.open = previous;
      previous = null;
    };
    const media = window.matchMedia("print");
    const change = () => (media.matches ? expand() : restore());
    window.addEventListener("beforeprint", expand);
    window.addEventListener("afterprint", restore);
    media.addEventListener("change", change);
    if (media.matches) expand();
    return () => {
      restore();
      window.removeEventListener("beforeprint", expand);
      window.removeEventListener("afterprint", restore);
      media.removeEventListener("change", change);
    };
  }, []);
  return (
    <div className="reader-page">
      <header className="reading-header">
        <Link className="reading-brand" to="/">
          推荐控制链路
        </Link>
        <nav aria-label="阅读导航">
          <Link to="/demo">交互原型 ↗</Link>
        </nav>
      </header>
      <main className="reading-layout">
        <aside className="reading-index" aria-label="文档目录与检索">
          <details open className="contents">
            <summary>完整目录 · 01—19</summary>
            <nav aria-label="PRD 章节目录">
              {sections.map((s) => (
                <Link
                  key={s.id}
                  to={`/?section=${s.id}`}
                  aria-current={current === s.id ? "location" : undefined}
                >
                  {s.title}
                </Link>
              ))}
            </nav>
          </details>
          <div className="reading-search">
            <label htmlFor="prd-search">搜索正文</label>
            <input
              id="prd-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="例如：使用频率"
            />
            {query.trim() && (
              <>
                <p role="status">
                  包含“{query}”的章节：{results.length}
                </p>
                <ul>
                  {results.map((s) => (
                    <li key={s.id}>
                      <Link
                        to={`/?section=${s.id}`}
                        onClick={() => {
                          if (s.id === "07") {
                            const node =
                              document.querySelector<HTMLDetailsElement>(
                                ".prototype-parameters",
                              );
                            if (node) node.open = true;
                          }
                        }}
                      >
                        {s.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </>
            )}
          </div>
        </aside>
        <div className="reading-content">
          <header className="document-title">
            <div className="document-title-row">
              <h1>网易云音乐｜推荐控制链路优化</h1>
              <Link className="prototype-cta" to="/demo">
                体验交互原型 <Icon name="arrow" />
              </Link>
            </div>
            <p className="document-subtitle">产品需求文档与交互原型</p>
            <p className="document-meta">
              PRD v0.6 · 原型 v{version} · 2026-11-26
            </p>
            <p className="document-status">状态：需求评审稿</p>
            <div className="document-actions">
              <a href={originalUrl} download="PRD_v0.6_需求评审稿.md">
                下载 Markdown
              </a>
              <a href="./documents/PRD_v0.6_需求评审稿.docx" download>
                下载 Word
              </a>
              <a href="./documents/PRD_v0.6_需求评审稿.pdf" download>
                下载 PDF
              </a>
              <button onClick={() => window.print()}>打印完整文档</button>
            </div>
          </header>
          <article className="prd-body" aria-label="PRD v0.6 需求评审稿正文">
            {sections.map((s) => (
              <section
                key={s.id}
                id={`section-${s.id}`}
                data-prd-section={s.id}
                tabIndex={-1}
              >
                <div className="original-section">
                  <PrdSection body={s.body} title={s.title} />
                </div>
                {flows[s.id] && (
                  <div className="section-prototype">
                    <span>{flows[s.id]}</span>
                    <Link to={`/demo?from=${s.id}`}>体验对应流程 ↗</Link>
                  </div>
                )}
              </section>
            ))}
          </article>
        </div>
      </main>
    </div>
  );
}
