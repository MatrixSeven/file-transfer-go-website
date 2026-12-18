import { ArrowRight, ArrowUpRight, BookOpen, ChevronDown, Network, Terminal, KeyRound, Gauge, Radio, FileCheck2 } from "lucide-react";
import TransferRoutes from "@/components/TransferRoutes";
import Link from "next/link";
import { appURL, projectURL } from "@/lib/config";
import { Header, Footer } from "@/components/SiteFrame";

export const metadata = {
  title: "文件快传 · 跨设备传文件，打开浏览器就行",
  description: "电脑和手机之间用取件码传文件、发消息、共享桌面。支持 NAS 私有部署。了解局域网路径探测、自动 WS 回退、大文件断点续传和后台权限配置。",
};

const features = [
  ["文件传输", "把照片和大文件发到另一台设备，按需选择接收。", "send-files"],
  ["图文消息", "互发链接和文字，也能直接粘贴截图发给对方。", "messages"],
  ["桌面共享", "共享窗口或整个屏幕，方便远程演示和排查问题。", "share-screen"],
];

const selfHosting = [
  { icon: KeyRound, title: "功能开关与独立密码", id: "room-access",
    body: "文件、图文消息、桌面共享可分别开关。建房可共用全局密码，也可按类型设置独立密码。" },
  { icon: Radio, title: "局域网探测与自动回退", id: "lan-detection",
    body: "识别直连和中继路径。文件或消息首次直连失败，可自动转到 WS，也可先询问用户。" },
  { icon: Gauge, title: "自定义中继与带宽管理", id: "ws-policy",
    body: "配置自己的 STUN / TURN 服务，单独控制 WS 的文件大小、带宽、每日流量和并发房间数。" },
  { icon: FileCheck2, title: "大文件传输与断点续传", id: "large-files",
    body: "分片传输并校验完整性。浏览器支持直接写入磁盘时，断线后可从已保存的进度继续。" },
];

const questions = [
  ["输入取件码，为什么提示房间不存在？", "先让发送方保持页面打开，接收方直接打开刚生成的分享链接。自建时，两台设备要访问同一台服务器。各自在本机运行的服务有不同的房间列表。", "room-not-found"],
  ["能进房间，为什么 P2P 一直连不上？", "能进房间说明双方能联系到服务端。设备间还需要一条可用的 WebRTC 通道。先在同一普通 Wi-Fi 下用小文件测试，再换回原网络对比。", "p2p-fail"],
  ["文件会经过服务器吗？", "直连时文件从一台设备传给另一台。使用 TURN 或 WebSocket 中继时，文件数据会经过相应的中继服务器。建立房间和交换连接信息都需要信令服务。", "data-transfer"],
  ["手机切到后台，传输断了怎么办？", "回到原页面，让另一端保持在线。先检查重连提示和已保存的进度，别急着刷新。浏览器回收页面或房间失效后，可能需要重新发送。", "mobile-background"],
  ["进度停在 0%，应该先检查哪里？", "看接收端是否需要确认接收或选择保存位置，再检查两端的连接状态。先用一个小文件对比，可以区分连接问题和大文件写入问题。", "receive-stuck"],
];

export default function OfficialPage() {
  return <>
    <Header />
    <main>
      <section className="hero">
        <div className="sky" aria-hidden="true"/>
        <div className="wrap">
          <span className="eyebrow"><Network size={16}/> 开源的 P2P 传输工具</span>
          <h1>跨设备传文件，<br/>只需一个<span>取件码</span></h1>
          <p>电脑、手机打开浏览器就能互传。<br/>免安装、免注册，支持 NAS 私有部署。</p>
          <div className="hero-actions">
            <a className="button" href={appURL}>开始传输 <ArrowRight size={20}/></a>
            <Link className="button secondary" href="/help/"><BookOpen size={19}/> 使用指南</Link>
          </div>
        </div>
      </section>
      <div className="wrap">
        <section className="features" id="features" aria-label="功能介绍">
          {features.map(([title, body, id]) => <Link href={"/help/#" + id} key={id}>
            <div className="feature-art" aria-hidden="true"/>
            <div><h2>{title} <ArrowUpRight size={19}/></h2><p>{body}</p></div>
          </Link>)}
        </section>
        <section id="nas" className="nas">
          <h2>把文件快传部署到自己的 NAS</h2>
          <p>一台 NAS 运行服务，家里的电脑和手机打开同一个内网地址就能互传。</p>
          <div className="nas-grid">
            <div className="nas-features">
              {selfHosting.map(({ icon: Icon, title, body, id }) => (
                <Link key={id} href={"/help/#" + id}>
                  <Icon aria-hidden="true" size={22}/>
                  <div><h3>{title} <ArrowUpRight size={16}/></h3><p>{body}</p></div>
                </Link>
              ))}
            </div>
            <TransferRoutes/>
          </div>
          <div className="nas-note">
            <span>高级功能以 feature/ws 开发版为准，请先核对所用版本。</span>
            <Link href="/help/#nas-setup" className="more">NAS 部署与版本说明 <ArrowRight size={16}/></Link>
          </div>
        </section>
        <section className="questions" id="questions">
          <div>
            <h2>常见问题</h2>
            <p>从取件码到连接排查，按现象找答案。</p>
            <Link className="more" href="/help/#faq">浏览帮助文档 <ArrowRight size={17}/></Link>
          </div>
          <div>{questions.map(([question, answer, id]) =>
            <details key={id} name="faq">
              <summary>{question}<ChevronDown size={20}/></summary>
              <p>{answer}</p>
              <Link className="more" href={"/help/#" + id}>查看详细步骤 <ArrowRight size={16}/></Link>
            </details>)}</div>
        </section>
        <section className="deploy" id="deploy">
          <div><h2>用 Docker 或二进制文件部署</h2>
            <p>先在本机试传一个小文件。部署到局域网时，再按需设置监听地址、端口和访问范围。</p>
            <Link className="button small" href="/help/#deployment">部署指南 <ArrowRight size={17}/></Link>
            <a className="more" href={projectURL + "/releases"}>下载发布版 <ArrowUpRight size={16}/></a>
          </div>
          <div className="terminal"><span><Terminal size={17}/> Docker · 本机试用</span>
            <code>docker run --rm -p 127.0.0.1:8080:8080 \<br/>  matrixseven/file-transfer-go:latest</code>
          </div>
        </section>
      </div>
    </main>
    <Footer />
  </>;
}
