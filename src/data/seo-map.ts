export interface SeoRouteEntry {
  path: string;
  intent: string;
  primaryKeyword: string;
  secondaryKeywords: string[];
  pageType: 'home' | 'hub' | 'guide' | 'review' | 'brand' | 'tool' | 'legal';
  indexable: boolean;
}

export const SEO_ROUTE_MAP: SeoRouteEntry[] = [
  {
    path: '/',
    intent: '全站总入口：2026–2027 梯子推荐与选购导航',
    primaryKeyword: '梯子推荐',
    secondaryKeywords: ['2026梯子推荐', '2027梯子推荐', '翻墙梯子推荐'],
    pageType: 'home',
    indexable: true,
  },
  {
    path: '/tuijian/',
    intent: '梯子推荐与机场排行榜核心承接页',
    primaryKeyword: '机场排行榜',
    secondaryKeywords: ['机场推荐', '好用的梯子', '稳定机场推荐'],
    pageType: 'hub',
    indexable: true,
  },
  {
    path: '/reviews/',
    intent: '重点品牌深度评测与全量品牌库索引',
    primaryKeyword: '机场评测',
    secondaryKeywords: ['梯子评测', '机场对比'],
    pageType: 'hub',
    indexable: true,
  },
  {
    path: '/compare/',
    intent: '月付/年付/一次性套餐价格与每 GB 成本比较',
    primaryKeyword: '机场套餐',
    secondaryKeywords: ['便宜机场', '性价比机场', '机场套餐价格'],
    pageType: 'hub',
    indexable: true,
  },
  {
    path: '/clients/',
    intent: '四大设备与主流客户端软件下载/教程索引',
    primaryKeyword: '梯子软件',
    secondaryKeywords: ['手机梯子', '电脑梯子', 'Clash教程', '小火箭教程'],
    pageType: 'hub',
    indexable: true,
  },
  {
    path: '/knowledge/',
    intent: '代理协议、专线架构与 IP 类型科普中心',
    primaryKeyword: '机场节点',
    secondaryKeywords: ['专线机场', '机场订阅'],
    pageType: 'hub',
    indexable: true,
  },
  {
    path: '/troubleshooting/',
    intent: '客户端连不上、403 与速度慢等故障排查中心',
    primaryKeyword: '梯子连不上',
    secondaryKeywords: ['订阅更新失败', '节点延迟低但慢'],
    pageType: 'hub',
    indexable: true,
  },
  {
    path: '/ai-streaming/',
    intent: 'AI 工具与流媒体网络条件专题中心',
    primaryKeyword: 'AI梯子',
    secondaryKeywords: ['ChatGPT网络条件', 'Netflix流媒体带宽'],
    pageType: 'hub',
    indexable: true,
  },
  {
    path: '/tools/',
    intent: '六大套餐/流量/倍率/带宽实用计算工具箱',
    primaryKeyword: '机场流量计算器',
    secondaryKeywords: ['每GB成本计算', '流量倍率换算'],
    pageType: 'tool',
    indexable: true,
  },
];
