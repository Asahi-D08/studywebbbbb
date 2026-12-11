import type { TopicNotes } from "@/content/types";
import { Callout, Def } from "@/components/notes/blocks";

const notes: TopicNotes = {
  summary: {
    zh: "计算思维是 Paper 2（新大纲 Theme B，2027 年首考）的起点与非编码题核心，涵盖 Paper 2 试卷结构、抽象/分解/算法思维/泛化四大思维方法、问题规格说明、流程图阅读与追踪表（Trace table）技巧，以及前测循环与后测循环的区分。",
    en: "Computational thinking opens Paper 2 (Theme B, first exams May 2027) and anchors non-coding questions: Paper 2 exam structure, the four computational thinking pillars, problem specifications, flowcharts, trace tables, and pre-test vs post-test loops.",
  },
  sections: [
    {
      id: "paper2-overview",
      level: "both",
      title: { zh: "Paper 2 试卷概览与高频考点", en: "Paper 2 at a glance and high-frequency topics" },
      body: {
        zh: (
          <>
            <table>
              <thead>
                <tr>
                  <th>项目</th>
                  <th>SL</th>
                  <th>HL</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>时长 / 满分</strong></td>
                  <td>1 小时 15 分钟 / 50 分</td>
                  <td>2 小时 / 80 分</td>
                </tr>
                <tr>
                  <td><strong>考查范围</strong></td>
                  <td>Theme B：B1 计算思维、B2 程序设计、B3.1 单类 OOP</td>
                  <td>全部 SL 内容 + B2.4.5 递归、B3.2 多类 OOP、B4 抽象数据类型</td>
                </tr>
                <tr>
                  <td><strong>编程语言</strong></td>
                  <td colSpan={2}>试卷分<strong>全 Java 版</strong>与<strong>全 Python 版</strong>两个版本；考生只选其中一门语言，整份卷子必须统一使用该语言作答。</td>
                </tr>
              </tbody>
            </table>
            <h3>历年高频考点（由旧大纲 Paper 1 Section B 2019–2025 迁移）</h3>
            <ol>
              <li><strong>一维数组 / 平行数组</strong>遍历、计数、条件填充 — 几乎每年 SL 必考。</li>
              <li><strong>二维数组</strong>（网格、矩阵、评分表）— 原 HL 每年必考，新大纲 <strong>SL 与 HL 均必考</strong>。</li>
              <li><strong>排序</strong>（冒泡 / 选择排序，包括保持平行数组同步交换）。</li>
              <li><strong>查找</strong>（线性查找、二分查找、成员判断）。</li>
              <li><strong>递归（HL）</strong>— 几乎每年必考；<strong>链表插入/删除（HL）</strong>高频出现。</li>
              <li><strong>字符串处理</strong>（切片、校验、反转）。</li>
              <li><strong>新大纲重点新增：</strong>文件读写（B2.5）与 OOP（B3）现为 Paper 2 核心内容。</li>
            </ol>
          </>
        ),
        en: (
          <>
            <table>
              <thead>
                <tr>
                  <th>Item</th>
                  <th>SL</th>
                  <th>HL</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>Duration / raw marks</strong></td>
                  <td>1 h 15 min / 50 marks</td>
                  <td>2 h / 80 marks</td>
                </tr>
                <tr>
                  <td><strong>Content</strong></td>
                  <td>Theme B: B1 computational thinking, B2 programming, B3.1 single-class OOP</td>
                  <td>All of SL + B2.4.5 recursion, B3.2 multi-class OOP, B4 abstract data types</td>
                </tr>
                <tr>
                  <td><strong>Language</strong></td>
                  <td colSpan={2}>Issued in an <strong>all-Java</strong> version and an <strong>all-Python</strong> version; candidates sit one version only and must stay in that single language throughout.</td>
                </tr>
              </tbody>
            </table>
            <h3>Most-tested topics (migrated from old Paper 1 Section B, 2019–2025)</h3>
            <ol>
              <li><strong>1D / parallel array</strong> traversal, counting and conditional fill — every SL year.</li>
              <li><strong>2D arrays</strong> (grids, matrices, score tables) — every HL year, <strong>now SL and HL</strong>.</li>
              <li><strong>Sorting</strong> (bubble / selection, keeping parallel arrays aligned).</li>
              <li><strong>Searching</strong> (linear, binary, membership).</li>
              <li><strong>Recursion (HL)</strong> — almost every year; <strong>linked-list insert/delete (HL)</strong> recurring.</li>
              <li><strong>Strings</strong> (slicing, validation, manipulation).</li>
              <li><strong>Core additions in new Paper 2:</strong> file handling (B2.5) and OOP (B3).</li>
            </ol>
          </>
        ),
      },
    },
    {
      id: "ct-pillars",
      level: "both",
      title: { zh: "B1.1 计算思维四大核心与问题规格", en: "B1.1 Four pillars and problem specification" },
      body: {
        zh: (
          <>
            <Def term="Abstraction（抽象）">
              隐藏无关细节，仅保留解决当前问题所必需的核心属性与行为（如地铁线路图忽略实际街道弯折，只保留站点与换乘关系）。
            </Def>
            <Def term="Decomposition（分解）">
              将复杂的大问题拆分为若干独立、易管理的小模块/子程序，便于分工开发、测试与复用。
            </Def>
            <Def term="Algorithmic thinking（算法思维）">
              设计清晰、无歧义、有限步骤的求解流程，明确输入如何转化为预期输出。
            </Def>
            <Def term="Generalisation（泛化 / 模式识别）">
              提炼不同问题间的共同规律，将某个具体解法推广为可复用于同类问题的通用算法或函数。
            </Def>
            <p>一份完整的<strong>问题规格说明（Problem specification）</strong>必须写清四项要素：<strong>输入（Inputs）</strong>、<strong>输出（Outputs）</strong>、<strong>处理过程（Processing）</strong>以及<strong>约束条件（Constraints）</strong>（如数据范围、时间/内存限制、异常边界）。</p>
          </>
        ),
        en: (
          <>
            <Def term="Abstraction">
              Filtering out irrelevant details and keeping only the essential attributes and behaviours needed to solve the problem (e.g. a metro map omits street geometry and keeps only stations and connections).
            </Def>
            <Def term="Decomposition">
              Breaking a complex problem into smaller, manageable sub-problems or modules that can be developed, tested and reused independently.
            </Def>
            <Def term="Algorithmic thinking">
              Formulating clear, unambiguous, finite step-by-step instructions that transform inputs into the required outputs.
            </Def>
            <Def term="Generalisation">
              Recognising patterns across problems and adapting a specific solution into a reusable general algorithm or subroutine.
            </Def>
            <p>A complete <strong>problem specification</strong> clearly defines four elements: <strong>inputs</strong>, <strong>outputs</strong>, <strong>processing</strong> and <strong>constraints</strong> (valid ranges, performance/memory limits, edge cases).</p>
          </>
        ),
      },
    },
    {
      id: "flowcharts-trace",
      level: "both",
      title: { zh: "流程图、追踪表与循环类型", en: "Flowcharts, trace tables and loop types" },
      body: {
        zh: (
          <>
            <h3>标准流程图符号</h3>
            <table>
              <thead>
                <tr>
                  <th>图形</th>
                  <th>含义</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>椭圆（Oval / Terminator）</strong></td>
                  <td>开始 / 结束（Start / End）</td>
                </tr>
                <tr>
                  <td><strong>平行四边形（Parallelogram）</strong></td>
                  <td>输入 / 输出（Input / Output）</td>
                </tr>
                <tr>
                  <td><strong>矩形（Rectangle）</strong></td>
                  <td>处理 / 赋值 / 计算（Process）</td>
                </tr>
                <tr>
                  <td><strong>菱形（Diamond）</strong></td>
                  <td>条件判断 / 分支（Decision — 标明 Yes/No 或 True/False 分支）</td>
                </tr>
              </tbody>
            </table>
            <h3>追踪表（Trace Table）画法</h3>
            <ul>
              <li>每个变量占一列（再加上一列 Output），每经过一次循环或关键赋值写一行。</li>
              <li>遇到菱形判断时，<strong>先根据当前变量值计算布尔结果</strong>，再决定走哪条分支。</li>
            </ul>
            <h3>前测循环 vs 后测循环</h3>
            <table>
              <thead>
                <tr>
                  <th>循环类型</th>
                  <th>判断时机</th>
                  <th>最少执行次数</th>
                  <th>典型用途</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><code>while…do</code></td>
                  <td>前测（Pre-test）— 先判断条件再进循环体</td>
                  <td><strong>0 次</strong>（条件一开始为假就跳过）</td>
                  <td>读取可能为空的列表或文件、二分查找</td>
                </tr>
                <tr>
                  <td><code>do…until</code> / <code>do…while</code></td>
                  <td>后测（Post-test）— 先跑一次循环体再判断</td>
                  <td><strong>至少 1 次</strong></td>
                  <td>菜单循环、输入校验（“重复直到输入合法”）</td>
                </tr>
              </tbody>
            </table>
            <Callout title="追踪表两大高频失分点">
              <ul>
                <li><strong>漏写最后一行的循环变量自增：</strong>即使下一次判断会退出循环，退出前的最后一次 <code>i = i + 1</code> 仍会发生，必须在追踪表末行体现。</li>
                <li><strong>混淆整数除法与小数除法：</strong>Python 中 <code>n // 10</code> 是整除（<code>n / 10</code> 返回 float）；Java 中两个 <code>int</code> 相除 <code>n / 10</code> 自动截断为整除！</li>
              </ul>
            </Callout>
          </>
        ),
        en: (
          <>
            <h3>Standard flowchart symbols</h3>
            <table>
              <thead>
                <tr>
                  <th>Shape</th>
                  <th>Meaning</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>Oval (Terminator)</strong></td>
                  <td>Start / End</td>
                </tr>
                <tr>
                  <td><strong>Parallelogram</strong></td>
                  <td>Input / Output</td>
                </tr>
                <tr>
                  <td><strong>Rectangle</strong></td>
                  <td>Process / calculation / assignment</td>
                </tr>
                <tr>
                  <td><strong>Diamond</strong></td>
                  <td>Decision (always label True/False or Yes/No branches)</td>
                </tr>
              </tbody>
            </table>
            <h3>How to build a trace table</h3>
            <ul>
              <li>Create one column per variable (plus an Output column) and one row per pass or state update.</li>
              <li>Evaluate the decision diamond using current values <strong>before</strong> choosing the next branch.</li>
            </ul>
            <h3>Pre-test vs post-test loops</h3>
            <table>
              <thead>
                <tr>
                  <th>Loop</th>
                  <th>Test position</th>
                  <th>Minimum runs</th>
                  <th>Best used for</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><code>while…do</code></td>
                  <td>Pre-test (checked before body)</td>
                  <td><strong>0 times</strong></td>
                  <td>Collections that may be empty, binary search, file reading</td>
                </tr>
                <tr>
                  <td><code>do…until</code> / <code>do…while</code></td>
                  <td>Post-test (checked after body)</td>
                  <td><strong>At least once</strong></td>
                  <td>Menus and input validation (“repeat until valid”)</td>
                </tr>
              </tbody>
            </table>
            <Callout title="Two classic trace-table slips">
              <ul>
                <li><strong>Forgetting the final increment:</strong> The loop counter still increments on the last pass before the condition turns false — record it in the final row.</li>
                <li><strong>Integer vs real division:</strong> Python uses <code>n // 10</code> for integer division (<code>/</code> gives a float); Java <code>n / 10</code> on two <code>int</code> values truncates to an integer.</li>
              </ul>
            </Callout>
          </>
        ),
      },
    },
  ],
  sources: [
    {
      label: "IBO — Computer Science guide (first assessment May 2027), Theme B1 Computational thinking",
      href: "https://www.ibo.org/programmes/diploma-programme/curriculum/sciences/computer-science/",
    },
  ],
};

export default notes;
