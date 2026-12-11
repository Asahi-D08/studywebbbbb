import type { TopicNotes } from "@/content/types";
import { Callout, Def, Formula, HL } from "@/components/notes/blocks";

const notes: TopicNotes = {
  summary: {
    zh: "计算机基础涵盖硬件架构与指令执行周期（CPU、寄存器、存储层次与总线）、二进制与逻辑门、操作系统与控制系统，以及 HL 专属的语言翻译过程。掌握冯·诺依曼结构、补码与布尔逻辑化简，以及操作系统调度机制，是 Paper 1 概念题与计算题的核心基础。",
    en: "Computer fundamentals covers hardware architecture and the instruction cycle (CPU, registers, memory hierarchy and buses), binary representation and logic gates, operating systems and control systems, plus HL-only language translation. Mastering the Von Neumann architecture, two's complement, Boolean logic and OS resource management forms the core of Paper 1.",
  },
  sections: [
    {
      id: "hardware-architecture",
      level: "both",
      title: { zh: "A1.1 计算机硬件与运行机制", en: "A1.1 Computer hardware and operation" },
      body: {
        zh: (
          <>
            <Def term="Von Neumann architecture">
              一种将<strong>程序指令</strong>与<strong>数据</strong>共同存储在同一主存（RAM）中的计算机体系结构，CPU 按顺序取指、译码并执行指令。
            </Def>
            <h3>CPU 核心部件与寄存器</h3>
            <table>
              <thead>
                <tr>
                  <th>部件</th>
                  <th>作用</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>CU（控制单元）</strong></td>
                  <td>协调 CPU 内部与外设工作，发出控制信号，负责指令的取指与译码。</td>
                </tr>
                <tr>
                  <td><strong>ALU（算术逻辑单元）</strong></td>
                  <td>执行加减乘除等算术运算以及 AND / OR / 比较等逻辑运算。</td>
                </tr>
                <tr>
                  <td><strong>PC（程序计数器）</strong></td>
                  <td>保存下一条将要执行指令的内存地址。</td>
                </tr>
                <tr>
                  <td><strong>MAR（内存地址寄存器）</strong></td>
                  <td>保存当前需要读写的内存单元地址（送到地址总线）。</td>
                </tr>
                <tr>
                  <td><strong>MDR（内存数据寄存器）</strong></td>
                  <td>暂存刚从内存读出或准备写入内存的数据/指令（连接数据总线）。</td>
                </tr>
                <tr>
                  <td><strong>CIR（当前指令寄存器）</strong></td>
                  <td>存放当前正在译码和执行的指令。</td>
                </tr>
                <tr>
                  <td><strong>ACC（累加器）</strong></td>
                  <td>暂存 ALU 运算的中间结果。</td>
                </tr>
              </tbody>
            </table>
            <h3>取指—译码—执行周期（Fetch–Decode–Execute Cycle）</h3>
            <ol>
              <li><strong>取指（Fetch）：</strong>将 PC 中的地址复制到 MAR；通过地址总线访问 RAM，将对应指令经数据总线读入 MDR，再传入 CIR；PC 自动加 1 指向下一条指令。</li>
              <li><strong>译码（Decode）：</strong>CU 解析 CIR 中的操作码（opcode）和操作数（operand），确定所需操作与数据位置。</li>
              <li><strong>执行（Execute）：</strong>CU 发出控制信号，ALU 执行计算或完成内存/I/O 读写，结果存入 ACC 或写回内存。</li>
            </ol>
            <h3>系统总线与存储层次</h3>
            <ul>
              <li><strong>地址总线（Address bus）：</strong>单向，CPU → 内存/I/O，宽度决定最大可寻址内存空间（2ⁿ 个单元）。</li>
              <li><strong>数据总线（Data bus）：</strong>双向，在 CPU、内存与外设间传输数据和指令。</li>
              <li><strong>控制总线（Control bus）：</strong>双向，传输读/写信号、时钟脉冲与中断请求。</li>
            </ul>
            <table>
              <thead>
                <tr>
                  <th>存储类型</th>
                  <th>易失性</th>
                  <th>速度与容量</th>
                  <th>用途</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>寄存器 / Cache（L1–L3）</strong></td>
                  <td>易失（Volatile）</td>
                  <td>极快、容量最小、成本最高</td>
                  <td>缓存高频访问指令与数据，缓解 CPU 与 RAM 的速度差。</td>
                </tr>
                <tr>
                  <td><strong>RAM（随机存取存储器）</strong></td>
                  <td>易失</td>
                  <td>较快、中等容量</td>
                  <td>存放正在运行的操作系统、程序与数据。</td>
                </tr>
                <tr>
                  <td><strong>ROM（只读存储器）</strong></td>
                  <td>非易失（Non-volatile）</td>
                  <td>只读/极少改写、容量小</td>
                  <td>存放开机引导固件（BIOS / UEFI）。</td>
                </tr>
                <tr>
                  <td><strong>外存（SSD / HDD）</strong></td>
                  <td>非易失</td>
                  <td>最慢、容量最大、单价最低</td>
                  <td>长期保存文件、操作系统与应用程序（SSD 无机械部件，随机读写远快于 HDD）。</td>
                </tr>
              </tbody>
            </table>
            <HL>
              <p><strong>GPU 与并行计算：</strong>CPU 拥有少量高性能核心，擅长复杂分支和串行任务；GPU 拥有数千个轻量核心，擅长对大规模矩阵/像素数据执行 <strong>SIMD（单指令多数据）</strong> 并行运算，因此广泛用于图形渲染、科学仿真和机器学习训练。</p>
              <p><strong>流水线（Pipelining）与多核：</strong>流水线允许 CPU 同时对不同指令分别执行取指、译码、执行，提高吞吐量（但分支跳转会造成流水线冲刷/hazard）。多核处理器可真正并行运行多个线程，但性能受限于程序的可并行化程度与核间通信开销。</p>
            </HL>
          </>
        ),
        en: (
          <>
            <Def term="Von Neumann architecture">
              A computer design in which both <strong>program instructions</strong> and <strong>data</strong> share the same main memory (RAM), and the CPU fetches, decodes and executes instructions sequentially.
            </Def>
            <h3>CPU components and registers</h3>
            <table>
              <thead>
                <tr>
                  <th>Component</th>
                  <th>Role</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>CU (Control Unit)</strong></td>
                  <td>Coordinates CPU and peripheral activity via control signals; manages fetch and decode.</td>
                </tr>
                <tr>
                  <td><strong>ALU (Arithmetic Logic Unit)</strong></td>
                  <td>Performs arithmetic operations and logical comparisons (AND, OR, NOT, &lt;, =).</td>
                </tr>
                <tr>
                  <td><strong>PC (Program Counter)</strong></td>
                  <td>Holds the memory address of the next instruction to be fetched.</td>
                </tr>
                <tr>
                  <td><strong>MAR (Memory Address Register)</strong></td>
                  <td>Holds the address of the memory location currently being read from or written to.</td>
                </tr>
                <tr>
                  <td><strong>MDR (Memory Data Register)</strong></td>
                  <td>Buffers data or instructions transferred between RAM and the CPU via the data bus.</td>
                </tr>
                <tr>
                  <td><strong>CIR (Current Instruction Register)</strong></td>
                  <td>Stores the instruction currently being decoded and executed.</td>
                </tr>
                <tr>
                  <td><strong>ACC (Accumulator)</strong></td>
                  <td>Stores intermediate results produced by the ALU.</td>
                </tr>
              </tbody>
            </table>
            <h3>Fetch–Decode–Execute cycle</h3>
            <ol>
              <li><strong>Fetch:</strong> PC copies the address to MAR; RAM is read via the address and data buses into MDR, then moved to CIR; PC increments to the next instruction.</li>
              <li><strong>Decode:</strong> The CU splits the instruction in CIR into opcode and operand and determines the required operation.</li>
              <li><strong>Execute:</strong> The CU sends control signals so the ALU computes or memory/I/O is accessed, storing results in ACC or RAM.</li>
            </ol>
            <h3>System buses and memory hierarchy</h3>
            <ul>
              <li><strong>Address bus:</strong> unidirectional (CPU → memory); width of n bits addresses up to 2ⁿ locations.</li>
              <li><strong>Data bus:</strong> bidirectional; carries data and instructions between CPU, RAM and I/O.</li>
              <li><strong>Control bus:</strong> bidirectional; carries read/write signals, clock pulses and interrupts.</li>
            </ul>
            <table>
              <thead>
                <tr>
                  <th>Memory level</th>
                  <th>Volatility</th>
                  <th>Speed &amp; capacity</th>
                  <th>Typical role</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>Registers / Cache (L1–L3)</strong></td>
                  <td>Volatile</td>
                  <td>Fastest, smallest, costliest</td>
                  <td>Holds frequently accessed instructions/data to bridge the CPU–RAM speed gap.</td>
                </tr>
                <tr>
                  <td><strong>RAM</strong></td>
                  <td>Volatile</td>
                  <td>Fast, medium capacity</td>
                  <td>Stores the active OS, running programs and working data.</td>
                </tr>
                <tr>
                  <td><strong>ROM</strong></td>
                  <td>Non-volatile</td>
                  <td>Read-only, small</td>
                  <td>Stores boot firmware (BIOS / UEFI).</td>
                </tr>
                <tr>
                  <td><strong>Secondary storage (SSD / HDD)</strong></td>
                  <td>Non-volatile</td>
                  <td>Slowest, largest, cheapest per GB</td>
                  <td>Long-term storage of OS, applications and files (SSDs have no moving parts and much lower latency than HDDs).</td>
                </tr>
              </tbody>
            </table>
            <HL>
              <p><strong>GPUs and parallelism:</strong> CPUs have a few complex cores optimised for sequential branching logic; GPUs pack thousands of simpler cores built for <strong>SIMD (Single Instruction, Multiple Data)</strong> workloads such as graphics rendering, matrix maths and machine learning training.</p>
              <p><strong>Pipelining &amp; multicore:</strong> Pipelining overlaps fetch, decode and execute of consecutive instructions to raise throughput (branch instructions can stall/flush the pipeline). Multicore CPUs run multiple threads simultaneously, limited by how parallelisable the workload is and synchronisation overhead.</p>
            </HL>
          </>
        ),
      },
    },
    {
      id: "data-representation-logic",
      level: "both",
      title: { zh: "A1.2 数据表示与布尔逻辑", en: "A1.2 Data representation and Boolean logic" },
      body: {
        zh: (
          <>
            <h3>数制与编码</h3>
            <ul>
              <li><strong>二进制与十六进制：</strong>1 位十六进制对应 4 位二进制（nibble），常用于简写内存地址、MAC 地址与颜色值（如 <code>#1B3A61</code>）。</li>
              <li><strong>二进制补码（Two&apos;s complement）：</strong>表示有符号整数的标准方法。n 位补码范围为 −2ⁿ⁻¹ 到 2ⁿ⁻¹ − 1（8 位为 −128 到 +127）。求负数补码口诀：<strong>按位取反再加 1</strong>。减法可直接转为加法运算。</li>
              <li><strong>溢出（Overflow）：</strong>运算结果超出当前位数所能表示的范围（例如 8 位无符号加出 256，或两正补码相加得到负数）。</li>
              <li><strong>字符编码：</strong>ASCII 用 7/8 位，仅支持英文和常见符号；<strong>Unicode（如 UTF-8）</strong>兼容 ASCII，可表示全球文字与 Emoji，但单个字符可能占 1–4 字节。</li>
              <li><strong>图像与声音：</strong>位图大小 ≈ 宽 × 高 × 色彩深度（bit）；音频大小 ≈ 采样率 × 位深度 × 声道数 × 时长。</li>
            </ul>
            <h3>逻辑门与真值表</h3>
            <table>
              <thead>
                <tr>
                  <th>A</th>
                  <th>B</th>
                  <th>AND (A·B)</th>
                  <th>OR (A+B)</th>
                  <th>NAND</th>
                  <th>NOR</th>
                  <th>XOR (A⊕B)</th>
                </tr>
              </thead>
              <tbody>
                <tr><td>0</td><td>0</td><td>0</td><td>0</td><td>1</td><td>1</td><td>0</td></tr>
                <tr><td>0</td><td>1</td><td>0</td><td>1</td><td>1</td><td>0</td><td>1</td></tr>
                <tr><td>1</td><td>0</td><td>0</td><td>1</td><td>1</td><td>0</td><td>1</td></tr>
                <tr><td>1</td><td>1</td><td>1</td><td>1</td><td>0</td><td>0</td><td>0</td></tr>
              </tbody>
            </table>
            <Callout title="德摩根定律（De Morgan's Laws）与常用化简">
              <Formula>NOT (A AND B) = (NOT A) OR (NOT B) &nbsp;&nbsp;|&nbsp;&nbsp; NOT (A OR B) = (NOT A) AND (NOT B)</Formula>
              <p>记忆口诀：<strong>断杠变号</strong>（拆开整体非号，AND 与 OR 互换）。NAND 和 NOR 均为通用逻辑门（universal gates），可组合出任何其他逻辑门。</p>
            </Callout>
            <HL>
              <p><strong>浮点数表示（Floating-point）：</strong>由符号位（sign）、尾数（mantissa）与阶码（exponent）组成（±m × 2ᵉ）。增加尾数位数提高<strong>精度（precision）</strong>，增加阶码位数扩大<strong>范围（range）</strong>。经典陷阱：十进制 <code>0.1 + 0.2 != 0.3</code>，因二进制无法精确表示某些十进制小数，产生舍入误差；极小非零数归零称为<strong>下溢（underflow）</strong>。</p>
            </HL>
          </>
        ),
        en: (
          <>
            <h3>Number systems and encoding</h3>
            <ul>
              <li><strong>Binary &amp; hexadecimal:</strong> Each hex digit maps cleanly to 4 bits (a nibble), making hex ideal for shorthand memory addresses, MAC addresses and RGB colours (e.g. <code>#1B3A61</code>).</li>
              <li><strong>Two&apos;s complement:</strong> Standard representation for signed integers. An n-bit range is −2ⁿ⁻¹ to 2ⁿ⁻¹ − 1 (−128 to +127 for 8 bits). To negate: <strong>flip all bits and add 1</strong>. Subtraction becomes addition.</li>
              <li><strong>Overflow:</strong> Occurs when an arithmetic result exceeds the available bit range (e.g. adding two positive signed numbers yields a negative bit pattern).</li>
              <li><strong>Character sets:</strong> ASCII uses 7/8 bits (English + control characters only); <strong>Unicode (e.g. UTF-8)</strong> is backwards-compatible with ASCII and encodes global scripts and symbols using 1–4 bytes per character.</li>
              <li><strong>Bitmap &amp; audio size:</strong> Image ≈ width × height × colour depth (bits); audio ≈ sample rate × bit depth × channels × duration.</li>
            </ul>
            <h3>Logic gates and truth tables</h3>
            <table>
              <thead>
                <tr>
                  <th>A</th>
                  <th>B</th>
                  <th>AND (A·B)</th>
                  <th>OR (A+B)</th>
                  <th>NAND</th>
                  <th>NOR</th>
                  <th>XOR (A⊕B)</th>
                </tr>
              </thead>
              <tbody>
                <tr><td>0</td><td>0</td><td>0</td><td>0</td><td>1</td><td>1</td><td>0</td></tr>
                <tr><td>0</td><td>1</td><td>0</td><td>1</td><td>1</td><td>0</td><td>1</td></tr>
                <tr><td>1</td><td>0</td><td>0</td><td>1</td><td>1</td><td>0</td><td>1</td></tr>
                <tr><td>1</td><td>1</td><td>1</td><td>1</td><td>0</td><td>0</td><td>0</td></tr>
              </tbody>
            </table>
            <Callout title="De Morgan's Laws">
              <Formula>NOT (A AND B) = (NOT A) OR (NOT B) &nbsp;&nbsp;|&nbsp;&nbsp; NOT (A OR B) = (NOT A) AND (NOT B)</Formula>
              <p>Rule of thumb: <strong>break the bar, change the sign</strong>. Both NAND and NOR are universal gates capable of building any logic circuit.</p>
            </Callout>
            <HL>
              <p><strong>Floating-point representation:</strong> Uses a sign bit, mantissa (significand) and exponent (±m × 2ᵉ). More mantissa bits increase <strong>precision</strong>; more exponent bits widen the <strong>range</strong>. Because values like 0.1 repeat endlessly in binary, rounding errors occur (<code>0.1 + 0.2 != 0.3</code>); numbers too small to represent cause <strong>underflow</strong>.</p>
            </HL>
          </>
        ),
      },
    },
    {
      id: "os-control-systems",
      level: "both",
      title: { zh: "A1.3 操作系统与控制系统", en: "A1.3 Operating systems and control systems" },
      body: {
        zh: (
          <>
            <Def term="Operating system (OS)">
              管理计算机硬件与软件资源的系统软件，充当用户/应用程序与底层硬件之间的桥梁。
            </Def>
            <h3>操作系统的核心职责</h3>
            <ul>
              <li><strong>内存管理：</strong>为进程分配和回收 RAM，防止进程越界读写；通过<strong>虚拟内存（virtual memory）</strong>和分页（paging）将暂时不用的页面换出到磁盘，以运行大于物理内存的程序（频繁换页会导致抖动 <em>thrashing</em>）。</li>
              <li><strong>进程管理与调度：</strong>在多个进程间切换 CPU 时间片实现多任务（multitasking）。</li>
              <li><strong>外设与中断管理：</strong>通过设备驱动（device drivers）与硬件通信；利用<strong>中断（interrupts）</strong>响应高优先级事件（如键盘输入、I/O 完成），避免 CPU 轮询（polling）空转。</li>
              <li><strong>文件系统、安全与用户界面：</strong>管理目录权限、用户认证并提供 GUI / CLI。</li>
            </ul>
            <HL>
              <h3>CPU 调度算法</h3>
              <table>
                <thead>
                  <tr>
                    <th>算法</th>
                    <th>机制</th>
                    <th>优缺点</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><strong>FCFS（先来先服务）</strong></td>
                    <td>按到达顺序排队执行（非抢占）。</td>
                    <td>简单公平，但长任务会阻塞后续短任务（护航效应 convoy effect）。</td>
                  </tr>
                  <tr>
                    <td><strong>Round Robin（时间片轮转）</strong></td>
                    <td>每个进程轮流获得固定时间片（quantum），用完排回队尾。</td>
                    <td>响应及时、适合交互式系统；时间片过小则上下文切换开销大。</td>
                  </tr>
                  <tr>
                    <td><strong>SJF（最短作业优先）</strong></td>
                    <td>优先运行预计耗时最短的任务。</td>
                    <td>平均等待时间最短，但长任务可能发生饥饿（starvation），且需预估时长。</td>
                  </tr>
                  <tr>
                    <td><strong>Priority（优先级调度）</strong></td>
                    <td>高优先级先执行。</td>
                    <td>关键系统任务及时响应；需通过老化（aging）防止低优先级饥饿。</td>
                  </tr>
                </tbody>
              </table>
              <h3>控制系统（Control systems）</h3>
              <p>由<strong>传感器（sensor）→ 模数转换器（ADC）→ 微处理器 → 数模转换器（DAC）→ 执行器（actuator）</strong>组成。<strong>闭环控制（closed-loop）</strong>利用反馈（feedback）将实测输出与目标设定值（setpoint）持续比较并修正（如恒温空调）；<strong>开环控制（open-loop）</strong>无反馈，仅按预设时间或规则运行（如普通烤面包机）。</p>
            </HL>
          </>
        ),
        en: (
          <>
            <Def term="Operating system (OS)">
              System software that manages hardware and software resources and provides an abstraction layer between users/applications and physical hardware.
            </Def>
            <h3>Core OS responsibilities</h3>
            <ul>
              <li><strong>Memory management:</strong> Allocates and protects RAM per process; uses <strong>virtual memory</strong> and paging to swap inactive pages to secondary storage so programs larger than physical RAM can run (excessive swapping causes <em>thrashing</em>).</li>
              <li><strong>Process management &amp; scheduling:</strong> Shares CPU time across processes for multitasking.</li>
              <li><strong>Peripheral &amp; interrupt handling:</strong> Communicates via device drivers; uses hardware/software <strong>interrupts</strong> to handle events promptly instead of wasting CPU cycles on constant <strong>polling</strong>.</li>
              <li><strong>File management, security &amp; UI:</strong> Manages directories, access rights, authentication and GUI/CLI interfaces.</li>
            </ul>
            <HL>
              <h3>CPU scheduling algorithms</h3>
              <table>
                <thead>
                  <tr>
                    <th>Algorithm</th>
                    <th>How it works</th>
                    <th>Trade-offs</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><strong>FCFS (First-Come, First-Served)</strong></td>
                    <td>Processes run strictly in arrival order (non-preemptive).</td>
                    <td>Simple, no starvation, but suffers from the convoy effect behind long jobs.</td>
                  </tr>
                  <tr>
                    <td><strong>Round Robin</strong></td>
                    <td>Each process gets a fixed time slice (quantum) in rotation.</td>
                    <td>Responsive for interactive users; too small a quantum wastes time on context switching.</td>
                  </tr>
                  <tr>
                    <td><strong>SJF (Shortest Job First)</strong></td>
                    <td>Runs the process with the shortest burst time first.</td>
                    <td>Minimises average waiting time, but can starve long jobs and requires burst estimates.</td>
                  </tr>
                  <tr>
                    <td><strong>Priority scheduling</strong></td>
                    <td>Highest-priority process runs first.</td>
                    <td>Protects critical tasks; uses ageing to prevent low-priority starvation.</td>
                  </tr>
                </tbody>
              </table>
              <h3>Control systems</h3>
              <p>Pipeline: <strong>Sensor → ADC → Microprocessor → DAC → Actuator</strong>. A <strong>closed-loop</strong> system uses feedback to compare actual output against a setpoint and adjust continuously (e.g. thermostat); an <strong>open-loop</strong> system acts without feedback (e.g. timed toaster).</p>
            </HL>
          </>
        ),
      },
    },
    {
      id: "translation",
      level: "hl",
      title: { zh: "A1.4 程序翻译：编译器、解释器与虚拟机", en: "A1.4 Translation: compilers, interpreters and VMs" },
      body: {
        zh: (
          <>
            <p>CPU 只能直接执行二进制机器码。高级语言（Python、Java）需经过翻译器转换为机器指令或中间字节码。</p>
            <table>
              <thead>
                <tr>
                  <th>维度</th>
                  <th>编译器（Compiler）</th>
                  <th>解释器（Interpreter）</th>
                  <th>字节码 + 虚拟机（如 Java JVM）</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>翻译时机</td>
                  <td>一次性把全部源码编译成目标机器码。</td>
                  <td>运行时逐行翻译并立即执行。</td>
                  <td>先编译为平台无关的字节码，运行时由 VM 解释或 JIT 编译。</td>
                </tr>
                <tr>
                  <td>运行速度</td>
                  <td>最快（无运行期翻译开销）。</td>
                  <td>较慢（循环内语句会被重复解析）。</td>
                  <td>折中（JIT 优化热点代码后接近原生速度）。</td>
                </tr>
                <tr>
                  <td>错误报告</td>
                  <td>编译结束后一次性列出全部语法错误。</td>
                  <td>遇到第一条错误即停止，调试直观。</td>
                  <td>编译期查语法/类型，运行期查异常。</td>
                </tr>
                <tr>
                  <td>可移植性与源码保护</td>
                  <td>仅适用于目标平台；不暴露源码。</td>
                  <td>跨平台（只要有解释器）；需分发源码。</td>
                  <td>“一次编译，到处运行”（Write once, run anywhere）。</td>
                </tr>
              </tbody>
            </table>
            <Callout title="编译器的主要阶段">
              <p><strong>词法分析（Lexical analysis）</strong>拆分 token 并去除空白注释 → <strong>语法分析（Syntax analysis）</strong>按文法构建抽象语法树（AST）→ <strong>语义分析（Semantic analysis）</strong>检查类型匹配与作用域 → <strong>代码优化与生成（Optimisation &amp; code generation）</strong>产出目标代码。</p>
            </Callout>
          </>
        ),
        en: (
          <>
            <p>CPUs execute only binary machine code. High-level languages (Python, Java) rely on translators to bridge human-readable syntax and hardware execution.</p>
            <table>
              <thead>
                <tr>
                  <th>Aspect</th>
                  <th>Compiler</th>
                  <th>Interpreter</th>
                  <th>Bytecode + VM (e.g. Java JVM)</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>When translated</td>
                  <td>Translates the entire source into machine code beforehand.</td>
                  <td>Translates and executes line by line at runtime.</td>
                  <td>Compiled to platform-neutral bytecode, then executed/JIT-compiled by a VM.</td>
                </tr>
                <tr>
                  <td>Execution speed</td>
                  <td>Fastest (no runtime translation overhead).</td>
                  <td>Slower (loop bodies are re-interpreted).</td>
                  <td>Balanced (JIT brings hot paths close to native speed).</td>
                </tr>
                <tr>
                  <td>Error reporting</td>
                  <td>Reports all syntax errors after full scan.</td>
                  <td>Stops at the first error; convenient for debugging.</td>
                  <td>Compile-time syntax/type checks + runtime exceptions.</td>
                </tr>
                <tr>
                  <td>Portability &amp; IP</td>
                  <td>Platform-specific executable; hides source code.</td>
                  <td>Portable where interpreter exists; source is exposed.</td>
                  <td>“Write once, run anywhere” across platforms with a JVM.</td>
                </tr>
              </tbody>
            </table>
            <Callout title="Stages of compilation">
              <p><strong>Lexical analysis</strong> (tokenising, stripping comments/whitespace) → <strong>Syntax analysis</strong> (parsing into an AST) → <strong>Semantic analysis</strong> (type and scope checks) → <strong>Optimisation &amp; code generation</strong>.</p>
            </Callout>
          </>
        ),
      },
    },
  ],
  sources: [
    {
      label: "IBO — Computer Science guide (first assessment May 2027), Theme A1 Computer fundamentals",
      href: "https://www.ibo.org/programmes/diploma-programme/curriculum/sciences/computer-science/",
    },
  ],
};

export default notes;
