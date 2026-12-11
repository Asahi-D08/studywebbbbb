import type { TopicNotes } from "@/content/types";
import { Callout, Code, Def } from "@/components/notes/blocks";

const notes: TopicNotes = {
  summary: {
    zh: "B2 程序设计是 Paper 2 的绝对核心，全面覆盖变量与字符串、异常处理与调试、静态/动态数据结构（含数组手动插入删除、二维数组、栈与队列）、程序控制与函数传参、Big O 复杂度、搜索与排序算法、HL 递归以及文件读写，所有核心写法均提供 Python 与 Java 双语对照。",
    en: "Programming (B2) is the core of Paper 2, covering variables, strings, exceptions and debugging, static vs dynamic data structures (including manual array insert/delete, 2D arrays, stacks and queues), programming constructs, Big O complexity, searching and sorting, HL recursion and file handling — with side-by-side Python and Java patterns.",
  },
  sections: [
    {
      id: "variables-strings-exceptions",
      level: "both",
      title: { zh: "B2.1 变量、字符串、异常与调试", en: "B2.1 Variables, strings, exceptions and debugging" },
      body: {
        zh: (
          <>
            <h3>变量与数据类型（B2.1.1）</h3>
            <table>
              <thead>
                <tr>
                  <th>项目</th>
                  <th>Java</th>
                  <th>Python</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>声明</td>
                  <td><code>int x = 5;</code>（静态类型，必须声明）</td>
                  <td><code>x = 5</code>（动态类型）</td>
                </tr>
                <tr>
                  <td>常见类型</td>
                  <td><code>int</code>, <code>double</code>, <code>boolean</code>, <code>char</code>, <code>String</code></td>
                  <td><code>int</code>, <code>float</code>, <code>bool</code>, <code>str</code></td>
                </tr>
                <tr>
                  <td>常量</td>
                  <td><code>final int MAX = 10;</code></td>
                  <td>命名约定：<code>MAX = 10</code></td>
                </tr>
              </tbody>
            </table>
            <ul>
              <li><strong>作用域（Scope）：</strong>局部变量仅在子程序内存在；若局部变量与全局变量同名，会<strong>遮蔽（shadow）</strong>全局变量——经典追踪表陷阱。</li>
              <li><strong>字符串拼接：</strong>Java 中 <code>name + &quot; &quot; + age</code> 自动转换；Python 必须写 <code>name + &quot; &quot; + str(age)</code>，否则报 <code>TypeError</code>。</li>
            </ul>
            <h3>字符串操作（B2.1.2）</h3>
            <table>
              <thead>
                <tr>
                  <th>操作</th>
                  <th>Python</th>
                  <th>Java</th>
                </tr>
              </thead>
              <tbody>
                <tr><td>切片（索引 2,3,4）</td><td><code>s[2:5]</code>（右边界不含）</td><td><code>s.substring(2, 5)</code></td></tr>
                <tr><td>长度</td><td><code>len(s)</code></td><td><code>s.length()</code></td></tr>
                <tr><td>单字符</td><td><code>s[0]</code></td><td><code>s.charAt(0)</code></td></tr>
                <tr><td>查找（不存在返回 −1）</td><td><code>s.find(&quot;x&quot;)</code></td><td><code>s.indexOf(&quot;x&quot;)</code></td></tr>
                <tr><td>反转</td><td><code>s[::-1]</code></td><td><code>new StringBuilder(s).reverse()</code></td></tr>
                <tr><td>大写 / 去空白</td><td><code>s.upper()</code> / <code>s.strip()</code></td><td><code>s.toUpperCase()</code> / <code>s.trim()</code></td></tr>
              </tbody>
            </table>
            <p><strong>陷阱：</strong>切片右端不包含；Java 的 <code>String</code> 是<strong>不可变的（immutable）</strong>，调用 <code>s.replace(...)</code> 必须把返回值重新赋回给变量。</p>
            <h3>异常处理（B2.1.3）与调试（B2.1.4）</h3>
            <Code lang="python">{`try:
    n = int(input("Number: "))
except ValueError:
    print("Not an integer")`}</Code>
            <Code lang="java">{`try {
    int n = Integer.parseInt(scanner.nextLine());
} catch (NumberFormatException e) {
    System.out.println("Not an integer");
}`}</Code>
            <ul>
              <li><strong>口诀：</strong><code>try</code> = 高风险代码，<code>except/catch</code> = 异常恢复，<code>finally</code> = 无论是否出错都执行。</li>
              <li>常见异常：除零 → <code>ZeroDivisionError</code> / <code>ArithmeticException</code>；越界 → <code>IndexError</code> / <code>IndexOutOfBoundsException</code>。</li>
              <li><strong>调试手段：</strong>追踪表、断点与单步执行、打印中间值、<strong>边界测试用例</strong>（空列表、单元素、已满列表）。</li>
            </ul>
          </>
        ),
        en: (
          <>
            <h3>Variables and data types (B2.1.1)</h3>
            <table>
              <thead>
                <tr>
                  <th>Feature</th>
                  <th>Java</th>
                  <th>Python</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Declaration</td>
                  <td><code>int x = 5;</code> (static typing, mandatory)</td>
                  <td><code>x = 5</code> (dynamic typing)</td>
                </tr>
                <tr>
                  <td>Common types</td>
                  <td><code>int</code>, <code>double</code>, <code>boolean</code>, <code>char</code>, <code>String</code></td>
                  <td><code>int</code>, <code>float</code>, <code>bool</code>, <code>str</code></td>
                </tr>
                <tr>
                  <td>Constant</td>
                  <td><code>final int MAX = 10;</code></td>
                  <td>Convention: <code>MAX = 10</code></td>
                </tr>
              </tbody>
            </table>
            <ul>
              <li><strong>Scope:</strong> A local variable exists only inside its subroutine; a local with the same name <strong>shadows</strong> the global (classic trace-table trap).</li>
              <li><strong>Concatenation:</strong> Java <code>name + &quot; &quot; + age</code> auto-converts; Python requires <code>str(age)</code> or raises <code>TypeError</code>.</li>
            </ul>
            <h3>Substrings and string methods (B2.1.2)</h3>
            <table>
              <thead>
                <tr>
                  <th>Task</th>
                  <th>Python</th>
                  <th>Java</th>
                </tr>
              </thead>
              <tbody>
                <tr><td>Slice (indices 2,3,4)</td><td><code>s[2:5]</code> (right end excluded)</td><td><code>s.substring(2, 5)</code></td></tr>
                <tr><td>Length</td><td><code>len(s)</code></td><td><code>s.length()</code></td></tr>
                <tr><td>One char</td><td><code>s[0]</code></td><td><code>s.charAt(0)</code></td></tr>
                <tr><td>Find (−1 if absent)</td><td><code>s.find(&quot;x&quot;)</code></td><td><code>s.indexOf(&quot;x&quot;)</code></td></tr>
                <tr><td>Reverse</td><td><code>s[::-1]</code></td><td><code>new StringBuilder(s).reverse()</code></td></tr>
                <tr><td>Upper / trim</td><td><code>s.upper()</code> / <code>s.strip()</code></td><td><code>s.toUpperCase()</code> / <code>s.trim()</code></td></tr>
              </tbody>
            </table>
            <p><strong>Traps:</strong> Slice end index is excluded; Java <code>String</code> is <strong>immutable</strong> — <code>s.replace(...)</code> returns a new string that must be reassigned.</p>
            <h3>Exceptions (B2.1.3) and debugging (B2.1.4)</h3>
            <Code lang="python">{`try:
    n = int(input("Number: "))
except ValueError:
    print("Not an integer")`}</Code>
            <Code lang="java">{`try {
    int n = Integer.parseInt(scanner.nextLine());
} catch (NumberFormatException e) {
    System.out.println("Not an integer");
}`}</Code>
            <ul>
              <li><strong>Mnemonic:</strong> <code>try</code> = risk, <code>except/catch</code> = recovery, <code>finally</code> = always runs.</li>
              <li>Divide-by-zero → <code>ZeroDivisionError</code> / <code>ArithmeticException</code>; bad index → <code>IndexError</code> / <code>IndexOutOfBoundsException</code>.</li>
              <li><strong>Debugging:</strong> Trace tables, breakpoints/stepping, print statements and <strong>boundary test cases</strong> (empty, single item, full collection).</li>
            </ul>
          </>
        ),
      },
    },
    {
      id: "data-structures",
      level: "both",
      title: { zh: "B2.2 数据结构：数组、手动移位、二维数组、栈与队列", en: "B2.2 Data structures: arrays, shifting, 2D arrays, stacks and queues" },
      body: {
        zh: (
          <>
            <h3>静态 vs 动态数据结构（B2.2.1）</h3>
            <table>
              <thead>
                <tr>
                  <th>对比项</th>
                  <th>静态（Java <code>int[]</code>、Python tuple）</th>
                  <th>动态（Java <code>ArrayList</code>、Python <code>list</code>）</th>
                </tr>
              </thead>
              <tbody>
                <tr><td>大小</td><td>创建时固定</td><td>可动态增长或缩小</td></tr>
                <tr><td>插入 / 删除</td><td>需手动移位；可能溢出（overflow）/ 下溢</td><td>内置方法自动处理</td></tr>
                <tr><td>访问速度</td><td>快（按索引直接寻址）</td><td>略慢</td></tr>
                <tr><td>内存</td><td>预分配可能浪费空间</td><td>按需分配，有一定额外开销</td></tr>
              </tbody>
            </table>
            <p><strong>最大语言差异：</strong>Python <code>list</code> 是动态的，Java 普通数组是静态的。下标均为 <code>0 … size−1</code>；长度写法：Java 数组 <code>arr.length</code>，<code>ArrayList</code> 用 <code>size()</code>，Python 用 <code>len()</code>。</p>
            <h3>★ 数组插入、删除与移动（新大纲核心盲区）</h3>
            <p><strong>口诀：插入往右移（倒着循环），删除往左移（正着循环），永远别忘更新 <code>count</code>！</strong></p>
            <Code lang="java">{`// 在部分填充数组 arr[0..count-1] 的 pos 位置插入 value
for (int i = count; i > pos; i--) {   // 倒着循环，向右移位
    arr[i] = arr[i - 1];
}
arr[pos] = value;
count++;                              // 别忘更新计数器

// 删除 pos 位置元素
for (int i = pos; i < count - 1; i++) {  // 正着循环，向左移位
    arr[i] = arr[i + 1];
}
count--;`}</Code>
            <Code lang="python">{`# Python 内置写法（除非题目明确要求手动移位）
lst.insert(pos, value)   # 按索引插入，右侧自动右移
lst.append(value)        # 末尾追加
lst.remove(value)        # 按“值”删除第一个匹配项（不存在抛 ValueError）
del lst[pos]             # 按“索引”删除
popped = lst.pop(pos)    # 按“索引”删除并返回该元素`}</Code>
            <Callout title="四大经典错误与复杂度对比">
              <ol>
                <li>Java 插入循环正着写 → <code>pos</code> 之后每个格子都被覆盖成 <code>arr[pos]</code>。</li>
                <li>忘记更新 <code>count</code>，或插入前未检查 <code>count == arr.length</code>（溢出）。</li>
                <li>题目给的是<strong>下标位置</strong>，却用了 Python 的 <code>remove(x)</code>（按值删除）。</li>
                <li>“移到最前面（move to front）” = 删除 + 插入，<strong>不是</strong>重新排序。</li>
              </ol>
              <p><strong>评价题标准对比：</strong>数组插入/删除平均移动 n/2 个元素 → <strong>O(n)</strong>；链表在已知位置后只需修改指针 → <strong>O(1)</strong>（但找到该位置本身仍是 O(n)）。</p>
            </Callout>
            <h3>二维数组（B2.2.2 — 现为 SL 与 HL 共同必考）</h3>
            <ul>
              <li>嵌套循环遍历：<code>for r … for c …</code>。Java：<code>grid[r][c]</code>、行数 <code>grid.length</code>、列数 <code>grid[0].length</code>；Python：<code>grid[r][c]</code>、<code>len(grid)</code>、<code>len(grid[0])</code>。</li>
              <li>高频题型：<strong>按行求最值/均值</strong>（累加器必须定义/重置在<strong>外层循环内部</strong>，防止跨行污染）、<strong>转置矩阵</strong>（仅在 <code>r &lt; c</code> 时交换，避免换两次复原）、<strong>频次统计</strong>（<code>count[grid[r][c]] += 1</code>）、<strong>主对角线</strong>（<code>r == c</code>）。</li>
            </ul>
            <h3>栈与队列（B2.2.3–4）</h3>
            <ul>
              <li><strong>栈（Stack）= LIFO（后进先出）：</strong><code>push</code> / <code>pop</code> / <code>peek</code> / <code>isEmpty</code>。对空栈 pop 为下溢（underflow）。Python 列表可直接当栈用（<code>append</code> / <code>pop()</code>）。</li>
              <li><strong>队列（Queue）= FIFO（先进先出）：</strong><code>enqueue</code> / <code>dequeue</code> / <code>isEmpty</code>。Python 可用 <code>q.pop(0)</code>（或 <code>q = q[1:]</code>）。</li>
              <li>状态快照题：<strong>每执行一步操作就画一次当前内容</strong>，切忌心算跳步。</li>
            </ul>
          </>
        ),
        en: (
          <>
            <h3>Static vs dynamic structures (B2.2.1)</h3>
            <table>
              <thead>
                <tr>
                  <th>Aspect</th>
                  <th>Static (Java <code>int[]</code>, Python tuple)</th>
                  <th>Dynamic (Java <code>ArrayList</code>, Python <code>list</code>)</th>
                </tr>
              </thead>
              <tbody>
                <tr><td>Size</td><td>Fixed at creation</td><td>Grows / shrinks</td></tr>
                <tr><td>Insert / delete</td><td>Manual shifting; overflow/underflow possible</td><td>Built-in methods handle resizing</td></tr>
                <tr><td>Access speed</td><td>Fast (direct index access)</td><td>Slightly slower</td></tr>
                <tr><td>Memory</td><td>May waste pre-allocated space</td><td>On demand, some overhead</td></tr>
              </tbody>
            </table>
            <p><strong>Key language difference:</strong> Python lists are dynamic; plain Java arrays are static. Indexes run <code>0 … size−1</code>; length is <code>arr.length</code> (Java array), <code>size()</code> (<code>ArrayList</code>) or <code>len()</code> (Python).</p>
            <h3>★ Insert, delete and move (new-syllabus blind spot)</h3>
            <p><strong>Mnemonic: insert shifts RIGHT (loop backwards); delete shifts LEFT (loop forwards); always update <code>count</code>.</strong></p>
            <Code lang="java">{`// Partially filled array arr[0..count-1]: INSERT value at pos
for (int i = count; i > pos; i--) {   // shift right, back to front
    arr[i] = arr[i - 1];
}
arr[pos] = value;
count++;                              // never forget the counter

// DELETE at pos
for (int i = pos; i < count - 1; i++) {  // shift left, front to back
    arr[i] = arr[i + 1];
}
count--;`}</Code>
            <Code lang="python">{`# Python built-ins (allowed unless manual shifting is demanded)
lst.insert(pos, value)   # inserts at index; shifts right automatically
lst.append(value)        # insert at end
lst.remove(value)        # deletes FIRST match BY VALUE (ValueError if absent)
del lst[pos]             # delete BY INDEX
popped = lst.pop(pos)    # delete by index and return item`}</Code>
            <Callout title="Four classic errors & complexity comparison">
              <ol>
                <li>Running the Java insert loop front-to-back → every cell becomes a copy of <code>arr[pos]</code>.</li>
                <li>Forgetting to update <code>count</code> or failing to guard against <code>count == arr.length</code> (overflow).</li>
                <li>Calling Python <code>remove(x)</code> when the question gives an index position.</li>
                <li>Treating “move to front” as a re-sort instead of delete + insert.</li>
              </ol>
              <p><strong>Evaluate comparison:</strong> array insert/delete moves ~n/2 elements → <strong>O(n)</strong>; a linked list re-links pointers in <strong>O(1)</strong> once the position is known (finding the position is still O(n)).</p>
            </Callout>
            <h3>Two-dimensional arrays (B2.2.2 — now SL and HL)</h3>
            <ul>
              <li>Nested traversal: <code>for r … for c …</code>. Java: <code>grid[r][c]</code>, rows <code>grid.length</code>, cols <code>grid[0].length</code>; Python: <code>len(grid)</code>, <code>len(grid[0])</code>.</li>
              <li>Recurring tasks: <strong>per-row max/min/average</strong> (reset accumulator inside the <strong>outer</strong> loop so rows never contaminate each other), <strong>transpose</strong> (swap only when <code>r &lt; c</code>), <strong>frequency count</strong> (<code>count[grid[r][c]] += 1</code>), <strong>main diagonal</strong> (<code>r == c</code>).</li>
            </ul>
            <h3>Stacks and queues (B2.2.3–4)</h3>
            <ul>
              <li><strong>Stack = LIFO:</strong> <code>push</code>, <code>pop</code>, <code>peek</code>, <code>isEmpty</code>; popping an empty stack = underflow. Python list stack: <code>append</code> / <code>pop()</code>.</li>
              <li><strong>Queue = FIFO:</strong> <code>enqueue</code>, <code>dequeue</code>, <code>isEmpty</code>. Python list queue: <code>q.pop(0)</code> (or <code>q = q[1:]</code>).</li>
              <li>On snapshot questions, draw the structure after every single operation.</li>
            </ul>
          </>
        ),
      },
    },
    {
      id: "constructs-functions",
      level: "both",
      title: { zh: "B2.3 程序结构与函数", en: "B2.3 Programming constructs and functions" },
      body: {
        zh: (
          <>
            <ul>
              <li><strong>三大结构：</strong>顺序、选择（Python <code>if / elif / else</code>；Java <code>if / else if / else</code>）、循环（<code>for</code> 计数循环；<code>while</code> 条件循环）。</li>
              <li><code>do-while</code> 仅存在于 Java；Python 等价写法为 <code>while True: ... if condition: break</code>。</li>
              <li><strong>函数定义：</strong>Python 用 <code>def f(x): return ...</code>；Java 必须声明返回类型与参数类型：<code>public static int f(int x) &#123; return ...; &#125;</code>。</li>
              <li><strong>传参陷阱：</strong>数组/列表按引用传递（pass by reference），函数内部对列表元素的修改会直接影响调用者——追踪表常见考法。</li>
              <li><strong>边界纪律：</strong>严格区分 <code>&lt;</code> 与 <code>&lt;=</code>；防范空集合与除零。</li>
            </ul>
          </>
        ),
        en: (
          <>
            <ul>
              <li><strong>Three constructs:</strong> Sequence, selection (Python <code>if / elif / else</code>; Java <code>if / else if / else</code>) and iteration (<code>for</code> counted, <code>while</code> condition-controlled).</li>
              <li><code>do-while</code> exists only in Java; Python simulates it with <code>while True: ... if condition: break</code>.</li>
              <li><strong>Functions:</strong> Python <code>def f(x): return ...</code>; Java requires explicit types: <code>public static int f(int x) &#123; return ...; &#125;</code>.</li>
              <li><strong>Pass-by-reference trap:</strong> Arrays and lists are passed by reference — in-place edits inside a function persist for the caller.</li>
              <li><strong>Boundary discipline:</strong> Watch <code>&lt;</code> vs <code>&lt;=</code>, empty collections and division by zero.</li>
            </ul>
          </>
        ),
      },
    },
    {
      id: "efficiency-search-sort",
      level: "both",
      title: { zh: "B2.4 算法效率（Big O）、查找与排序", en: "B2.4 Efficiency (Big O), searching and sorting" },
      body: {
        zh: (
          <>
            <h3>Big O 复杂度速查表（B2.4.1）</h3>
            <table>
              <thead>
                <tr>
                  <th>算法</th>
                  <th>最好</th>
                  <th>平均</th>
                  <th>最坏</th>
                  <th>空间</th>
                </tr>
              </thead>
              <tbody>
                <tr><td>线性查找（Linear search）</td><td>O(1)</td><td>O(n)</td><td>O(n)</td><td>O(1)</td></tr>
                <tr><td>二分查找（Binary search）</td><td>O(1)</td><td>O(log n)</td><td>O(log n)</td><td>O(1)</td></tr>
                <tr><td>冒泡排序（Bubble sort）</td><td>O(n)（带 swapped 标志）</td><td>O(n²)</td><td>O(n²)</td><td>O(1)</td></tr>
                <tr><td>选择排序（Selection sort）</td><td>O(n²)</td><td>O(n²)</td><td>O(n²)</td><td>O(1)</td></tr>
                <tr><td>数组插入 / 删除</td><td>O(1)（末尾）</td><td>O(n)</td><td>O(n)</td><td>O(1)</td></tr>
                <tr><td>链表插入 / 删除（已知位置）</td><td>O(1)</td><td>O(1)</td><td>O(1)</td><td>O(1)</td></tr>
              </tbody>
            </table>
            <h3>二分查找（B2.4.2）</h3>
            <p><strong>前提条件：数组必须有序（sorted）</strong>——评价题万能得分点。</p>
            <Code lang="python">{`def binary_search(arr, key):
    low, high = 0, len(arr) - 1
    while low <= high:           # 必须是 <=
        mid = (low + high) // 2
        if arr[mid] == key:
            return mid
        elif arr[mid] < key:
            low = mid + 1
        else:
            high = mid - 1
    return -1`}</Code>
            <p>Java 写法只需将 <code>{"//"}</code> 改为 <code>/</code>、<code>len(arr)</code> 改为 <code>arr.length</code>。<strong>两大经典 bug：</strong>写 <code>low &lt; high</code> 会漏检最后一个元素；写 <code>low = mid</code> 或 <code>high = mid</code> 会死循环。</p>
            <h3>冒泡排序 vs 选择排序（B2.4.3）</h3>
            <ul>
              <li><strong>冒泡排序（Bubble sort）：</strong>相邻元素两两比较交换；每趟把剩余最大值“冒泡”到末尾；最多 n(n−1)/2 次比较。排平行数组时（如姓名 + 成绩），<strong>两个数组必须同步交换</strong>。</li>
              <li><strong>选择排序（Selection sort）：</strong>每趟扫描剩余区间找到最值，与当前头部交换；无论初始顺序如何，总是恰好 n−1 次交换。</li>
              <li><strong>记忆口诀：</strong><strong>冒泡定尾，选择定头</strong>——做“第 k 趟结束后的数组状态”题时用它快速验算！</li>
            </ul>
          </>
        ),
        en: (
          <>
            <h3>Big O summary (B2.4.1)</h3>
            <table>
              <thead>
                <tr>
                  <th>Algorithm</th>
                  <th>Best</th>
                  <th>Average</th>
                  <th>Worst</th>
                  <th>Space</th>
                </tr>
              </thead>
              <tbody>
                <tr><td>Linear search</td><td>O(1)</td><td>O(n)</td><td>O(n)</td><td>O(1)</td></tr>
                <tr><td>Binary search</td><td>O(1)</td><td>O(log n)</td><td>O(log n)</td><td>O(1)</td></tr>
                <tr><td>Bubble sort</td><td>O(n) (with swapped flag)</td><td>O(n²)</td><td>O(n²)</td><td>O(1)</td></tr>
                <tr><td>Selection sort</td><td>O(n²)</td><td>O(n²)</td><td>O(n²)</td><td>O(1)</td></tr>
                <tr><td>Array insert / delete</td><td>O(1) at end</td><td>O(n)</td><td>O(n)</td><td>O(1)</td></tr>
                <tr><td>Linked list insert / delete (pos known)</td><td>O(1)</td><td>O(1)</td><td>O(1)</td><td>O(1)</td></tr>
              </tbody>
            </table>
            <h3>Binary search (B2.4.2)</h3>
            <p><strong>Precondition: the list must be sorted</strong> — universal mark-earner in evaluate questions.</p>
            <Code lang="python">{`def binary_search(arr, key):
    low, high = 0, len(arr) - 1
    while low <= high:           # must be <=
        mid = (low + high) // 2
        if arr[mid] == key:
            return mid
        elif arr[mid] < key:
            low = mid + 1
        else:
            high = mid - 1
    return -1`}</Code>
            <p>In Java, replace <code>{"//"}</code> with <code>/</code> and <code>len(arr)</code> with <code>arr.length</code>. <strong>Two classic bugs:</strong> <code>low &lt; high</code> skips the final candidate; <code>low = mid</code> or <code>high = mid</code> causes an infinite loop.</p>
            <h3>Bubble sort vs selection sort (B2.4.3)</h3>
            <ul>
              <li><strong>Bubble sort:</strong> Adjacent compare-and-swap; each pass fixes the largest remaining element at the end; n(n−1)/2 comparisons. On parallel arrays (names + marks), <strong>swap both arrays together</strong>.</li>
              <li><strong>Selection sort:</strong> Finds the minimum (or maximum) of the unsorted suffix and swaps it into the front; always performs exactly n−1 swaps.</li>
              <li><strong>Memory hook:</strong> <strong>bubble fixes the tail, selection fixes the head</strong> — ideal for checking “state after pass k” questions.</li>
            </ul>
          </>
        ),
      },
    },
    {
      id: "recursion",
      level: "hl",
      title: { zh: "B2.4.5 递归", en: "B2.4.5 Recursion" },
      body: {
        zh: (
          <>
            <Def term="Recursion">
              函数通过直接或间接调用自身，将原问题不断缩小为更小规模的同类子问题直至触及终止条件。
            </Def>
            <ul>
              <li><strong>两大必备部分：</strong><strong>基线条件（Base case）</strong>（停止递归）+ <strong>递归步骤（Recursive step）</strong>（朝基线条件收敛）。缺少基线条件会触发 <code>RecursionError</code>（Python）或 <code>StackOverflowError</code>（Java）。</li>
              <li><strong>手算追踪技巧：</strong>按缩进画出调用树（call tree）一路展开到基线条件，再从底向上逐层回代合并返回值。</li>
              <li><strong>权衡对比：</strong>递归代码简洁优雅（尤其适合树遍历、分治），但每次调用都在调用栈上压入一个栈帧（stack frame），消耗内存与时间；任何递归算法都可以改写为迭代（循环）。</li>
            </ul>
            <Code lang="python">{`def factorial(n):
    if n <= 1:                 # base case
        return 1
    return n * factorial(n - 1)  # recursive step`}</Code>
          </>
        ),
        en: (
          <>
            <Def term="Recursion">
              A subroutine that calls itself on a smaller instance of the same problem until a terminating condition is reached.
            </Def>
            <ul>
              <li><strong>Two mandatory parts:</strong> a <strong>base case</strong> (stopping condition) and a <strong>recursive step</strong> (progressing towards the base case). Missing the base case causes <code>RecursionError</code> (Python) or <code>StackOverflowError</code> (Java).</li>
              <li><strong>Hand tracing:</strong> Draw the indented call tree down to the base cases, then combine return values on the way back up.</li>
              <li><strong>Trade-off:</strong> Recursion is concise and natural for trees/divide-and-conquer, but every call consumes a stack frame. Every recursive solution can be rewritten iteratively.</li>
            </ul>
            <Code lang="python">{`def factorial(n):
    if n <= 1:                 # base case
        return 1
    return n * factorial(n - 1)  # recursive step`}</Code>
          </>
        ),
      },
    },
    {
      id: "file-handling",
      level: "both",
      title: { zh: "B2.5 文件读写（Paper 2 核心考点）", en: "B2.5 File handling (core Paper 2 topic)" },
      body: {
        zh: (
          <>
            <Code lang="python">{`# r 读取 / w 覆盖写入（会清空原文件！） / a 追加写入
with open("scores.txt", "r") as f:
    for line in f:
        name, score = line.strip().split(",")
        score = int(score)`}</Code>
            <Code lang="java">{`// true 表示追加模式（append）；false 或省略会覆盖原文件
PrintWriter pw = new PrintWriter(new FileWriter("scores.txt", true));
pw.println("Anna,88");
pw.close();   // 不关闭可能导致缓冲区数据未写入磁盘`}</Code>
            <Callout title="文件题必背四要点">
              <ul>
                <li>分清 <code>r</code>（读）、<code>w</code>（写并<strong>清空原文件</strong>）、<code>a</code>（末尾追加）。</li>
                <li>读出的每行末尾带换行符 <code>\n</code>，务必先 <code>strip()</code> / <code>trim()</code> 再切分或比较。</li>
                <li>用 Python 的 <code>with</code> 或 Java 的 <code>close()</code> 正确关闭文件释放资源。</li>
                <li>文件读出的数据都是字符串，数值字段必须用 <code>int()</code> / <code>Integer.parseInt()</code> 转换后再计算。</li>
              </ul>
            </Callout>
          </>
        ),
        en: (
          <>
            <Code lang="python">{`# r = read / w = write (wipes file!) / a = append
with open("scores.txt", "r") as f:
    for line in f:
        name, score = line.strip().split(",")
        score = int(score)`}</Code>
            <Code lang="java">{`// true = append mode; omitting it overwrites the file
PrintWriter pw = new PrintWriter(new FileWriter("scores.txt", true));
pw.println("Anna,88");
pw.close();   // without close(), buffered data may not reach disk`}</Code>
            <Callout title="Four file-handling must-knows">
              <ul>
                <li>Know <code>r</code> (read), <code>w</code> (write — <strong>wipes existing contents</strong>) and <code>a</code> (append).</li>
                <li>Call <code>strip()</code> / <code>trim()</code> on each line read to remove trailing <code>\n</code>.</li>
                <li>Always close files via Python <code>with</code> or Java <code>close()</code>.</li>
                <li>Convert numeric fields from text using <code>int()</code> / <code>Integer.parseInt()</code> before arithmetic.</li>
              </ul>
            </Callout>
          </>
        ),
      },
    },
  ],
  sources: [
    {
      label: "IBO — Computer Science guide (first assessment May 2027), Theme B2 Programming",
      href: "https://www.ibo.org/programmes/diploma-programme/curriculum/sciences/computer-science/",
    },
  ],
};

export default notes;
