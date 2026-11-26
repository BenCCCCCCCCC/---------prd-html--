import { Link } from "react-router-dom";
import decisions from "../specs/portfolio-decisions.json";
import Demo from "./Demo";
import verification from "./generated/verification.json";
import { Icon, Section } from "./components";
type Decision = (typeof decisions.decisions)[number];
const labels: Record<string, string> = {
  selected: decisions.terminology.selectedLabel,
  rejected: decisions.terminology.rejectedLabel,
  deferred: decisions.terminology.deferredLabel,
};
export function DecisionCard({
  d,
  quick = false,
}: {
  d: Decision;
  quick?: boolean;
}) {
  const selected = d.options.find((o) => o.id === d.selectedOption)!;
  return (
    <article
      className={"decision " + (quick ? "quick" : "deep")}
      data-decision-id={d.id}
    >
      <div className="decision-meta">
        {d.id} <span>{d.title}</span>
      </div>
      <h3>{d.question}</h3>
      <div className="chosen">
        <span>采用 {selected.id}</span>
        <h4>{selected.label}</h4>
        <p>{selected.reason}</p>
      </div>
      <p className="criteria">判断标准 / {d.criteria.join(" · ")}</p>
      <p>
        <strong>代价</strong> {d.tradeoff}
      </p>
      <details>
        <summary>其他方案</summary>
        {d.options
          .filter((o) => o.id !== d.selectedOption)
          .map((o) => (
            <div className="alternative" key={o.id}>
              <span>
                {labels[o.status]} · 方案 {o.id}
              </span>
              <h4>{o.label}</h4>
              <p>{o.reason}</p>
            </div>
          ))}
      </details>
      <p className="validation">
        <strong>验证与调整条件</strong>
        <br />
        {d.validation}
      </p>
    </article>
  );
}
export default function Portfolio() {
  return (
    <>
      <header className="case-nav">
        <Link className="wordmark" to="/">
          <span className="brand-mark" aria-hidden="true">
            ◎
          </span>
          推荐，听你调整<span className="beta">LOCAL BETA</span>
        </Link>
        <nav aria-label="案例导航">
          <a href="#/overview#case">Case</a>
          <Link to="/demo">Demo</Link>
          <a href="#/overview#evidence">Evidence</a>
          <a href="#/overview#reflection">Reflection</a>
        </nav>
        <Link className="nav-cta" to="/demo">
          进入 Demo <Icon name="arrow" />
        </Link>
      </header>
      <main className="case-container">
        <section className="hero" id="case">
          <div className="hero-copy">
            <p className="eyebrow">网易云音乐 · 推荐体验优化</p>
            <h1>
              让推荐更符合
              <br />
              <span>此刻想听的音乐</span>
            </h1>
            <p className="hero-description">
              推荐不合适时，用户可以直接选择想听的方向、减少某类内容，或临时替别人放歌。
            </p>
            <p className="role">个人项目 · 需求分析与交互设计</p>
            <div className="hero-actions">
              <Link className="primary" to="/demo">
                体验交互原型 <Icon name="arrow" />
              </Link>
              <a className="secondary-link" href="#/overview#decisions">
                查看产品决策 ↓
              </a>
            </div>
            <p className="honesty">个人概念原型，使用本地模拟数据。</p>
            <div className="hero-index">
              <span>01 显式控制</span>
              <span>02 临时保护</span>
              <span>03 可撤销</span>
            </div>
          </div>
          <div className="hero-device">
            <div className="device-caption">
              <span>从一次听歌出发</span>
              <span>R03 + R04 ↙</span>
            </div>
            <Demo preview />
          </div>
        </section>
        <div className="evidence-strip">
          <div>
            <span>依据</span>产品观察与课程反馈
          </div>
          <div>
            <span>方案</span>在播放时调整推荐
          </div>
          <div>
            <span>待验证</span>设置用时与收听效果
          </div>
          <div>
            <span>原型</span>本地曲库与模拟排序
          </div>
        </div>
        <Section id="decisions" no="01" title="关键设计">
          <p className="section-intro">
            用户可以在播放时调整推荐，选择设置的保存期限，并撤销刚刚的操作。
          </p>
          <div className="decision-grid" data-testid="quick-decisions">
            {decisions.quickScanDecisionIds.map((id) => (
              <DecisionCard
                key={id}
                d={decisions.decisions.find((d) => d.id === id)!}
                quick
              />
            ))}
          </div>
        </Section>
        <Section id="evidence" no="02" title="用户问题与需求">
          <div className="evidence-flow">
            <article>
              <span>产品观察</span>
              <h3>入口分散，纠偏路径不连续</h3>
              <p>早期产品观察中，风格推荐、歌曲反馈和黑名单位于不同入口。</p>
            </article>
            <article>
              <span>可能原因</span>
              <h3>“找不到”与“调了无效”不同</h3>
              <p>分别观察用户能否找到设置，以及调整后能否听到想听的音乐。</p>
            </article>
            <article>
              <span>设计选择</span>
              <h3>先让意图可表达、可纠正</h3>
              <p>
                在播放页集中设置偏好。临时替人放歌时，可以单独打开临时收听。
              </p>
            </article>
          </div>
          <div className="two-column">
            <div>
              <h3>按收听习惯招募用户</h3>
              <p>记录过去 28 天从推荐开始播放的天数，再区分每次收听的时长。</p>
              <p>
                例如，每天只听十分钟的通勤者和偶尔连续听几小时的人，可能需要不同的纠偏方式。
              </p>
            </div>
            <div>
              <h3>四个测试情境</h3>
              <ul>
                <li>高频短时 × 精准偏好：调整是否比跳歌更费事？</li>
                <li>低频长时 × 熟练探索：能否覆盖本轮任务？</li>
                <li>存量用户 × 控制新手：能否复述范围与撤销？</li>
                <li>任意频率 × 临时共听：保护是否跨来源持续？</li>
              </ul>
            </div>
          </div>
        </Section>
        <Section id="industry" no="03" title="竞品分析与设计启发">
          <p className="section-intro">
            课程观察和 2026 年 9 月整理的公开资料提供了以下设计参考。
          </p>
          <div className="industry-list">
            <article>
              <span>SPOTIFY / 2026</span>
              <h3>Taste Profile Beta 与对象排除</h3>
              <p>
                Spotify
                在部分地区试验文字偏好设置，还允许按播放情境排除曲目或歌单对品味档案的影响。
              </p>
              <a href="https://support.spotify.com/nz/article/your-taste-profile/">
                [S06] Taste Profile
              </a>{" "}
              ·{" "}
              <a href="https://support.spotify.com/id-en/article/exclude-playlists-or-tracks-from-your-taste-profile/">
                [S07] 排除边界
              </a>
            </article>
            <article>
              <span>APPLE / LISTENING HISTORY</span>
              <h3>按场景选择是否使用收听历史</h3>
              <p>
                Apple Music
                的收听历史设置可以结合专注模式使用，给临时收听的场景切换提供了参考。
              </p>
              <a href="https://support.apple.com/en-in/guide/music/musf7da17c25/mac">
                [S08] Apple 支持
              </a>
            </article>
            <article>
              <span>NETEASE / 2026 RESEARCH</span>
              <h3>Melo / Muse Mix：生产实践的启发</h3>
              <p>
                Melo
                的自然语言推荐研究启发了原型的处理方式：先将描述对应到已有标签，再让用户核对和修正。
              </p>
              <a href="https://arxiv.org/abs/2607.23718">[S25] Melo 论文</a>
            </article>
          </div>
          <p className="source-note">
            行业资料整理于 2026 年 9 月。
            <a href="https://ir.netease.com/news-releases/news-release-details/netease-announces-second-quarter-and-interim-2026-unaudited">
              [S26] 公司公开信息
            </a>
          </p>
        </Section>
        <Section id="alternatives" no="04" title="方案取舍">
          <p className="section-intro">
            {decisions.terminology.designComparison}
            记录了各方案的理由、代价和重新考虑的条件。
          </p>
          <div className="deep-decisions" data-testid="deep-decisions">
            {decisions.decisions.map((d) => (
              <details key={d.id}>
                <summary>
                  {d.id} / {d.title}
                  <span>
                    {d.options.find((o) => o.id === d.selectedOption)?.label}
                  </span>
                </summary>
                <DecisionCard d={d} />
              </details>
            ))}
          </div>
        </Section>
        <Section id="core" no="05" title="设置期限与临时收听">
          <div className="scope-matrix">
            {[
              [
                "仅本次",
                "关闭",
                "显式调整只在会话中；普通听歌仍可参与长期学习。",
              ],
              [
                "仅本次",
                "开启",
                "显式调整只在会话中；普通播放、时长和跳过隔离。",
              ],
              ["长期偏好", "关闭", "本轮明确差异长期保存；普通听歌照常处理。"],
              ["长期偏好", "开启", "明确差异长期保存；普通收听仍受到保护。"],
            ].map(([scope, isolation, text]) => (
              <article key={scope + isolation}>
                <span>
                  {scope} × 临时收听{isolation}
                </span>
                <p>{text}</p>
              </article>
            ))}
          </div>
          <div className="two-column">
            <div>
              <h3>保存设置与刷新推荐</h3>
              <p>
                用户确认 → 偏好层校验版本与字段 → 应用设置 →
                推荐侧刷新对应版本。刷新失败会单独提示，旧响应不会覆盖新设置；撤销只恢复相关字段。
              </p>
              <p>
                少推是软降权，仍可能出现；黑名单是强约束，首版只读。R03
                不重排搜索或手动歌单。
              </p>
            </div>
            <div>
              <h3>提醒到期，保护仍然继续</h3>
              <p>
                暂停且 30 分钟无收听，或达到 4
                小时时，本次偏好结束。临时收听会提醒用户，直到选择续期或关闭。
              </p>
              <p>
                收藏照常保存。关闭临时收听后，只有新的普通收听参与长期推荐。
              </p>
            </div>
          </div>
          <Link className="secondary-link" to="/demo">
            在 Demo 中验证四种组合 <Icon name="arrow" />
          </Link>
        </Section>
        <Section id="ai" no="06" title="用一句话调整推荐">
          <p className="section-intro">
            原型使用本地规则生成建议。用户可修改建议，也可随时回到手动设置。
          </p>
          <ol className="pipeline">
            {[
              "描述想听或少听的音乐",
              "预览识别出的设置",
              "检查标签与设置冲突",
              "添加到本次设置",
              "确认后生效",
            ].map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ol>
          <p>
            遇到歧义时请用户确认，保存期限和临时收听由用户手动选择。解析器使用
            40 条合成用例和 6 条异常输出来检查规则。
          </p>
        </Section>
        <Section id="validation" no="07" title="验证计划">
          <div className="validation-status">
            <div>
              <span>原型状态</span>
              <strong>可在本地体验</strong>
            </div>
            <div>
              <span>早期原型回归</span>
              <strong>
                {verification.unitPassed} 单元 / {verification.e2ePassed}{" "}
                浏览器用例通过
              </strong>
            </div>
            <div>
              <span>真人与线上实验</span>
              <strong>尚未完成</strong>
            </div>
          </div>
          <h3>需要验证的问题</h3>
          <div className="risk-grid">
            {[
              [
                "Value",
                "是否值得用户花时间？",
                "原型可检验理解和意愿，不能证明需求发生率或留存。",
              ],
              [
                "Usability",
                "能否找到、理解、撤销？",
                "先测试入口、范围与少推/屏蔽区分，再检查任务失败。",
              ],
              [
                "Feasibility",
                "状态与事件能否一致？",
                "检查重复提交、收听时长分段和失败重试。",
              ],
              [
                "Viability",
                "控制会否损害长期体验？",
                "监测多样性、总收听与投入；比较调整前后的长期体验。",
              ],
            ].map(([label, q, text]) => (
              <article key={label}>
                <span>{label}</span>
                <h4>{q}</h4>
                <p>{text}</p>
              </article>
            ))}
          </div>
          <h3>A/B 对照实验计划</h3>
          <ol className="gates">
            <li>检查埋点完整性、时间戳、assignment 与 exposure。</li>
            <li>验证分桶与随机化；SRM 异常先停止效果解读。</li>
            <li>先做 A/A 或最小事件链路验证。</li>
            <li>分层只用实验前特征，保留缺失与观察不足。</li>
            <li>对照主指标、推荐多样性和数据完整性，分母为零记 N/A。</li>
            <li>
              提前约定何时扩大、暂停或回退实验。发现隔离失效，立即停止错误写入。
            </li>
          </ol>
          <p>
            主指标按所有分组用户计算人均每日推荐有效收听时长，同时观察任务完成率。临时收听保护泄漏率必须为
            0。
          </p>
        </Section>
        <Section id="reflection" no="08" title="当前进展与下一步">
          <div className="two-column">
            <div>
              <h3>已完成</h3>
              <p>已完成需求文档、交互原型和本地规则回归。</p>
              <h3>待验证</h3>
              <p>
                真实需求强度、真人理解成本、真实模型泛化、线上效果及网易内部集成可行性。
              </p>
            </div>
            <div>
              <h3>下一步</h3>
              <p>
                计划邀请 8
                人完成找入口、调整和撤销等任务，记录用时，并请他们解释两种设置各自的作用。
              </p>
              <p>历史收听影响管理和手势入口将在后续评估。</p>
              <Link className="primary" to="/demo">
                打开交互原型 <Icon name="arrow" />
              </Link>
            </div>
          </div>
        </Section>
      </main>
      <footer className="case-footer">
        <span>推荐，听你调整 / 2026 · Concept Prototype</span>
        <p>个人概念设计，非网易云音乐官方项目。</p>
      </footer>
    </>
  );
}
