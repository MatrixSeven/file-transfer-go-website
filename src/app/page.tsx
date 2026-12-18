import { ArrowRight, ArrowUpRight, BookOpen, ChevronDown, Network, Terminal } from "lucide-react";
import Link from "next/link";
import { appURL, projectURL } from "@/lib/config";
import { Header, Footer } from "@/components/SiteFrame";

export const metadata = {
  title: "文件快传 · 跨设备传文件，打开浏览器就行",
  description: "电脑和手机之间用取件码传文件、发消息、共享桌面。开源的 WebRTC 传输工具，支持自行部署。查看 P2P 连接、文件接收和部署排查指南。",
};

const features = [
  ["文件传输", "把照片和大文件发到另一台设备，按需选择接收。", "send-files"],
  ["图文消息", "互发链接和文字，也能直接粘贴截图发给对方。", "messages"],
  ["桌面共享", "共享窗口或整个屏幕，方便远程演示和排查问题。", "share-screen"],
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
          <p>电脑、手机打开浏览器就能互传。<br/>无需安装，无需注册，支持自行部署。</p>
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
          <div><h2>在自己的服务器上运行</h2>
            <p>通过 Docker 或可执行文件部署，让家人和同事用同一个地址传文件。</p>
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
