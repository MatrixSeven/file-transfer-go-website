"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, HardDrive, Laptop, Smartphone, Wifi, WifiOff } from "lucide-react";

const examples = [
  {
    name: "同网直连", via: "P2P 已连接", icon: Wifi, guide: "lan-detection",
    text: "两台设备在家里连上同一个 Wi-Fi，NAS 帮忙建房。直连成功后，文件从电脑直接传到手机。",
  },
  {
    name: "首次连接失败", via: "NAS · WS 中继", icon: HardDrive, guide: "ws-policy",
    text: "设备之间无法直连，但双方都能访问 NAS。开启自动 WS 降级后，文件或消息可以通过 NAS 转发。",
  },
  {
    name: "传输中断", via: "P2P 等待重连", icon: WifiOff, guide: "large-files",
    text: "已建立的 P2P 断开后，房间保留原通道。恢复连接和写入权限后，可从接收端已写入的检查点续传。",
  },
];

export default function TransferRoutes() {
  const [index, setIndex] = useState(0);
  const example = examples[index];
  return <div className="routes">
    <h3>文件从哪条路走？<small>场景演示</small></h3>
    <div className="scenarios" role="group" aria-label="选择传输场景">
      {examples.map(({ name }, i) => <button type="button" key={name}
        aria-pressed={i === index} onClick={() => setIndex(i)}>{name}</button>)}
    </div>
    <div aria-live="polite" aria-atomic="true">
      <div className="pathway" data-paused={index === 2}>
        <span><Laptop/>电脑</span>
        <i/>
        <span><example.icon/>{example.via}</span>
        <i/>
        <span><Smartphone/>手机</span>
      </div>
      <p>{example.text}</p>
    </div>
    <Link className="more" href={"/help/#" + example.guide}>查看工作原理 <ArrowRight size={16}/></Link>
  </div>;
}
