export const products = [
  {
    id: 1,
    name: 'iPhone 18 Pro Max 256GB 勃艮第酒红色',
    brand: 'Apple',
    category: '手机',
    image: 'https://picsum.photos/seed/iphone18/500/360',
    specs: { CPU: 'A20 Pro', 内存: '12GB+256GB', 屏幕: '6.9英寸 OLED', 电池: '4800mAh' },
    lowestPrice: 10999,
    platforms: [
      { platform: '京东', price: 11299, coupon: 100, finalPrice: 11199, updateTime: '2026-12-17 10:00' },
      { platform: '苏宁易购', price: 11299, coupon: 300, finalPrice: 10999, updateTime: '2026-12-17 09:30' },
      { platform: '天猫', price: 11199, coupon: 200, finalPrice: 10999, updateTime: '2026-12-17 11:00' }
    ]
  },
  {
    id: 2,
    name: 'vivo X500 Pro Max 12GB+256GB',
    brand: 'vivo',
    category: '手机',
    image: 'https://picsum.photos/seed/vivo/500/360',
    specs: { CPU: '天玑9500', 内存: '12GB+256GB', 屏幕: '6.82英寸 2K', 电池: '6000mAh' },
    lowestPrice: 6959,
    platforms: [
      { platform: '京东', price: 7199, coupon: 200, finalPrice: 6999, updateTime: '2026-12-17 10:00' },
      { platform: '苏宁易购', price: 7099, coupon: 140, finalPrice: 6959, updateTime: '2026-12-17 09:40' },
      { platform: '天猫', price: 7099, coupon: 100, finalPrice: 6999, updateTime: '2026-12-17 09:20' }
    ]
  },
  {
    id: 3,
    name: '荣耀700 12GB+512GB',
    brand: '荣耀',
    category: '手机',
    image: 'https://picsum.photos/seed/honor/500/360',
    specs: { CPU: '骁龙8 Gen4', 内存: '12GB+512GB', 屏幕: '6.7英寸 OLED', 电池: '5400mAh' },
    lowestPrice: 3699,
    platforms: [
      { platform: '京东', price: 3899, coupon: 200, finalPrice: 3699, updateTime: '2026-12-17 08:30' },
      { platform: '苏宁易购', price: 3899, coupon: 150, finalPrice: 3749, updateTime: '2026-12-17 09:10' },
      { platform: '天猫', price: 3849, coupon: 100, finalPrice: 3749, updateTime: '2026-12-17 09:00' }
    ]
  },
  {
    id: 4,
    name: 'MacBook Air M4 13英寸 16GB+512GB',
    brand: 'Apple',
    category: '电脑',
    image: 'https://picsum.photos/seed/macbookm4/500/360',
    specs: { CPU: 'Apple M4', 内存: '16GB+512GB', 屏幕: '13.6英寸', 电池: '52.6Wh' },
    lowestPrice: 7999,
    platforms: [
      { platform: '京东', price: 8299, coupon: 300, finalPrice: 7999, updateTime: '2026-12-17 10:00' },
      { platform: '苏宁易购', price: 8299, coupon: 100, finalPrice: 8199, updateTime: '2026-12-17 09:00' },
      { platform: '天猫', price: 8199, coupon: 200, finalPrice: 7999, updateTime: '2026-12-17 09:50' }
    ]
  },
  {
    id: 5,
    name: '索尼 WH-1000XM6 降噪耳机',
    brand: 'Sony',
    category: '耳机',
    image: 'https://picsum.photos/seed/sonyxm6/500/360',
    specs: { 类型: '头戴式降噪', 续航: '30小时', 蓝牙: '5.4', 重量: '250g' },
    lowestPrice: 2399,
    platforms: [
      { platform: '京东', price: 2599, coupon: 200, finalPrice: 2399, updateTime: '2026-12-17 08:30' },
      { platform: '苏宁易购', price: 2599, coupon: 100, finalPrice: 2499, updateTime: '2026-12-17 09:10' },
      { platform: '天猫', price: 2549, coupon: 100, finalPrice: 2449, updateTime: '2026-12-17 09:20' }
    ]
  },
  {
    id: 6,
    name: '尼康 Z8 全画幅微单相机',
    brand: 'Nikon',
    category: '相机',
    image: 'https://picsum.photos/seed/nikonz8/500/360',
    specs: { 传感器: '全画幅 CMOS', 像素: '4570万', 视频: '8K 60p', 重量: '910g' },
    lowestPrice: 20349,
    platforms: [
      { platform: '京东', price: 20999, coupon: 650, finalPrice: 20349, updateTime: '2026-12-17 10:00' },
      { platform: '苏宁易购', price: 20999, coupon: 300, finalPrice: 20699, updateTime: '2026-12-17 09:00' },
      { platform: '天猫', price: 20899, coupon: 550, finalPrice: 20349, updateTime: '2026-12-17 09:30' }
    ]
  }
]

export const priceHistoryMap = {
  1: {
    dates: ['2026-11-01', '2026-11-10', '2026-11-20', '2026-12-01', '2026-12-10', '2026-12-17'],
    platforms: [
      { name: '京东', prices: [11699, 11599, 11499, 11299, 11299, 11199] },
      { name: '苏宁易购', prices: [11699, 11549, 11449, 11299, 11099, 10999] },
      { name: '天猫', prices: [11599, 11499, 11399, 11299, 11149, 10999] }
    ]
  },
  2: {
    dates: ['2026-11-01', '2026-11-10', '2026-11-20', '2026-12-01', '2026-12-10', '2026-12-17'],
    platforms: [
      { name: '京东', prices: [7499, 7399, 7299, 7199, 7099, 6999] },
      { name: '苏宁易购', prices: [7499, 7350, 7250, 7199, 7049, 6959] },
      { name: '天猫', prices: [7499, 7399, 7249, 7149, 7049, 6999] }
    ]
  },
  3: {
    dates: ['2026-11-01', '2026-11-10', '2026-11-20', '2026-12-01', '2026-12-10', '2026-12-17'],
    platforms: [
      { name: '京东', prices: [4099, 3999, 3899, 3899, 3799, 3699] },
      { name: '苏宁易购', prices: [4099, 3999, 3949, 3899, 3799, 3749] },
      { name: '天猫', prices: [4099, 3999, 3899, 3849, 3799, 3749] }
    ]
  },
  4: {
    dates: ['2026-11-01', '2026-11-10', '2026-11-20', '2026-12-01', '2026-12-10', '2026-12-17'],
    platforms: [
      { name: '京东', prices: [8699, 8599, 8499, 8299, 8199, 7999] },
      { name: '苏宁易购', prices: [8699, 8549, 8449, 8299, 8249, 8199] },
      { name: '天猫', prices: [8699, 8599, 8399, 8199, 8099, 7999] }
    ]
  },
  5: {
    dates: ['2026-11-01', '2026-11-10', '2026-11-20', '2026-12-01', '2026-12-10', '2026-12-17'],
    platforms: [
      { name: '京东', prices: [2699, 2599, 2599, 2499, 2449, 2399] },
      { name: '苏宁易购', prices: [2699, 2649, 2549, 2499, 2499, 2499] },
      { name: '天猫', prices: [2699, 2599, 2549, 2499, 2449, 2449] }
    ]
  },
  6: {
    dates: ['2026-11-01', '2026-11-10', '2026-11-20', '2026-12-01', '2026-12-10', '2026-12-17'],
    platforms: [
      { name: '京东', prices: [21999, 21699, 21399, 20999, 20699, 20349] },
      { name: '苏宁易购', prices: [21999, 21699, 21499, 20999, 20899, 20699] },
      { name: '天猫', prices: [21999, 21599, 21299, 20899, 20599, 20349] }
    ]
  }
}