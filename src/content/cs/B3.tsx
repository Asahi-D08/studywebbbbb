import type { TopicNotes } from "@/content/types";
import { Callout, Code, Def } from "@/components/notes/blocks";

const notes: TopicNotes = {
  summary: {
    zh: "面向对象编程（OOP）在 Paper 2 同时考查概念题与编写类/方法题。B3.1（SL 与 HL）聚焦单类设计、封装与信息隐藏、static 与实例成员及构造器模板；B3.2（HL 专属）深入继承、多态、抽象、组合与聚合以及经典设计模式。",
    en: "Object-oriented programming carries both concept and code-construction marks in Paper 2. B3.1 (SL & HL) covers single-class design, encapsulation, static vs instance members and constructor templates; B3.2 (HL only) covers inheritance, polymorphism, abstraction, composition vs aggregation and design patterns.",
  },
  sections: [
    {
      id: "single-class-oop",
      level: "both",
      title: { zh: "B3.1 单类 OOP、封装与类模板", en: "B3.1 Single-class OOP, encapsulation and templates" },
      body: {
        zh: (
          <>
            <ul>
              <li><strong>类（Class）</strong>是蓝图，<strong>对象（Object）</strong>是实例；<strong>属性（Attributes）</strong>存放数据，<strong>方法（Methods）</strong>定义行为。</li>
              <li><strong>实例化：</strong>Java <code>Student s = new Student(&quot;Anna&quot;, 88);</code>；Python <code>s = Student(&quot;Anna&quot;, 88)</code>（构造器为 <code>__init__</code>，实例属性通过 <code>self.</code> 访问）。</li>
              <li><strong><code>static</code> vs 实例成员（B3.1.3）：</strong><code>static</code> 成员属于整个类，所有对象共享同一份副本（如对象计数器）；实例成员每个对象各有一份。</li>
            </ul>
            <Def term="Encapsulation（封装 / 信息隐藏）">
              <strong>标准考场答法：</strong>将数据（设为 <code>private</code> 属性）与操作这些数据的方法绑定在一起，并限制外部直接访问，仅通过受控的 getter / setter 暴露接口；这样可以防止外部制造非法状态（例如把库存改成负数），且内部实现修改时不会破坏调用方代码。
            </Def>
            <Callout title="语言语法陷阱">
              <ul>
                <li><strong>Java 构造器没有返回类型：</strong><code>public Book(...)</code> 是构造器；写成 <code>public void Book(...)</code> 就变成了普通方法！</li>
                <li><strong>Python 实例方法：</strong>第一个参数永远是 <code>self</code>，双下划线前缀（如 <code>self.__mark</code>）表示私有属性约定。</li>
              </ul>
            </Callout>
            <h3>标准单类代码模板</h3>
            <Code lang="java">{`public class Student {
    private String name;
    private int mark;

    public Student(String name, int mark) {
        this.name = name;
        this.mark = mark;
    }

    public String getName() { return name; }
    public int getMark() { return mark; }

    public void setMark(int mark) {
        if (mark >= 0 && mark <= 100) {
            this.mark = mark;
        }
    }
}`}</Code>
            <Code lang="python">{`class Student:
    def __init__(self, name, mark):
        self.__name = name
        self.__mark = mark

    def get_name(self):
        return self.__name

    def get_mark(self):
        return self.__mark

    def set_mark(self, mark):
        if 0 <= mark <= 100:
            self.__mark = mark`}</Code>
          </>
        ),
        en: (
          <>
            <ul>
              <li>A <strong>class</strong> is the blueprint; an <strong>object</strong> is an instance. <strong>Attributes</strong> hold data; <strong>methods</strong> define behaviour.</li>
              <li><strong>Instantiation:</strong> Java <code>Student s = new Student(&quot;Anna&quot;, 88);</code> — Python <code>s = Student(&quot;Anna&quot;, 88)</code> (constructor <code>__init__</code>, attributes through <code>self.</code>).</li>
              <li><strong><code>static</code> vs instance (B3.1.3):</strong> <code>static</code> members belong to the class (one shared copy, e.g. an object counter); instance members exist once per object.</li>
            </ul>
            <Def term="Encapsulation (information hiding)">
              <strong>Model exam answer:</strong> Bundling data (as <code>private</code> attributes) with the methods that act on it and restricting direct external access through controlled getters/setters, so invalid states (e.g. negative stock) cannot be created from outside and internal implementation can change without breaking callers.
            </Def>
            <Callout title="Language traps">
              <ul>
                <li><strong>Java constructors have no return type:</strong> writing <code>public void Book(...)</code> turns it into a normal method!</li>
                <li><strong>Python instance methods</strong> must take <code>self</code> as their first parameter.</li>
              </ul>
            </Callout>
            <h3>Standard single-class templates</h3>
            <Code lang="java">{`public class Student {
    private String name;
    private int mark;

    public Student(String name, int mark) {
        this.name = name;
        this.mark = mark;
    }

    public String getName() { return name; }
    public int getMark() { return mark; }

    public void setMark(int mark) {
        if (mark >= 0 && mark <= 100) {
            this.mark = mark;
        }
    }
}`}</Code>
            <Code lang="python">{`class Student:
    def __init__(self, name, mark):
        self.__name = name
        self.__mark = mark

    def get_name(self):
        return self.__name

    def get_mark(self):
        return self.__mark

    def set_mark(self, mark):
        if 0 <= mark <= 100:
            self.__mark = mark`}</Code>
          </>
        ),
      },
    },
    {
      id: "multi-class-oop",
      level: "hl",
      title: { zh: "B3.2 多类 OOP、类间关系与设计模式", en: "B3.2 Multi-class OOP, relationships and design patterns" },
      body: {
        zh: (
          <>
            <table>
              <thead>
                <tr>
                  <th>核心概念</th>
                  <th>一句话定义 + 必背关键词</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>继承（Inheritance）</strong></td>
                  <td>子类复用父类的属性与方法（Java <code>extends</code> / Python <code>class Child(Parent)</code>，通过 <code>super</code> 调用父类）；核心优势 = <strong>代码复用（code reusability）</strong>与可扩展性（is-a 关系）。</td>
                </tr>
                <tr>
                  <td><strong>多态（Polymorphism）</strong></td>
                  <td>同一接口表现不同行为。重点考<strong>方法重写（overriding）</strong>（子类重新定义父类方法，如 <code>toString</code> / <code>__str__</code>）；Java 还支持<strong>方法重载（overloading）</strong>，Python 不支持——常见对比考点。</td>
                </tr>
                <tr>
                  <td><strong>抽象（Abstraction）</strong></td>
                  <td>只暴露必要接口、隐藏实现细节；<strong>抽象类（abstract class）不能直接实例化</strong>，强制子类实现指定抽象方法。</td>
                </tr>
                <tr>
                  <td><strong>组合 vs 聚合（Composition vs Aggregation）</strong></td>
                  <td>均为 has-a 关系：<strong>组合</strong>生命周期强绑定（House–Room，房子拆了房间不复存在）；<strong>聚合</strong>可独立存在（Class–Student，班级解散学生依然存在）。</td>
                </tr>
                <tr>
                  <td><strong>设计模式（B3.2.5）</strong></td>
                  <td><strong>Singleton</strong>（全局唯一实例，如日志/配置管理器）、<strong>Iterator</strong>（顺序遍历集合而隐藏内部结构）、<strong>Observer</strong>（发布—订阅事件通知）、<strong>Strategy</strong>（运行时可互换算法策略）。</td>
                </tr>
              </tbody>
            </table>
            <h3>「编写类/方法」考题三步答题模板</h3>
            <ol>
              <li>写类头 + <code>private</code> 属性 + 构造器；</li>
              <li>写需要的 getter / setter；</li>
              <li>写核心业务方法——常见套路：遍历对象数组，<strong>先跳过 <code>null</code> 空槽位</strong>，判断条件，返回 <code>boolean</code> 或目标对象（对应 add / remove / find 类考题）。</li>
            </ol>
            <Code lang="java">{`public Student findByName(Student[] list, String target) {
    for (int i = 0; i < list.length; i++) {
        if (list[i] != null && list[i].getName().equals(target)) {
            return list[i];
        }
    }
    return null;
}`}</Code>
          </>
        ),
        en: (
          <>
            <table>
              <thead>
                <tr>
                  <th>Concept</th>
                  <th>One-line definition + exam keywords</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>Inheritance</strong></td>
                  <td>A subclass reuses a superclass (<code>extends</code> / <code>class Child(Parent)</code>, calling <code>super</code>); is-a relationship; main benefit = <strong>code reusability</strong>.</td>
                </tr>
                <tr>
                  <td><strong>Polymorphism</strong></td>
                  <td>One interface, different behaviours. Focus on <strong>method overriding</strong> (child redefines parent method, e.g. <code>toString</code> / <code>__str__</code>); Java also supports <strong>overloading</strong>, Python does not — a frequent contrast.</td>
                </tr>
                <tr>
                  <td><strong>Abstraction</strong></td>
                  <td>Exposes only the essential interface and hides implementation details; <strong>abstract classes cannot be instantiated</strong>.</td>
                </tr>
                <tr>
                  <td><strong>Composition vs Aggregation</strong></td>
                  <td>Both are has-a links: <strong>composition</strong> binds lifetimes (House–Room); <strong>aggregation</strong> is separable (Class–Student).</td>
                </tr>
                <tr>
                  <td><strong>Design patterns (B3.2.5)</strong></td>
                  <td><strong>Singleton</strong> (one shared instance), <strong>Iterator</strong> (uniform traversal hiding internals), <strong>Observer</strong> (publish–subscribe notifications), <strong>Strategy</strong> (interchangeable algorithms at runtime).</td>
                </tr>
              </tbody>
            </table>
            <h3>Exam template: “Construct a class / method”</h3>
            <ol>
              <li>Class header + <code>private</code> attributes + constructor.</li>
              <li>Getter / setter methods.</li>
              <li>Business method — typically: traverse an array of objects, <strong>skip <code>null</code> slots</strong>, check a condition, and return a boolean or object (the pattern behind add / remove / find questions).</li>
            </ol>
            <Code lang="java">{`public Student findByName(Student[] list, String target) {
    for (int i = 0; i < list.length; i++) {
        if (list[i] != null && list[i].getName().equals(target)) {
            return list[i];
        }
    }
    return null;
}`}</Code>
          </>
        ),
      },
    },
  ],
  sources: [
    {
      label: "IBO — Computer Science guide (first assessment May 2027), Theme B3 Object-oriented programming",
      href: "https://www.ibo.org/programmes/diploma-programme/curriculum/sciences/computer-science/",
    },
  ],
};

export default notes;
