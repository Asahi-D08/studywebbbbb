import type { TopicNotes } from "@/content/types";
import { Callout, Code, Def } from "@/components/notes/blocks";

const notes: TopicNotes = {
  summary: {
    zh: "B4 抽象数据类型为 HL 专属章节，涵盖链表（节点结构、单/双/循环链表与指针插入删除）、二叉搜索树（BST 与三种遍历）、集合与哈希表（哈希函数与冲突处理），并在文末附带 Paper 2 考前终极自查清单。",
    en: "Abstract data types (B4) is HL-only and covers linked lists (node anatomy, singly/doubly/circular variants, pointer insert/delete), binary search trees (BSTs and traversals), sets and hash tables (hashing and collision resolution), ending with the Paper 2 final exam checklist.",
  },
  sections: [
    {
      id: "linked-lists",
      level: "both",
      title: { zh: "B4.1 链表：节点结构、类型与指针操作", en: "B4.1 Linked lists: nodes, flavours and pointer operations" },
      body: {
        zh: (
          <>
            <p>每个链表<strong>节点（Node）</strong>保存两样东西：当前数据 <code>data</code> + 指向下一节点的引用/指针 <code>next</code>。</p>
            <Code lang="java">{`class Node {
    int data;
    Node next;
    Node(int d) { data = d; next = null; }
}`}</Code>
            <Code lang="python">{`class Node:
    def __init__(self, d):
        self.data = d
        self.next = None`}</Code>
            <h3>三种常见链表</h3>
            <table>
              <thead>
                <tr>
                  <th>类型</th>
                  <th>结构与特点</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>单向链表（Singly linked）</strong></td>
                  <td>每个节点只指向 <code>next</code>，尾节点指向 <code>null</code> / <code>None</code>；内存最省，但只能单向遍历。</td>
                </tr>
                <tr>
                  <td><strong>双向链表（Doubly linked）</strong></td>
                  <td>每个节点同时保存 <code>prev</code> 和 <code>next</code>；支持双向遍历且已知节点时删除更方便，但多占一个指针内存。</td>
                </tr>
                <tr>
                  <td><strong>循环链表（Circular）</strong></td>
                  <td>尾节点指回 <code>head</code>，无 <code>null</code> 终点；适合轮询调度（Round Robin）与循环播放列表。</td>
                </tr>
              </tbody>
            </table>
            <h3>插入与删除（指针顺序是生命线）</h3>
            <Code lang="python">{`# 在节点 prev 之后插入 new_node —— 必须先连新节点的 next！
new_node.next = prev.next
prev.next = new_node

# 删除节点 prev 之后的那个节点
if prev.next is not None:
    prev.next = prev.next.next`}</Code>
            <Callout title="链表三大高频陷阱">
              <ul>
                <li><strong>先改 <code>prev.next</code> 再连 <code>new_node.next</code>：</strong>会直接丢掉后半截链表！口诀：<strong>先接后，再断前</strong>。</li>
                <li><strong>头节点（<code>head</code>）特判：</strong>在表头插入或删除第一个节点时，必须更新 <code>head</code> 指针本身。</li>
                <li><strong>空指针保护：</strong>访问 <code>.next</code> 前先判 <code>null</code> / <code>None</code>，避免空指针异常。</li>
              </ul>
            </Callout>
          </>
        ),
        en: (
          <>
            <p>Each linked-list <strong>node</strong> stores two things: its payload <code>data</code> and a reference/pointer <code>next</code> to the following node.</p>
            <Code lang="java">{`class Node {
    int data;
    Node next;
    Node(int d) { data = d; next = null; }
}`}</Code>
            <Code lang="python">{`class Node:
    def __init__(self, d):
        self.data = d
        self.next = None`}</Code>
            <h3>Three flavours to know</h3>
            <table>
              <thead>
                <tr>
                  <th>Type</th>
                  <th>Structure &amp; trade-offs</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>Singly linked</strong></td>
                  <td>Points forward via <code>next</code>; tail points to <code>null</code> / <code>None</code>. Lowest memory overhead, forward traversal only.</td>
                </tr>
                <tr>
                  <td><strong>Doubly linked</strong></td>
                  <td>Stores both <code>prev</code> and <code>next</code>; allows backward traversal and easier deletion, at extra pointer memory cost.</td>
                </tr>
                <tr>
                  <td><strong>Circular</strong></td>
                  <td>Tail points back to <code>head</code> with no <code>null</code> end; suits round-robin scheduling and cyclic buffers.</td>
                </tr>
              </tbody>
            </table>
            <h3>Insert and delete (pointer order matters!)</h3>
            <Code lang="python">{`# Insert new_node after prev — link new_node FIRST!
new_node.next = prev.next
prev.next = new_node

# Delete the node after prev
if prev.next is not None:
    prev.next = prev.next.next`}</Code>
            <Callout title="Three linked-list traps">
              <ul>
                <li><strong>Overwriting <code>prev.next</code> before setting <code>new_node.next</code></strong> orphans the rest of the list.</li>
                <li><strong>Head edge case:</strong> Inserting or deleting at the front requires updating <code>head</code> itself.</li>
                <li><strong>Null checks:</strong> Always guard against <code>null</code> / <code>None</code> before dereferencing <code>.next</code>.</li>
              </ul>
            </Callout>
          </>
        ),
      },
    },
    {
      id: "binary-search-trees",
      level: "both",
      title: { zh: "B4.2 二叉搜索树（BST）与三种遍历", en: "B4.2 Binary search trees (BSTs) and traversals" },
      body: {
        zh: (
          <>
            <Def term="Binary search tree (BST)">
              一种层级树形结构，每个节点最多有两个子节点（left / right），且满足：<strong>左子树所有节点值 &lt; 当前节点值 &lt; 右子树所有节点值</strong>。
            </Def>
            <p>平衡 BST 的查找和插入均为 <strong>O(log n)</strong>；若按有序顺序依次插入，树会退化成一条链表，最坏复杂度降为 <strong>O(n)</strong>。</p>
            <h3>三种深度优先遍历（均天然适合递归实现）</h3>
            <table>
              <thead>
                <tr>
                  <th>遍历方式</th>
                  <th>访问顺序</th>
                  <th>核心用途</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>中序遍历（In-order）</strong></td>
                  <td>左 → 根 → 右</td>
                  <td>在 BST 上直接输出<strong>从小到大的有序序列</strong>！</td>
                </tr>
                <tr>
                  <td><strong>前序遍历（Pre-order）</strong></td>
                  <td>根 → 左 → 右</td>
                  <td>复制整棵树的结构、序列化保存树。</td>
                </tr>
                <tr>
                  <td><strong>后序遍历（Post-order）</strong></td>
                  <td>左 → 右 → 根</td>
                  <td>删除/释放整棵树、计算表达式树（逆波兰式）。</td>
                </tr>
              </tbody>
            </table>
            <Code lang="python">{`def inorder(node):
    if node is None:        # base case
        return
    inorder(node.left)
    print(node.data)        # 放中间 = 中序（有序输出）
    inorder(node.right)`}</Code>
          </>
        ),
        en: (
          <>
            <Def term="Binary search tree (BST)">
              A hierarchical structure where each node has at most two children (left, right) and obeys <strong>left subtree values &lt; node value &lt; right subtree values</strong>.
            </Def>
            <p>A balanced BST searches and inserts in <strong>O(log n)</strong>; inserting already-sorted keys creates a skewed chain degrading to <strong>O(n)</strong>.</p>
            <h3>Three depth-first traversals</h3>
            <table>
              <thead>
                <tr>
                  <th>Traversal</th>
                  <th>Order</th>
                  <th>Key use</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>In-order</strong></td>
                  <td>Left → Root → Right</td>
                  <td>Outputs BST elements in <strong>ascending sorted order</strong>.</td>
                </tr>
                <tr>
                  <td><strong>Pre-order</strong></td>
                  <td>Root → Left → Right</td>
                  <td>Copying or serialising tree structure.</td>
                </tr>
                <tr>
                  <td><strong>Post-order</strong></td>
                  <td>Left → Right → Root</td>
                  <td>Deleting/freeing a tree bottom-up; postfix expression evaluation.</td>
                </tr>
              </tbody>
            </table>
            <Code lang="python">{`def inorder(node):
    if node is None:        # base case
        return
    inorder(node.left)
    print(node.data)        # middle = in-order (sorted)
    inorder(node.right)`}</Code>
          </>
        ),
      },
    },
    {
      id: "sets-hashing",
      level: "both",
      title: { zh: "B4.3 集合与哈希表", en: "B4.3 Sets and hash tables" },
      body: {
        zh: (
          <>
            <h3>集合（Set）</h3>
            <p><strong>集合</strong>是无序且<strong>不含重复元素</strong>的抽象数据类型。核心操作：添加（add）、删除（remove）、成员检测（contains / <code>in</code>）、并集（union ∪）、交集（intersection ∩）、差集（difference −）。</p>
            <h3>哈希表（Hash Table）与冲突解决</h3>
            <Def term="Hash table">
              通过<strong>哈希函数（hash function）</strong>将键（key）直接映射为数组下标（如 <code>index = key % table_size</code>），从而实现<strong>平均 O(1)</strong> 的查找、插入与删除。
            </Def>
            <ul>
              <li><strong>哈希冲突（Collision）：</strong>两个不同的键算出了同一个数组下标。</li>
              <li><strong>链地址法（Chaining）：</strong>每个槽位存放一个链表（或动态列表），冲突的元素挂在同一条链表上。</li>
              <li><strong>开放寻址法（Open addressing / 线性探测）：</strong>目标槽位被占时，按固定步长（如 +1）向后探测下一个空槽；注意删除时需放“墓碑标记（tombstone）”，避免截断后续查找链。</li>
              <li><strong>负载因子（Load factor = 元素数 / 槽位数）：</strong>越高冲突越多；负载过高时需扩容并重新哈希（rehashing），否则最坏情况退化到 <strong>O(n)</strong>。</li>
            </ul>
          </>
        ),
        en: (
          <>
            <h3>Sets</h3>
            <p>A <strong>set</strong> is an unordered collection containing <strong>no duplicates</strong>. Core operations: add, remove, membership test (<code>in</code>), union (∪), intersection (∩) and difference (−).</p>
            <h3>Hash tables and collisions</h3>
            <Def term="Hash table">
              Uses a <strong>hash function</strong> to map a key directly to an array index (e.g. <code>index = key % table_size</code>), giving <strong>average O(1)</strong> lookup, insert and delete.
            </Def>
            <ul>
              <li><strong>Collision:</strong> Two distinct keys hash to the same slot.</li>
              <li><strong>Chaining:</strong> Each slot holds a linked list (bucket) of all entries hashing to that index.</li>
              <li><strong>Open addressing (linear probing):</strong> Probes sequentially for the next free slot inside the array; deletions require a tombstone marker so lookup probes do not stop prematurely.</li>
              <li><strong>Load factor (items / slots):</strong> High load increases collisions and degrades worst-case lookup to <strong>O(n)</strong>; resolved by resizing and rehashing.</li>
            </ul>
          </>
        ),
      },
    },
    {
      id: "paper2-checklist",
      level: "both",
      title: { zh: "Paper 2 考前终极自查清单", en: "Paper 2 final exam checklist" },
      body: {
        zh: (
          <>
            <Callout title="进考场前最后核对这 9 条">
              <ol>
                <li>数组插入 = <strong>倒着循环往右移</strong>；删除 = <strong>正着循环往左移</strong>；别忘更新 <code>count</code>。</li>
                <li>二维数组按行统计时，累加器必须在<strong>外层循环内部</strong>重置。</li>
                <li>二分查找三要素：<strong>有序前提</strong>、<code>low &lt;= high</code>、边界更新 <code>mid ± 1</code>。</li>
                <li>排序记忆法：<strong>冒泡定尾，选择定头</strong>；平行数组必须同步交换。</li>
                <li>递归先写<strong>基线条件（base case）</strong>，再写收敛的递归步骤。</li>
                <li>文件读写：每行先 <code>strip()</code> / <code>trim()</code>；<code>w</code> 清空原文件，<code>a</code> 追加；记得关闭。</li>
                <li>OOP：属性 <code>private</code>、Java 构造器无返回类型、遍历对象数组先跳 <code>null</code>。</li>
                <li>链表插入：<strong>先连 <code>new_node.next</code>，再改 <code>prev.next</code></strong>；表头单独处理。</li>
                <li>整张 Paper 2 始终保持使用<strong>同一门语言</strong>（全 Python 或全 Java）。</li>
              </ol>
            </Callout>
          </>
        ),
        en: (
          <>
            <Callout title="9-point checklist before you sit Paper 2">
              <ol>
                <li>Array insert = <strong>loop backwards</strong>; delete = <strong>loop forwards</strong>; always update <code>count</code>.</li>
                <li>Reset 2D per-row accumulators <strong>inside</strong> the outer loop.</li>
                <li>Binary search: <strong>sorted precondition</strong>, <code>low &lt;= high</code>, update with <code>mid ± 1</code>.</li>
                <li><strong>Bubble fixes the tail, selection fixes the head</strong>; swap parallel arrays together.</li>
                <li>Recursion: write the <strong>base case</strong> first.</li>
                <li>File handling: <code>strip()</code> / <code>trim()</code> every line; <code>w</code> wipes, <code>a</code> appends; close handles.</li>
                <li>OOP: <code>private</code> attributes, no return type on Java constructors, skip <code>null</code> array slots.</li>
                <li>Linked lists: link <code>new_node.next</code> <strong>before</strong> changing <code>prev.next</code>; handle <code>head</code> specially.</li>
                <li>Answer the entire Paper 2 in <strong>one</strong> language only.</li>
              </ol>
            </Callout>
          </>
        ),
      },
    },
  ],
  sources: [
    {
      label: "IBO — Computer Science guide (first assessment May 2027), Theme B4 Abstract data types",
      href: "https://www.ibo.org/programmes/diploma-programme/curriculum/sciences/computer-science/",
    },
  ],
};

export default notes;
