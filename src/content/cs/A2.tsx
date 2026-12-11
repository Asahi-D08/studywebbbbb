import type { TopicNotes } from "@/content/types";
import { Callout, Def, HL } from "@/components/notes/blocks";

const notes: TopicNotes = {
  summary: {
    zh: "网络主题系统梳理了网络类型与拓扑结构、分组交换与 TCP/IP 四层协议栈、IP 与 MAC 寻址、无线网络以及网络安全防护（防火墙、加密、数字证书与 TLS）。掌握分层封装、TCP 与 UDP 对比以及对称/非对称加密配合机制，是应对网络设计与安全评价题的关键。",
    en: "Networks covers network types and topologies, packet switching and the 4-layer TCP/IP stack, IP vs MAC addressing, wireless networking, and network security (firewalls, encryption, digital certificates and TLS). Understanding layered encapsulation, TCP vs UDP trade-offs and hybrid encryption is essential for Paper 1 evaluation questions.",
  },
  sections: [
    {
      id: "network-fundamentals",
      level: "both",
      title: { zh: "A2.1 网络基础、拓扑与硬件", en: "A2.1 Network fundamentals, topologies and hardware" },
      body: {
        zh: (
          <>
            <h3>常见网络类型</h3>
            <table>
              <thead>
                <tr>
                  <th>类型</th>
                  <th>范围与特点</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>LAN（局域网）</strong></td>
                  <td>覆盖单一建筑或校园，高带宽、低延迟，由机构自行拥有与维护。</td>
                </tr>
                <tr>
                  <td><strong>WAN（广域网）</strong></td>
                  <td>跨城市或全球连接多个 LAN，常租用电信运营商链路（互联网是最大的 WAN）。</td>
                </tr>
                <tr>
                  <td><strong>PAN（个人局域网）</strong></td>
                  <td>数米内连接个人设备（蓝牙耳机、手表与手机）。</td>
                </tr>
                <tr>
                  <td><strong>VLAN（虚拟局域网）</strong></td>
                  <td>在逻辑上将同一物理交换机上的设备划分为多个隔离广播域，提升安全与可管理性。</td>
                </tr>
                <tr>
                  <td><strong>VPN（虚拟专用网络）</strong></td>
                  <td>在公共互联网上建立加密隧道，使远程用户安全访问内部私有网络并隐藏流量内容。</td>
                </tr>
              </tbody>
            </table>
            <h3>拓扑结构与架构模式</h3>
            <ul>
              <li><strong>星型拓扑（Star）：</strong>所有节点连到中心交换机；单条链路故障不影响他人、易扩展，但中心交换机是单点故障（single point of failure）。</li>
              <li><strong>网状拓扑（Mesh）：</strong>节点多路径互联；高冗余、容错强、无单点故障，但布线和维护成本高。</li>
              <li><strong>客户机/服务器（Client–Server） vs 对等网络（P2P）：</strong>C/S 集中管理安全与备份，但服务器成本高且存在瓶颈；P2P 无需中心服务器、扩展便宜，但安全控制弱且数据一致性难保证。</li>
            </ul>
            <h3>关键网络硬件与传输介质</h3>
            <ul>
              <li><strong>NIC（网卡）：</strong>提供物理/无线接口并烧录唯一 MAC 地址。</li>
              <li><strong>交换机（Switch）：</strong>工作在局域网内（链路层），根据 MAC 地址表精确转发帧（frame），减少冲突。</li>
              <li><strong>路由器（Router）：</strong>连接不同网络（网络层），依据 IP 地址与路由表在网络间转发数据包（packet）。</li>
              <li><strong>无线接入点（WAP）：</strong>让 Wi-Fi 设备接入有线局域网。</li>
              <li><strong>介质对比：</strong>光纤（最高带宽、极远距离、抗电磁干扰、成本较高） &gt; 双绞线/铜缆（性价比高、易布线） &gt; 无线电波（移动灵活、易受干扰且安全性需加密保障）。</li>
            </ul>
          </>
        ),
        en: (
          <>
            <h3>Types of networks</h3>
            <table>
              <thead>
                <tr>
                  <th>Type</th>
                  <th>Scope and characteristics</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>LAN</strong></td>
                  <td>Covers a single building or campus; high bandwidth, low latency, privately owned.</td>
                </tr>
                <tr>
                  <td><strong>WAN</strong></td>
                  <td>Connects LANs across cities or countries using leased telecom links (the Internet is the largest WAN).</td>
                </tr>
                <tr>
                  <td><strong>PAN</strong></td>
                  <td>Short-range personal devices within a few metres (e.g. Bluetooth).</td>
                </tr>
                <tr>
                  <td><strong>VLAN</strong></td>
                  <td>Logically segments devices on shared physical switches into isolated broadcast domains for security and traffic control.</td>
                </tr>
                <tr>
                  <td><strong>VPN</strong></td>
                  <td>Creates an encrypted tunnel across a public network for secure remote access and traffic confidentiality.</td>
                </tr>
              </tbody>
            </table>
            <h3>Topologies and architectures</h3>
            <ul>
              <li><strong>Star topology:</strong> Every node connects to a central switch; easy to add nodes and isolate cable faults, but the central switch is a single point of failure.</li>
              <li><strong>Mesh topology:</strong> Multiple paths between nodes; highly resilient and fault-tolerant, but costly and complex to cable.</li>
              <li><strong>Client–Server vs Peer-to-Peer (P2P):</strong> Client–server centralises security, backups and control at higher server cost; P2P is cheap and resilient without a central server, but harder to secure and administer.</li>
            </ul>
            <h3>Key hardware and transmission media</h3>
            <ul>
              <li><strong>NIC:</strong> Connects a device to the network and carries a unique hardware MAC address.</li>
              <li><strong>Switch:</strong> Operates inside a LAN (Link layer), forwarding frames selectively using a MAC address table.</li>
              <li><strong>Router:</strong> Connects separate networks (Internet layer), forwarding packets using IP addresses and routing tables.</li>
              <li><strong>WAP (Wireless Access Point):</strong> Bridges Wi-Fi clients onto a wired LAN.</li>
              <li><strong>Media trade-offs:</strong> Fibre optic (highest bandwidth, long distance, immune to EMI, costlier) &gt; copper/Ethernet (affordable, easy to install) &gt; wireless (mobile and convenient, prone to interference and eavesdropping).</li>
            </ul>
          </>
        ),
      },
    },
    {
      id: "protocols-routing",
      level: "both",
      title: { zh: "A2.2 分组交换、TCP/IP 协议栈与路由", en: "A2.2 Packet switching, TCP/IP and routing" },
      body: {
        zh: (
          <>
            <Def term="Packet switching">
              将数据切分为固定上限的<strong>数据包（packets）</strong>，每个包附带头部（源/目的 IP、序号、校验和），独立选择路径传输并在目的地按序号重组，丢失的包单独重传。
            </Def>
            <p>相比电路交换（circuit switching），分组交换不独占线路、带宽利用率高且能自动绕过故障节点，但数据包到达顺序和延迟不固定（jitter）。</p>
            <h3>TCP/IP 四层模型</h3>
            <table>
              <thead>
                <tr>
                  <th>层级</th>
                  <th>核心职责</th>
                  <th>代表协议</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>应用层（Application）</strong></td>
                  <td>面向用户应用生成和解析数据。</td>
                  <td>HTTP / HTTPS、DNS、SMTP、IMAP、FTP</td>
                </tr>
                <tr>
                  <td><strong>传输层（Transport）</strong></td>
                  <td>端到端分段、端口号寻址、可靠性与流量控制。</td>
                  <td><strong>TCP</strong>（可靠、面向连接）、<strong>UDP</strong>（轻量、无连接）</td>
                </tr>
                <tr>
                  <td><strong>网络层（Internet）</strong></td>
                  <td>逻辑寻址（IP）与跨网络路由转发。</td>
                  <td>IPv4、IPv6、ICMP</td>
                </tr>
                <tr>
                  <td><strong>链路层（Link / Network Access）</strong></td>
                  <td>物理传输与同一局域网内的 MAC 寻址。</td>
                  <td>Ethernet、Wi-Fi (802.11)</td>
                </tr>
              </tbody>
            </table>
            <h3>TCP vs UDP &amp; IP vs MAC</h3>
            <ul>
              <li><strong>TCP：</strong>三次握手建立连接、确认应答（ACK）、丢包重传、保序交付 → 适合网页、文件下载、邮件。</li>
              <li><strong>UDP：</strong>无握手、不重传、开销极低、延迟小 → 适合视频通话、在线游戏、DNS 查询。</li>
              <li><strong>IP 地址 vs MAC 地址：</strong>IP 是<strong>逻辑地址</strong>（随所在网络变化，负责跨网路由；IPv4 为 32 位，IPv6 为 128 位解决地址枯竭）；MAC 是 48 位<strong>物理地址</strong>（绑定网卡，仅在当前局域网跳段内有效）。</li>
              <li><strong>DNS（域名系统）：</strong>将人类可读的域名（如 <code>studyweb.app</code>）分层解析为 IP 地址，并利用缓存加速。</li>
            </ul>
            <HL>
              <p><strong>静态路由 vs 动态路由：</strong>静态路由由管理员手动配置，开销低、可控但无法自动应对链路故障；动态路由协议（如距离矢量 RIP、链路状态 OSPF）通过路由器定期交换拓扑信息自动计算最优路径并绕开故障链路，但占用带宽与 CPU 资源。</p>
              <p><strong>差错检测：</strong>校验和（checksum）、奇偶校验（parity bit）和循环冗余校验（CRC）用于判断数据包是否在传输中发生比特翻转，发现错误则丢弃并触发重传。</p>
            </HL>
          </>
        ),
        en: (
          <>
            <Def term="Packet switching">
              Splitting data into discrete <strong>packets</strong>, each carrying a header (source/destination IP, sequence number, checksum), routed independently across the network and reassembled in order at the destination.
            </Def>
            <p>Compared with circuit switching, packet switching shares bandwidth efficiently and routes around link failures, at the cost of variable latency (jitter) and out-of-order arrival.</p>
            <h3>The 4-layer TCP/IP model</h3>
            <table>
              <thead>
                <tr>
                  <th>Layer</th>
                  <th>Responsibility</th>
                  <th>Key protocols</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>Application</strong></td>
                  <td>Prepares and interprets data for user applications.</td>
                  <td>HTTP / HTTPS, DNS, SMTP, IMAP, FTP</td>
                </tr>
                <tr>
                  <td><strong>Transport</strong></td>
                  <td>End-to-end segmentation, port numbers, reliability and flow control.</td>
                  <td><strong>TCP</strong> (reliable, connection-oriented), <strong>UDP</strong> (fast, connectionless)</td>
                </tr>
                <tr>
                  <td><strong>Internet</strong></td>
                  <td>Logical addressing (IP) and routing packets across networks.</td>
                  <td>IPv4, IPv6, ICMP</td>
                </tr>
                <tr>
                  <td><strong>Link / Network Access</strong></td>
                  <td>Physical transmission and hop-by-hop MAC addressing within a LAN.</td>
                  <td>Ethernet, Wi-Fi (802.11)</td>
                </tr>
              </tbody>
            </table>
            <h3>TCP vs UDP &amp; IP vs MAC</h3>
            <ul>
              <li><strong>TCP:</strong> Three-way handshake, acknowledgements, retransmission and in-order delivery — used for web pages, file transfer and email.</li>
              <li><strong>UDP:</strong> No handshake or retransmission; minimal overhead and latency — used for live video calls, online gaming and DNS lookups.</li>
              <li><strong>IP vs MAC:</strong> IP is a <strong>logical address</strong> that changes by network and guides global routing (IPv4 = 32-bit; IPv6 = 128-bit to solve address exhaustion). MAC is a 48-bit <strong>physical address</strong> burned into a NIC, used only within the local link hop.</li>
              <li><strong>DNS:</strong> Resolves human-readable domain names into IP addresses hierarchically, using caching to reduce lookup delay.</li>
            </ul>
            <HL>
              <p><strong>Static vs dynamic routing:</strong> Static routes are manually set (predictable, zero routing-protocol traffic, but cannot adapt to outages). Dynamic routing protocols (distance-vector like RIP; link-state like OSPF) exchange topology updates so routers recalculate optimal paths around failures, at the cost of extra bandwidth and CPU overhead.</p>
              <p><strong>Error detection:</strong> Parity bits, checksums and Cyclic Redundancy Checks (CRC) detect bit corruption in transit so corrupted frames/packets are discarded and retransmitted.</p>
            </HL>
          </>
        ),
      },
    },
    {
      id: "network-security",
      level: "both",
      title: { zh: "A2.3 网络安全与加密技术", en: "A2.3 Network security and encryption" },
      body: {
        zh: (
          <>
            <h3>常见威胁与防护手段</h3>
            <table>
              <thead>
                <tr>
                  <th>威胁</th>
                  <th>原理</th>
                  <th>主要防护</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>恶意软件 / 勒索软件</strong></td>
                  <td>病毒、木马、蠕虫感染主机或加密文件索要赎金。</td>
                  <td>反病毒软件、及时打补丁、离线定期备份、最小权限原则。</td>
                </tr>
                <tr>
                  <td><strong>钓鱼攻击（Phishing）</strong></td>
                  <td>伪装可信机构诱骗用户泄露账号密码。</td>
                  <td>安全意识培训、多因素认证（MFA）、邮件过滤。</td>
                </tr>
                <tr>
                  <td><strong>DDoS（分布式拒绝服务）</strong></td>
                  <td>利用僵尸网络海量请求耗尽目标带宽或服务器资源。</td>
                  <td>流量清洗、速率限制（rate limiting）、CDN 分散吸收。</td>
                </tr>
                <tr>
                  <td><strong>中间人攻击（MitM）</strong></td>
                  <td>在通信双方之间窃听或篡改未加密流量（尤其公共 Wi-Fi）。</td>
                  <td>HTTPS / TLS 端到端加密、VPN、证书校验。</td>
                </tr>
              </tbody>
            </table>
            <h3>防火墙与无线安全</h3>
            <ul>
              <li><strong>防火墙（Firewall）：</strong>按规则（IP、端口、协议或状态检测）过滤进出网络的数据包；可配合 IDS/IPS（入侵检测/防御系统）识别异常流量模式。</li>
              <li><strong>无线安全：</strong>使用 <strong>WPA3</strong>（或 WPA2-AES）加密传输、强密码、关闭不必要的 WPS；MAC 地址过滤可增加门槛，但易被 MAC 欺骗（spoofing）绕过，不能替代加密。</li>
            </ul>
            <h3>对称加密 vs 非对称加密（HTTPS 的核心）</h3>
            <table>
              <thead>
                <tr>
                  <th>维度</th>
                  <th>对称加密（Symmetric，如 AES）</th>
                  <th>非对称加密（Asymmetric，如 RSA）</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>密钥数量</td>
                  <td>通信双方共用 1 把密钥。</td>
                  <td>成对使用：<strong>公钥</strong>（公开）与<strong>私钥</strong>（保密）。</td>
                </tr>
                <tr>
                  <td>速度</td>
                  <td>极快，适合加密海量数据。</td>
                  <td>计算开销大、较慢。</td>
                </tr>
                <tr>
                  <td>主要难题</td>
                  <td>密钥分发风险（如何安全把密钥交给对方）。</td>
                  <td>如何确认公钥确实属于目标网站（需 CA 数字证书）。</td>
                </tr>
              </tbody>
            </table>
            <Callout title="考试高频：TLS / HTTPS 如何结合两种加密？">
              <p>握手阶段先用<strong>非对称加密</strong>验证服务器数字证书（由受信任的 CA 签发）并安全协商出一把临时<strong>会话密钥</strong>；正式传输数据时改用速度极快的<strong>对称加密</strong>（使用该会话密钥）保护全部内容——兼顾安全性与性能。</p>
            </Callout>
            <HL>
              <p><strong>数字签名（Digital signature）：</strong>发送方先对消息做哈希（hash），再用自己的<strong>私钥</strong>加密该哈希值生成签名；接收方用发送方的<strong>公钥</strong>解密签名并与自己重新计算的哈希比对。它同时保证<strong>身份认证（authentication）</strong>、<strong>完整性（integrity）</strong>与<strong>不可抵赖性（non-repudiation）</strong>。</p>
            </HL>
          </>
        ),
        en: (
          <>
            <h3>Common threats and defences</h3>
            <table>
              <thead>
                <tr>
                  <th>Threat</th>
                  <th>Mechanism</th>
                  <th>Key defences</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>Malware / Ransomware</strong></td>
                  <td>Viruses, trojans or worms compromise hosts or encrypt files for ransom.</td>
                  <td>Anti-malware, patching, offline backups, least privilege.</td>
                </tr>
                <tr>
                  <td><strong>Phishing</strong></td>
                  <td>Impersonates trusted entities to trick users into revealing credentials.</td>
                  <td>User training, multi-factor authentication (MFA), email filtering.</td>
                </tr>
                <tr>
                  <td><strong>DDoS</strong></td>
                  <td>Botnet floods a target with traffic to exhaust bandwidth or server resources.</td>
                  <td>Rate limiting, traffic scrubbing, CDN absorption.</td>
                </tr>
                <tr>
                  <td><strong>Man-in-the-Middle (MitM)</strong></td>
                  <td>Intercepts or alters unencrypted traffic (especially on public Wi-Fi).</td>
                  <td>HTTPS / TLS encryption, VPNs, certificate verification.</td>
                </tr>
              </tbody>
            </table>
            <h3>Firewalls and wireless security</h3>
            <ul>
              <li><strong>Firewall:</strong> Filters inbound/outbound packets by IP, port, protocol or stateful rules; complemented by IDS/IPS to flag or block anomalous traffic.</li>
              <li><strong>Wireless security:</strong> Use <strong>WPA3</strong> (or WPA2-AES) encryption and strong passphrases. MAC address filtering adds friction but is trivially bypassed via MAC spoofing, so it never replaces encryption.</li>
            </ul>
            <h3>Symmetric vs asymmetric encryption</h3>
            <table>
              <thead>
                <tr>
                  <th>Aspect</th>
                  <th>Symmetric (e.g. AES)</th>
                  <th>Asymmetric (e.g. RSA)</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Keys</td>
                  <td>Single shared secret key for both parties.</td>
                  <td>Key pair: <strong>public key</strong> (shared) and <strong>private key</strong> (secret).</td>
                </tr>
                <tr>
                  <td>Speed</td>
                  <td>Very fast — ideal for bulk data.</td>
                  <td>Computationally expensive — much slower.</td>
                </tr>
                <tr>
                  <td>Key challenge</td>
                  <td>Secure key distribution over an untrusted network.</td>
                  <td>Proving a public key truly belongs to the server (solved by CA digital certificates).</td>
                </tr>
              </tbody>
            </table>
            <Callout title="Exam favourite: How TLS / HTTPS combines both">
              <p>During the handshake, <strong>asymmetric encryption</strong> verifies the server&apos;s CA-signed digital certificate and securely exchanges a temporary <strong>session key</strong>. Bulk page traffic then switches to fast <strong>symmetric encryption</strong> with that session key — combining security and speed.</p>
            </Callout>
            <HL>
              <p><strong>Digital signatures:</strong> The sender hashes the message and encrypts the hash with their <strong>private key</strong>. The receiver decrypts the signature using the sender&apos;s <strong>public key</strong> and compares it against a freshly computed hash. This provides <strong>authentication</strong>, <strong>integrity</strong> and <strong>non-repudiation</strong>.</p>
            </HL>
          </>
        ),
      },
    },
  ],
  sources: [
    {
      label: "IBO — Computer Science guide (first assessment May 2027), Theme A2 Networks",
      href: "https://www.ibo.org/programmes/diploma-programme/curriculum/sciences/computer-science/",
    },
  ],
};

export default notes;
