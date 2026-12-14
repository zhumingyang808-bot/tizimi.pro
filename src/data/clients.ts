export interface ClientRecord {
  id: string;
  name: string;
  category: 'GUI 客户端' | '代理内核' | '移动端专属';
  platforms: string[];
  protocols: string[];
  difficulty: '新手友好' | '进阶可控' | '开发者/核心';
  license: string;
  officialUrl: string;
  summary: string;
  highlights: string[];
  guideSlug: string | null;
}

export const CLIENTS: ClientRecord[] = [
  {
    id: 'clash-verge-rev',
    name: 'Clash Verge Rev',
    category: 'GUI 客户端',
    platforms: ['Windows', 'macOS', 'Linux'],
    protocols: ['Shadowsocks', 'VMess', 'VLESS', 'Trojan', 'Hysteria2', 'TUIC'],
    difficulty: '新手友好',
    license: 'GPL-3.0 开源',
    officialUrl: 'https://github.com/clash-verge-rev/clash-verge-rev',
    summary: '基于 Tauri 与 Mihomo (Clash.Meta) 内核的跨平台桌面代理客户端，界面现代、分流规则完善，适合 Windows 与 macOS 主力使用。',
    highlights: ['原生支持 Mihomo 内核与 TUN 虚拟网卡模式', '支持订阅定时更新与配置文件覆写 (Merge/Script)', '中文界面直观，系统代理开关一键切换'],
    guideSlug: 'clash-verge-rev-guide',
  },
  {
    id: 'shadowrocket',
    name: 'Shadowrocket',
    category: '移动端专属',
    platforms: ['iPhone (iOS)', 'iPadOS', 'macOS (Apple Silicon)'],
    protocols: ['Shadowsocks', 'VMess', 'VLESS', 'Trojan', 'Hysteria2', 'WireGuard'],
    difficulty: '新手友好',
    license: 'App Store 付费应用（$2.99）',
    officialUrl: 'https://apps.apple.com/app/shadowrocket/id932747118',
    summary: 'iOS 生态最常用的轻量化网络代理工具（俗称小火箭），支持扫码导入订阅、延迟测速、分流规则配置及按需连接。',
    highlights: ['需使用非中国区 Apple ID 在 App Store 正版下载', '支持 URL Test 自动测速与故障转移分组', '支持本地规则重写与模块扩展'],
    guideSlug: 'shadowrocket-guide',
  },
  {
    id: 'v2rayn',
    name: 'v2rayN',
    category: 'GUI 客户端',
    platforms: ['Windows', 'Linux', 'macOS'],
    protocols: ['VLESS', 'VMess', 'Trojan', 'Shadowsocks', 'Hysteria2', 'Socks'],
    difficulty: '进阶可控',
    license: 'GPL-3.0 开源',
    officialUrl: 'https://github.com/2dust/v2rayN',
    summary: 'Windows 平台长期主流的开源多内核客户端，支持 Xray-core、sing-box 与 Mihomo 核心切换，适合需要精细控制路由的用户。',
    highlights: ['支持多内核热切换（Xray / sing-box / Mihomo）', '支持真连接延迟测试与批量节点测速', '内置基础分流与自定义路由规则编辑'],
    guideSlug: 'v2rayn-guide',
  },
  {
    id: 'v2rayng',
    name: 'v2rayNG',
    category: '移动端专属',
    platforms: ['Android'],
    protocols: ['VLESS', 'VMess', 'Trojan', 'Shadowsocks', 'Hysteria2', 'WireGuard'],
    difficulty: '新手友好',
    license: 'GPL-3.0 开源',
    officialUrl: 'https://github.com/2dust/v2rayNG',
    summary: 'Android 端高兼容性开源代理客户端，体积小巧、省电稳定，支持直接粘贴或扫码导入主流机场订阅链接。',
    highlights: ['官方 GitHub Release 与 Google Play 双渠道分发', '支持分应用代理（指定特定 App 走直连或代理）', '兼容 Xray 与 sing-box 常见新协议'],
    guideSlug: 'v2rayng-guide',
  },
  {
    id: 'flclash',
    name: 'FlClash',
    category: 'GUI 客户端',
    platforms: ['Windows', 'macOS', 'Linux', 'Android'],
    protocols: ['Shadowsocks', 'VMess', 'VLESS', 'Trojan', 'Hysteria2'],
    difficulty: '新手友好',
    license: 'GPL-3.0 开源',
    officialUrl: 'https://github.com/chen08209/FlClash',
    summary: '基于 Flutter 构建的多端统一 ClashMeta 客户端，桌面与安卓界面风格一致，开箱即用。',
    highlights: ['一套操作逻辑覆盖 Windows、macOS 与 Android', '内置 Mihomo 内核，支持 TUN 模式与 WebDAV 配置同步', '轻量流畅，学习成本低'],
    guideSlug: 'flclash-vs-singbox',
  },
  {
    id: 'sing-box',
    name: 'sing-box',
    category: '代理内核',
    platforms: ['Windows', 'macOS', 'Linux', 'iOS', 'Android'],
    protocols: ['VLESS', 'VMess', 'Trojan', 'Hysteria2', 'TUIC', 'ShadowTLS'],
    difficulty: '开发者/核心',
    license: 'GPL-3.0 开源',
    officialUrl: 'https://sing-box.sagernet.org/',
    summary: '新一代高性能通用代理平台与底层核心，广泛用于现代客户端底座及路由器/Linux 服务端部署，原生支持多协议与精细路由。',
    highlights: ['JSON 配置结构统一，内存占用与并发性能优异', '提供官方 iOS / macOS / Android 图形客户端（SFI / SFM / SFA）', '协议跟进迅速，适合技术用户与跨平台统一配置'],
    guideSlug: 'flclash-vs-singbox',
  },
  {
    id: 'mihomo',
    name: 'Mihomo',
    category: '代理内核',
    platforms: ['Windows', 'macOS', 'Linux', 'OpenWrt'],
    protocols: ['Shadowsocks', 'VMess', 'VLESS', 'Trojan', 'Hysteria2', 'TUIC'],
    difficulty: '开发者/核心',
    license: 'GPL-3.0 开源',
    officialUrl: 'https://github.com/MetaCubeX/mihomo',
    summary: '原 Clash.Meta 内核的延续版本，是目前 Clash Verge Rev、FlClash、Clash Party 等主流桌面客户端共同依赖的底层核心。',
    highlights: ['完整兼容 Clash YAML 订阅格式并扩展 VLESS/Hysteria2', '内置 Fake-IP、TUN 与 Sniffer 域名嗅探能力', '生态工具链成熟，适合机场订阅开箱使用'],
    guideSlug: null,
  },
  {
    id: 'quantumult-x',
    name: 'Quantumult X',
    category: '移动端专属',
    platforms: ['iPhone (iOS)', 'iPadOS', 'macOS (Apple Silicon)'],
    protocols: ['Shadowsocks', 'VMess', 'Trojan', 'HTTP/SOCKS5'],
    difficulty: '进阶可控',
    license: 'App Store 付费应用（$7.99）',
    officialUrl: 'https://apps.apple.com/app/quantumult-x/id1443988620',
    summary: '功能强大的 iOS 网络调试与规则分流客户端，支持脚本重写、策略组图标与精细化流量分流，适合进阶苹果用户。',
    highlights: ['支持资源解析器转换多种机场订阅格式', '内置强大的 HTTP Rewrite 与网络抓包调试能力', '策略组可视化程度高，长期稳定性口碑良好'],
    guideSlug: null,
  },
];
