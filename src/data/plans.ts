// 各机场入门套餐（整理自各机场官网套餐，2026-12-23 复核）
// month：最便宜的月付套餐；year：最便宜的年付套餐（流量为每月）；once：最便宜的不限时 / 一次性流量包
import { brands, type Brand } from './brands';

export interface Plan { name: string; price: number; gb: number }
export interface PlanSet {
  month?: Plan;
  year?: Plan;
  once?: Plan;
  quarter?: Plan;
  promo?: string;
  note?: string;
}

export const UPDATED = '2026-12-23';
export const UPDATED_LABEL = '2026 年 12 月 23 日';
export const UPDATED_MONTH = '2026年12月';

export const plans: Record<string, PlanSet> = {
  weifeng: { month: { name: '乘风', price: 25, gb: 200 }, year: { name: '清风', price: 99, gb: 60 }, once: { name: '微风·不限时', price: 100, gb: 100 }, promo: 'weifeng90' },
  'feimao-yun': { month: { name: '星耀版', price: 25, gb: 150 }, year: { name: '学生版', price: 84, gb: 50 }, once: { name: '不限时套餐', price: 680, gb: 1000 }, promo: 'flycat888' },
  firefly: { month: { name: 'Firefly Lite', price: 25, gb: 150 }, year: { name: '年付版', price: 96, gb: 60 }, once: { name: 'Firefly 不限时', price: 100, gb: 100 }, promo: 'firefly' },
  wuyou: { month: { name: '舒心', price: 25, gb: 160 }, year: { name: 'MINI', price: 79, gb: 50 }, once: { name: '100G 永久不限时', price: 98, gb: 100 }, promo: 'wuyou666', note: '优惠码 wuyou666 不适用于 ¥79 的 MINI 年付套餐' },
  'kuajie-yun': { month: { name: '轻云 Lite', price: 20, gb: 120 }, quarter: { name: '轻云 Lite 季付特惠', price: 43, gb: 120 }, year: { name: '跨界年付版', price: 96, gb: 60 }, once: { name: '不限时包', price: 200, gb: 300 }, promo: 'kuajie', note: '优惠码 kuajie 只限新用户首次消费，续费可用 kuajie80' },
  lingmao: { month: { name: '月付 Small', price: 25, gb: 150 }, quarter: { name: '季付 Small', price: 65, gb: 150 }, year: { name: '年付小包', price: 85, gb: 45 }, once: { name: '不限时 Small', price: 100, gb: 100 }, promo: 'lingmao', note: '优惠码 lingmao 不适用于年付小包' },
  shanyue: { month: { name: '闪动 Flicker', price: 24, gb: 150 }, year: { name: '闪跃年付版', price: 96, gb: 60 }, once: { name: '闪跃不限时版', price: 150, gb: 100 }, promo: 'shanyue' },
  'jilian-cloud': { month: { name: '基础套餐', price: 18, gb: 100 }, year: { name: '限时年付套餐体验', price: 96, gb: 60 }, once: { name: '不限时套餐', price: 399, gb: 600 }, promo: 'JLY888', note: '官网注明不接受退款，福建、新疆地区谨慎下单' },
  u1s1: { month: { name: '普通人真够了包', price: 20, gb: 120 }, year: { name: '就是好用包', price: 96, gb: 60 }, once: { name: '不限时包', price: 300, gb: 500 }, promo: 'U1S1', note: '优惠码 U1S1 不适用于 ¥96 年付包' },
  flyv: { month: { name: '入门方案', price: 25, gb: 150 }, year: { name: '年付标准轻量版', price: 99, gb: 65 }, once: { name: '单次轻量版 · 小流量包', price: 189, gb: 130 }, promo: 'fly20' },
  flybit: { month: { name: '每月 128G', price: 15, gb: 128 }, quarter: { name: '每月 128G 季付', price: 42, gb: 128 }, year: { name: '每月 128G 年付', price: 148, gb: 128 }, once: { name: '不限时 128G', price: 36, gb: 128 }, promo: 'flybit', note: '周期套餐限 30–50 台设备，官网提示先试用没问题再下单' },
  xsus: { month: { name: 'P-Small', price: 12, gb: 168 }, once: { name: 'P-188G 不限时', price: 65, gb: 188 }, note: '所有套餐限不超过 5 个 IP 同时使用，流量不可叠加' },
  kuaili: { month: { name: '月狸月付小套餐', price: 15, gb: 50 }, year: { name: '森狸年付小套餐', price: 120, gb: 30 }, promo: 'kuaili996' },
  'shanshui-cloud': { month: { name: '100G/月-琴', price: 12, gb: 100 }, quarter: { name: '128G 轻量套餐', price: 33, gb: 128 }, year: { name: '64G 轻量套餐', price: 77, gb: 64 }, once: { name: '100G 不限时-梅兰', price: 99, gb: 100 }, promo: '2026888' },
  'sogo-yun': { month: { name: '基础版', price: 25, gb: 150 }, year: { name: '小包-年付版', price: 98, gb: 60 }, once: { name: '基础餐不限时版', price: 120, gb: 120 }, promo: 'sogo10000' },
  'yuzhou-cloud': { month: { name: '行星基础版', price: 25, gb: 160 }, year: { name: '星云年付小包', price: 96, gb: 60 }, once: { name: '行星基础版（不限时）', price: 110, gb: 120 }, promo: 'YUZHOU553', note: '优惠码 YUZHOU553 限新用户，老用户可用 yuzhou（9 折）或 yuzhouyun（9.5 折）' },
  'lingdong-cloud': { month: { name: '拂风', price: 20, gb: 100 }, year: { name: '穿云', price: 99, gb: 70 }, once: { name: '闲云（小流量包）', price: 199, gb: 150 }, promo: 'ld888' },
  'laomao-cloud': { month: { name: 'E 套餐', price: 40, gb: 300 }, quarter: { name: 'B 套餐', price: 45, gb: 50 } },
  ermao: { month: { name: '白猫套餐', price: 20, gb: 130 }, year: { name: '二猫年付小包', price: 96, gb: 60 }, once: { name: '不限时套餐', price: 100, gb: 100 }, promo: 'ermao888' },
  sujie: { month: { name: '单月试用', price: 15, gb: 50 }, year: { name: '限时年付', price: 90, gb: 70 }, note: '¥15 单月试用不参加优惠；老用户季付及以上可用优惠码 xf888（8 折）' },
  'flashget-cloud': { once: { name: '试用套餐', price: 6.8, gb: 20 }, note: '永久流量包标准套餐 ¥24 / 100GB；另有日享包（包月 ¥28 / 30 天，每日上限 60GB），因每日额度不能累计，未计入月付比较' },
  xxyun: { month: { name: '初级—月付 100G', price: 9.99, gb: 100 }, year: { name: '初级 年付', price: 89.99, gb: 100 }, promo: 'xxyun', note: '月付另有 ¥19.9 / 300GB、¥39.9 / 1000GB；优惠码 xxyun 只能用一次' },
  yifan: { month: { name: '轻享版', price: 20, gb: 150 }, quarter: { name: '轻享版限时季付', price: 48, gb: 150 }, year: { name: '98¥ · 年付小包', price: 98, gb: 60 }, once: { name: '轻享版 · 不限时包', price: 100, gb: 100 }, promo: '1FLYYUN' },
  edgenova: { month: { name: '限时体验月付小包', price: 15, gb: 50 }, year: { name: '限时年付', price: 98, gb: 45 }, once: { name: '永久不限时 100G', price: 100, gb: 100 }, promo: 'EGS101', note: '¥15 体验月付不参加优惠；半年付及以上用优惠码 EGS11（8 折），半年付以下用 EGS101（85 折）' },
  xingdaomeng: { month: { name: '超量 150G', price: 25, gb: 150 }, year: { name: '高校套餐', price: 96, gb: 60 }, once: { name: '永久不限时 100', price: 100, gb: 100 }, promo: 'nmw888' },
  'qipao-cloud': { month: { name: '包月套餐', price: 9.9, gb: 100 }, once: { name: '200G 流量包', price: 30, gb: 200 } },
  'quanqiu-cloud': { month: { name: 'BGP 智能优化 · 入门方案', price: 20, gb: 120 }, year: { name: '轻量版', price: 99, gb: 59 }, once: { name: '不限时轻量包', price: 100, gb: 100 }, promo: 'qq88' },
  guangsu: { month: { name: '极速 A 版', price: 25, gb: 168 }, year: { name: '轻量 B 版', price: 99, gb: 69 }, once: { name: '致敬斯诺克 147 永久 C 套餐', price: 147, gb: 247 }, promo: 'AMM', note: '轻量 B 版和 147 永久套餐属于特殊套餐，不支持优惠码' },
  'invisible-man': { month: { name: '白银纪元', price: 24, gb: 144 }, year: { name: '星耀风暴 365 天不熄', price: 109, gb: 80 }, once: { name: '一次性小流量', price: 229, gb: 160 }, note: '一次性流量包限制设备数（小流量包 1 台、标准包 2 台、精英包 3 台）' },
  'weitu-cloud': { month: { name: '普通版', price: 24.9, gb: 165 }, year: { name: '年付版限量款', price: 79.9, gb: 45 }, once: { name: '永久不限时 100G', price: 100, gb: 100 }, promo: 'rabbit', note: '优惠码 rabbit 限新用户首次使用，不适用于 ¥79.9 年付限量款' },
  muguang: { month: { name: '基础版', price: 20, gb: 120 }, year: { name: '年付轻量版', price: 109, gb: 70 }, once: { name: '不限时轻量包', price: 219, gb: 150 }, promo: 'mm88' },
  guangnian: { month: { name: '入门版', price: 18, gb: 110 }, year: { name: '年付限时套餐', price: 89, gb: 50 }, note: '官网注明不提供退款' },
  'kexin-cloud': { month: { name: '月付小包', price: 15, gb: 60 }, year: { name: '年费小礼包', price: 96, gb: 60 }, once: { name: '轻量不限时', price: 50, gb: 50 }, promo: 'kxy80' },
  jiuyun: { month: { name: '招财版', price: 6, gb: 150 }, quarter: { name: '季付 200G 特惠', price: 18, gb: 200 }, year: { name: '年付 200G 特惠', price: 68, gb: 200 }, once: { name: '不限时 100G 来财版', price: 36, gb: 100 }, promo: '9yun', note: '各套餐限 3–5 台设备同时使用' },
  'tizi-cloud': { month: { name: '初阶网络 · 基础视界', price: 25, gb: 125 }, year: { name: '天梯随行 · 年度保活', price: 89, gb: 60 }, once: { name: '永不限时轻量包', price: 169, gb: 120 }, promo: '2hy85', note: '年付及以上改用优惠码 2hy80（8 折），年付以下用 2hy85（85 折）' },
  'langwang-cloud': { month: { name: '入门', price: 30, gb: 150 }, year: { name: '年付标准', price: 119, gb: 80 }, once: { name: '小流量包', price: 239, gb: 180 }, promo: 'lw888' },
  'jisu-cloud': { month: { name: '新人体验套餐', price: 15, gb: 200 }, quarter: { name: '季付-1000G', price: 90, gb: 1000 }, once: { name: '不限时间-1000G', price: 329, gb: 1000 }, note: '¥15 体验套餐只限新用户、不能续费，常规月付是 ¥30 / 1000GB；此前官网曾标注部分节点 10 倍流量倍率，购买前请在后台确认节点倍率' },
  dageyun: { month: { name: '单月套餐 A', price: 19.9, gb: 100 }, year: { name: '年付 300G', price: 199, gb: 300 }, note: '年付 ¥199 每月 300GB' },
};

export const planOf = (slug: string): PlanSet => plans[slug] ?? {};

/** 折合每月价格（用于排序比较） */
export const monthlyEq = (p: PlanSet): number | null => {
  const c: number[] = [];
  if (p.month) c.push(p.month.price);
  if (p.year) c.push(p.year.price / 12);
  if (p.quarter) c.push(p.quarter.price / 3);
  return c.length ? Math.min(...c) : null;
};

/** 月付套餐每 GB 单价 */
export const perGB = (p: Plan) => p.price / p.gb;

export const yuan = (n: number) => `¥${Number.isInteger(n) ? n : n.toFixed(2).replace(/0$/, '')}`;
export const fmtGB = (gb: number) => (gb >= 1000 ? `${(gb / 1000).toFixed(gb % 1000 ? 1 : 0)}TB` : `${gb}GB`);
export const monthLabel = (p: PlanSet) => (p.month ? `${yuan(p.month.price)}/月 · ${fmtGB(p.month.gb)}` : '无月付');
export const yearLabel = (p: PlanSet) => (p.year ? `${yuan(p.year.price)}/年 · 每月${fmtGB(p.year.gb)}` : '—');
export const entryLabel = (p: PlanSet) => {
  if (p.month) return monthLabel(p);
  if (p.year) return `${yuan(p.year.price)}/年（折合 ${yuan(Math.round((p.year.price / 12) * 10) / 10)}/月）`;
  if (p.quarter) return `${yuan(p.quarter.price)}/季`;
  if (p.once) return `${yuan(p.once.price)} 不限时 ${fmtGB(p.once.gb)}`;
  return '以官网为准';
};

export interface Row { brand: Brand; plan: PlanSet; eq: number | null }
export const rows: Row[] = brands.map((brand) => ({ brand, plan: planOf(brand.slug), eq: monthlyEq(planOf(brand.slug)) }));

/** 有月付套餐的机场，按月付入门价从低到高 */
export const byMonthPrice = rows.filter((r) => r.plan.month).sort((a, b) => a.plan.month!.price - b.plan.month!.price || a.brand.rank - b.brand.rank);
/** 有年付套餐的机场，按年付价格从低到高 */
export const byYearPrice = rows.filter((r) => r.plan.year).sort((a, b) => a.plan.year!.price - b.plan.year!.price || a.brand.rank - b.brand.rank);
/** 月付套餐每 GB 单价从低到高 */
export const byPerGB = rows.filter((r) => r.plan.month).sort((a, b) => perGB(a.plan.month!) - perGB(b.plan.month!) || a.brand.rank - b.brand.rank);
