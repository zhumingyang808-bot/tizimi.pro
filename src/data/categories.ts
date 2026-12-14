export interface CategoryMeta {
  id: string;
  name: string;
  hubUrl: string;
  description: string;
  badge: string;
}

export const CATEGORIES: CategoryMeta[] = [
  {
    id: 'tuijian',
    name: '梯子推荐',
    hubUrl: '/tuijian/',
    description: '2026–2027 热门梯子、机场排行榜与不同预算/场景选购依据',
    badge: '核心专题',
  },
  {
    id: 'reviews',
    name: '机场评测',
    hubUrl: '/reviews/',
    description: '六大重点品牌深度剖析与 30 家收录品牌标准化参数库',
    badge: '品牌深评',
  },
  {
    id: 'devices',
    name: '设备指南',
    hubUrl: '/clients/',
    description: 'Windows、Mac、iPhone 与 Android 四大平台梯子与客户端选择',
    badge: '设备适配',
  },
  {
    id: 'clients',
    name: '客户端教程',
    hubUrl: '/clients/',
    description: 'Clash Verge Rev、Shadowrocket、v2rayN、v2rayNG 与 sing-box 使用指引',
    badge: '软件教程',
  },
  {
    id: 'pricing',
    name: '套餐消费',
    hubUrl: '/compare/',
    description: '月付、年付、一次性不限时、流量倍率与每 GB 实际成本拆解',
    badge: '费用对比',
  },
  {
    id: 'knowledge',
    name: '网络知识',
    hubUrl: '/knowledge/',
    description: 'IPLC/IEPL 专线、IP 类型与 AI/流媒体网络使用条件说明',
    badge: '原理科普',
  },
  {
    id: 'troubleshooting',
    name: '故障排查',
    hubUrl: '/troubleshooting/',
    description: '连不上、延迟低但网页慢、订阅 403 与断网恢复等实战排查',
    badge: '排障手册',
  },
  {
    id: 'risk',
    name: '风险避坑',
    hubUrl: '/risk/',
    description: '机场跑路风险信号识别与多年预付套餐成本边界分析',
    badge: '消费风控',
  },
];

export const DEVICE_CARDS = [
  {
    id: 'windows',
    title: 'Windows 电脑',
    subtitle: '办公主力 · 多协议兼容',
    summary: '桌面环境以系统代理 + TUN 虚拟网卡为主，适合长期办公、开发文档检索与 AI 网页端工作流。',
    clients: ['Clash Verge Rev', 'v2rayN', 'FlClash'],
    commonIssue: '关闭软件后残留系统代理导致断网',
    href: '/guides/windows-tizi-guide/',
    accent: '#2455E6',
  },
  {
    id: 'macos',
    title: 'Mac 电脑',
    subtitle: 'Apple Silicon · 低功耗静默',
    summary: 'macOS 用户兼顾续航与代理稳定性，支持通用桌面客户端或直接运行 iPad/iOS 兼容版本。',
    clients: ['Clash Verge Rev', 'FlClash', 'sing-box'],
    commonIssue: '系统扩展权限未授予导致增强模式无法接管终端',
    href: '/guides/mac-tizi-guide/',
    accent: '#173BB3',
  },
  {
    id: 'iphone',
    title: 'iPhone 手机',
    subtitle: 'App Store · 按需连接',
    summary: 'iOS 系统限制严格，需使用海外区 Apple ID 下载正版代理工具，并搭配规则分流节省电量与流量。',
    clients: ['Shadowrocket', 'Quantumult X', 'sing-box'],
    commonIssue: '国区账号无法搜到小火箭或订阅导入格式不匹配',
    href: '/guides/iphone-tizi-guide/',
    accent: '#10204A',
  },
  {
    id: 'android',
    title: 'Android 手机',
    subtitle: '分应用代理 · 开源灵活',
    summary: '安卓生态支持开源客户端直接安装与分应用代理，可精细指定仅海外应用走代理通道。',
    clients: ['v2rayNG', 'FlClash', 'sing-box'],
    commonIssue: '后台被系统省电策略清理导致锁屏断连',
    href: '/guides/android-tizi-guide/',
    accent: '#C99B58',
  },
];

export const SCENARIO_CARDS = [
  {
    id: 'daily',
    title: '日常浏览与资料检索',
    need: '稳定打开海外搜索、技术文档与常用社交网页',
    focus: '月付弹性、基础节点可用率与 1 倍倍率透明计费',
    trafficRef: '每月 50–100GB 即可满足',
    href: '/guides/100gb-traffic-enough/',
  },
  {
    id: 'ai',
    title: 'AI 工具工作流',
    need: '高频访问 ChatGPT、Claude、Gemini 等对话与编程工具',
    focus: '出口 IP 洁净度、支持地区分布及长连接不断流',
    trafficRef: '纯文本与代码交互每月约 30–80GB',
    href: '/guides/chatgpt-gemini-claude-network/',
  },
  {
    id: 'streaming',
    title: '海外高清影音',
    need: '流畅观看 YouTube 1080p/4K、Netflix 与 Disney+ 内容',
    focus: '晚高峰带宽余量、流媒体区域支持与大流量包成本',
    trafficRef: '4K 视频每小时约 7GB，建议 150GB+ 起步',
    href: '/guides/youtube-netflix-bandwidth-traffic/',
  },
  {
    id: 'office',
    title: '跨境电商与海外办公',
    need: '固定地区出口、企业邮件与海外店铺后台登录',
    focus: '专线稳定性、静态住宅 IP 可选性及多终端兼容',
    trafficRef: '按团队终端数选择 150–500GB',
    href: '/guides/native-residential-datacenter-ip/',
  },
  {
    id: 'multi-device',
    title: '多设备协同使用',
    need: '电脑、手机、平板与路由器同时保持在线',
    focus: '客户端同时在线设备数限制与跨端配置同步',
    trafficRef: '多端叠加建议 150–300GB/月',
    href: '/tuijian/',
  },
  {
    id: 'backup',
    title: '低频与应急备用',
    need: '偶尔查阅资料或作为主力线路故障时的第二方案',
    focus: '一次性不限时流量包或低价轻量年付套餐',
    trafficRef: '50–100GB 一次性包或轻量年付',
    href: '/guides/monthly-yearly-onetime-plans/',
  },
];
