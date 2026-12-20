export type Region = { id: string; name: string; revenue: number; target: number; turnover: number; cities: City[] }
export type City = { id: string; name: string; revenue: number; target: number; turnover: number; stores: Store[]; hub: string }
export type Store = { id: string; name: string; revenue: number; target: number; turnover: number; hub: string }
export type Scope = { level: 'group' | 'region' | 'city' | 'store'; id?: string; name: string }

const store = (id: string, name: string, revenue: number, target: number, turnover: number, hub: string): Store => ({ id, name, revenue, target, turnover, hub })
const city = (id: string, name: string, revenue: number, target: number, turnover: number, hub: string, stores: Store[]): City => ({ id, name, revenue, target, turnover, hub, stores })

export const regions: Region[] = [
  { id: 'east', name: '华东', revenue: 3.42, target: 1.08, turnover: 38.4, cities: [city('shanghai', '上海', 1.78, 1.12, 35.2, '上海', [store('sh-01', '陆家嘴旗舰店', .72, 1.15, 32.1, '上海'), store('sh-02', '虹桥体验中心', .61, 1.08, 36.8, '上海'), store('sh-03', '浦东服务站', .45, 1.13, 37.4, '上海')]), city('hangzhou', '杭州', .94, 1.06, 40.1, '杭州', [store('hz-01', '钱江新城店', .52, 1.08, 39.4, '杭州'), store('hz-02', '西溪服务站', .42, 1.04, 41.0, '杭州')]), city('nanjing', '南京', .70, 1.05, 41.8, '南京', [store('nj-01', '新街口店', .38, 1.06, 42.1, '南京'), store('nj-02', '河西体验店', .32, 1.03, 41.5, '南京')])] },
  { id: 'south', name: '华南', revenue: 2.86, target: 1.05, turnover: 40.2, cities: [city('shenzhen', '深圳', 1.52, 1.08, 36.1, '深圳', [store('sz-01', '南山旗舰店', .69, 1.11, 34.6, '深圳'), store('sz-02', '福田体验中心', .51, 1.07, 36.9, '深圳'), store('sz-03', '宝安服务站', .32, 1.05, 37.2, '深圳')]), city('guangzhou', '广州', .89, 1.04, 42.4, '广州', [store('gz-01', '珠江新城店', .50, 1.08, 40.8, '广州'), store('gz-02', '番禺服务站', .39, 1.00, 44.1, '广州')]), city('hongkong', '香港', .45, 1.03, 44.3, '香港', [store('hk-01', '中环体验店', .45, 1.03, 44.3, '香港')])] },
  { id: 'north', name: '华北', revenue: 2.11, target: 1.02, turnover: 42.3, cities: [city('beijing', '北京', 1.35, 1.03, 40.2, '北京', [store('bj-01', '国贸旗舰店', .72, 1.05, 39.1, '北京'), store('bj-02', '中关村服务站', .63, 1.01, 41.3, '北京')]), city('tianjin', '天津', .76, 1.01, 45.0, '天津', [store('tj-01', '和平体验店', .42, 1.02, 44.0, '天津'), store('tj-02', '滨海服务站', .34, 1.00, 46.1, '天津')])] },
  { id: 'southwest', name: '西南', revenue: 1.18, target: .892, turnover: 46.7, cities: [city('chengdu', '成都', .72, .89, 45.6, '成都', [store('cd-01', '天府旗舰店', .42, .91, 43.8, '成都'), store('cd-02', '高新服务站', .30, .87, 48.4, '成都')]), city('kunming', '昆明', .46, .90, 48.2, '昆明', [store('km-01', '金马体验店', .46, .90, 48.2, '昆明')])] },
  { id: 'central', name: '华中', revenue: 1.66, target: 1.01, turnover: 41.0, cities: [city('wuhan', '武汉', .93, 1.02, 39.8, '武汉', [store('wh-01', '江汉路店', .51, 1.03, 38.7, '武汉'), store('wh-02', '光谷服务站', .42, 1.00, 41.1, '武汉')]), city('zhengzhou', '郑州', .73, 1.00, 42.4, '郑州', [store('zz-01', '二七体验店', .40, 1.01, 41.7, '郑州'), store('zz-02', '郑东服务站', .33, .99, 43.2, '郑州')])] },
  { id: 'northeast', name: '东北', revenue: 1.05, target: .94, turnover: 49.5, cities: [city('shenyang', '沈阳', .58, .95, 48.8, '沈阳', [store('sy-01', '中街旗舰店', .58, .95, 48.8, '沈阳')]), city('harbin', '哈尔滨', .47, .93, 50.4, '哈尔滨', [store('heb-01', '中央大街店', .47, .93, 50.4, '哈尔滨')])] },
  { id: 'northwest', name: '西北', revenue: 1.31, target: 1.00, turnover: 44.8, cities: [city('xian', '西安', .74, 1.01, 43.2, '西安', [store('xa-01', '高新旗舰店', .42, 1.04, 42.1, '西安'), store('xa-02', '曲江服务站', .32, .98, 44.5, '西安')]), city('urumqi', '乌鲁木齐', .57, .98, 46.4, '乌鲁木齐', [store('wl-01', '天山体验店', .57, .98, 46.4, '乌鲁木齐')])] },
]

export const categories = [
  ['智能设备', 34], ['云服务', 24], ['工业模组', 18], ['配件', 11], ['技术服务', 13],
] as const
export const months = ['1月','2月','3月','4月','5月','6月','7月','8月','9月','10月','11月','12月']
export const trend = { actual: [8.2, 8.8, 9.4, 10.1, 10.7, 11.4, 11.8, 12.2, 12.7, 13.0, 13.3, 13.59], target: [8.0, 8.6, 9.2, 9.8, 10.5, 11.1, 11.6, 12.1, 12.5, 12.9, 13.2, 13.45], forecast: [8.1, 8.7, 9.3, 10.0, 10.6, 11.2, 11.7, 12.0, 12.6, 13.1, 13.5, 13.8] }
export const cashflow = { receivable: [2.4,2.7,2.8,3.1,3.0,3.4,3.5,3.2,3.6,3.8,3.7,3.9], received: [2.1,2.4,2.6,2.7,2.9,3.0,3.3,3.1,3.4,3.5,3.6,3.8], operating: [-.3,-.1,.1,-.2,.2,.1,.3,.2,.4,.3,.5,.6] }
export const routes = [
  { id: 'r1', from: '上海', to: '鹿特丹', amount: 8.42, change: -1.2, alert: false }, { id: 'r2', from: '深圳', to: '洛杉矶', amount: 7.16, change: 3.4, alert: false }, { id: 'r3', from: '上海', to: '纽约', amount: 6.38, change: 1.1, alert: false }, { id: 'r4', from: '广州', to: '迪拜', amount: 4.92, change: 5.2, alert: false }, { id: 'r5', from: '成都', to: '莫斯科', amount: 2.64, change: -4.1, alert: true }, { id: 'r6', from: '香港', to: '新加坡', amount: 3.18, change: 2.8, alert: false }, { id: 'r7', from: '北京', to: '法兰克福', amount: 4.31, change: 1.5, alert: false }, { id: 'r8', from: '西安', to: '阿姆斯特丹', amount: 2.44, change: -0.8, alert: false }, { id: 'r9', from: '深圳', to: '悉尼', amount: 3.75, change: 4.6, alert: false }, { id: 'r10', from: '上海', to: '伦敦', amount: 5.06, change: 0.9, alert: false },
]
export const alerts = [
  { level: 'high', text: '西南大区达成率 89.2% 连续低于红线', time: '09:42' }, { level: 'high', text: '成都 → 莫斯科清关滞留，预计延误 18 小时', time: '09:38' }, { level: 'medium', text: '华北应收款逾期 0.32 亿元', time: '09:31' }, { level: 'good', text: '深圳门店销售创新高，单日达成 118%', time: '09:24' }, { level: 'medium', text: '云服务毛利下滑 1.6 个百分点', time: '09:16' }, { level: 'medium', text: '东北门店未交日报 2 家', time: '09:08' }, { level: 'high', text: '工业模组退货率超阈值 0.7%', time: '08:55' }, { level: 'good', text: '经营现金流转正，连续 6 周改善', time: '08:41' },
]
export const hubs: Record<string, [number, number]> = { 上海: [121.47, 31.23], 深圳: [114.06, 22.54], 北京: [116.4, 39.9], 广州: [113.26, 23.13], 香港: [114.17, 22.32], 新加坡: [103.82, 1.35], 法兰克福: [8.68, 50.11], 鹿特丹: [4.48, 51.92], 纽约: [-74, 40.71], 洛杉矶: [-118.24, 34.05], 迪拜: [55.27, 25.2], 莫斯科: [37.62, 55.75], 伦敦: [-.12, 51.5], 悉尼: [151.2, -33.87], 成都: [104.07, 30.67], 西安: [108.94, 34.34], 阿姆斯特丹: [4.9, 52.37] }

export function flattenNodes(scope: Scope): Array<Region | City | Store> {
  if (scope.level === 'group') return regions
  const region = regions.find(r => r.id === scope.id)
  if (!region) return regions
  if (scope.level === 'region') return region.cities
  const cityNode = region.cities.find(c => c.id === scope.id)
  return cityNode?.stores ?? region.cities
}
export function childrenOf(scope: Scope): Array<Region | City | Store> { return flattenNodes(scope) }
