/* ==========================================================================
   找车 ZhaoChe · 模拟数据（页面间保持一致，可跨页引用同一单号）
   ========================================================================== */
(function (global) {
  'use strict';
  var M = {};

  /* ---------- 基础字典 ---------- */
  M.CATEGORY = [
    { code: 'HRC', name: '热轧卷板', unit: '卷', crane: true, tarp: false, color: '#ff6b2c' },
    { code: 'CRC', name: '冷轧卷板', unit: '卷', crane: true, tarp: true, color: '#0ea5e9' },
    { code: 'PLATE', name: '中厚板', unit: '件', crane: true, tarp: false, color: '#64748b' },
    { code: 'REBAR', name: '螺纹钢', unit: '捆', crane: true, tarp: false, color: '#1b5af5' },
    { code: 'WIRE', name: '高线盘圆', unit: '捆', crane: true, tarp: false, color: '#7c5cfc' },
    { code: 'HBEAM', name: 'H型钢', unit: '支', crane: true, tarp: false, color: '#0fa968' },
    { code: 'ANGLE', name: '角槽钢', unit: '支', crane: true, tarp: false, color: '#f59e0b' },
    { code: 'GI', name: '镀锌板卷', unit: '件', crane: true, tarp: true, color: '#e5484d' },
    { code: 'PIPE', name: '无缝管', unit: '支', crane: true, tarp: false, color: '#8b95a8' }
  ];

  M.VEHICLE = [
    { code: 'V96', name: '9.6m 平板', cap: 18, len: 9.6 },
    { code: 'V13', name: '13m 高栏', cap: 28, len: 13 },
    { code: 'V175', name: '17.5m 半挂平板', cap: 35, len: 17.5 },
    { code: 'V175L', name: '17.5m 低平板', cap: 38, len: 17.5 },
    { code: 'VCR', name: '9.6m 随车吊', cap: 12, len: 9.6 }
  ];

  M.WAREHOUSE = [
    { id: 'WH01', name: '无锡东方钢材城 · 3 号库', city: '无锡', crane: true, x: 30, y: 30 },
    { id: 'WH02', name: '上海宝山钢领仓储', city: '上海', crane: true, x: 64, y: 34 },
    { id: 'WH03', name: '上海嘉定沪杨库', city: '上海', crane: true, x: 60, y: 28 },
    { id: 'WH04', name: '佛山乐从钢铁世界库', city: '佛山', crane: true, x: 22, y: 74 },
    { id: 'WH05', name: '天津大无缝仓储', city: '天津', crane: true, x: 40, y: 12 }
  ];

  /* ---------- 采购订单（由现货交易平台同步） ---------- */
  M.purchaseOrders = [
    { no: 'PO2408150231', buyer: '宏远钢构', cat: 'HRC', spec: 'Q235B 3.0*1250*C', weight: 12.6, qty: 2, wh: 'WH01', dest: '苏州市吴中区越溪工业园', destCity: '苏州', amount: 43218, ready: '08-16 08:00', sync: '08-15 14:22', converted: false, canPool: true },
    { no: 'PO2408150244', buyer: '宏远钢构', cat: 'REBAR', spec: 'HRB400E Φ20 9m', weight: 8.4, qty: 4, wh: 'WH01', dest: '常州市武进区西太湖', destCity: '常州', amount: 28812, ready: '08-16 08:00', sync: '08-15 15:04', converted: false, canPool: true },
    { no: 'PO2408150267', buyer: '宏远钢构', cat: 'HBEAM', spec: 'Q355B HW200*200 12m', weight: 15.2, qty: 26, wh: 'WH02', dest: '杭州市萧山区临江园区', destCity: '杭州', amount: 60192, ready: '08-16 13:00', sync: '08-15 16:31', converted: false, canPool: true },
    { no: 'PO2408150288', buyer: '宏远钢构', cat: 'GI', spec: 'DX51D+Z 0.5*1000*C', weight: 6.2, qty: 8, wh: 'WH02', dest: '宁波市北仑区大港工业城', destCity: '宁波', amount: 30380, ready: '08-17 09:00', sync: '08-15 17:12', converted: false, canPool: true },
    { no: 'PO2408140156', buyer: '宏远钢构', cat: 'PLATE', spec: 'Q235B 20*2200*8000', weight: 22.8, qty: 12, wh: 'WH01', dest: '南通市通州区先锋镇', destCity: '南通', amount: 79572, ready: '08-16 08:00', sync: '08-14 11:08', converted: true, canPool: false },
    { no: 'PO2408140178', buyer: '宏远钢构', cat: 'CRC', spec: 'SPCC 1.0*1250*C', weight: 9.8, qty: 2, wh: 'WH03', dest: '嘉兴市秀洲区洪合镇', destCity: '嘉兴', amount: 44982, ready: '08-16 10:00', sync: '08-14 13:45', converted: true, canPool: true },
    { no: 'PO2408140192', buyer: '宏远钢构', cat: 'ANGLE', spec: 'Q235B ∠63*6 6m', weight: 5.6, qty: 42, wh: 'WH01', dest: '苏州市相城区黄埭镇', destCity: '苏州', amount: 19488, ready: '08-16 08:00', sync: '08-14 15:20', converted: false, canPool: true },
    { no: 'PO2408140205', buyer: '宏远钢构', cat: 'WIRE', spec: 'HPB300 Φ8 盘圆', weight: 7.2, qty: 3, wh: 'WH01', dest: '无锡市锡山区东北塘', destCity: '无锡', amount: 24336, ready: '08-16 08:00', sync: '08-14 16:02', converted: false, canPool: true },
    { no: 'PO2408130077', buyer: '宏远钢构', cat: 'PIPE', spec: '20# Φ108*6 6m', weight: 4.8, qty: 32, wh: 'WH05', dest: '沧州市运河区工业区', destCity: '沧州', amount: 27360, ready: '08-16 14:00', sync: '08-13 09:31', converted: true, canPool: true },
    { no: 'PO2408130089', buyer: '宏远钢构', cat: 'HRC', spec: 'SPHC 2.75*1500*C', weight: 24.5, qty: 4, wh: 'WH02', dest: '杭州市余杭区良渚', destCity: '杭州', amount: 85015, ready: '08-16 13:00', sync: '08-13 10:55', converted: true, canPool: false },
    { no: 'PO2408120041', buyer: '宏远钢构', cat: 'REBAR', spec: 'HRB400E Φ25 12m', weight: 31.2, qty: 12, wh: 'WH01', dest: '泰州市高港区永安洲', destCity: '泰州', amount: 105768, ready: '08-15 08:00', sync: '08-12 14:20', converted: true, canPool: false },
    { no: 'PO2408120058', buyer: '宏远钢构', cat: 'HBEAM', spec: 'Q235B HN300*150 12m', weight: 11.4, qty: 18, wh: 'WH04', dest: '广州市番禺区大石街', destCity: '广州', amount: 44574, ready: '08-16 09:00', sync: '08-12 16:40', converted: false, canPool: true }
  ];

  /* ---------- 运输需求 ---------- */
  M.demands = [
    { no: 'TD24081500231', po: 'PO2408150231', cat: 'HRC', weight: 12.6, qty: '2 卷', wh: 'WH01', whName: '无锡东方钢材城·3号库', from: '无锡', to: '苏州', dest: '吴中区越溪工业园', vehicle: 'V175', dist: 86, status: 'POOLING', pool: true, group: 'CP240815003', bids: 0, ref: 1180, cap: 1420, win: '08-16 08:00~18:00', arrive: '08-17 12:00', crane: true, tarp: false, created: '08-15 14:40', buyer: '宏远钢构', owner: '陈志远' },
    { no: 'TD24081500244', po: 'PO2408150244', cat: 'REBAR', weight: 8.4, qty: '4 捆', wh: 'WH01', whName: '无锡东方钢材城·3号库', from: '无锡', to: '常州', dest: '武进区西太湖', vehicle: 'V175', dist: 62, status: 'POOLING', pool: true, group: 'CP240815003', bids: 0, ref: 890, cap: 1080, win: '08-16 08:00~18:00', arrive: '08-17 12:00', crane: true, tarp: false, created: '08-15 15:20', buyer: '宏远钢构', owner: '陈志远' },
    { no: 'TD24081500267', po: 'PO2408150267', cat: 'HBEAM', weight: 15.2, qty: '26 支', wh: 'WH02', whName: '上海宝山钢领仓储', from: '上海', to: '杭州', dest: '萧山区临江园区', vehicle: 'V175', dist: 198, status: 'BIDDING', pool: false, group: '', bids: 7, ref: 2560, cap: 3050, win: '08-16 13:00~20:00', arrive: '08-17 18:00', crane: true, tarp: false, created: '08-15 16:50', buyer: '宏远钢构', owner: '陈志远' },
    { no: 'TD24081500288', po: 'PO2408150288', cat: 'GI', weight: 6.2, qty: '8 件', wh: 'WH02', whName: '上海宝山钢领仓储', from: '上海', to: '宁波', dest: '北仑区大港工业城', vehicle: 'V13', dist: 226, status: 'POOLING', pool: true, group: '', bids: 0, ref: 1420, cap: 1720, win: '08-17 09:00~18:00', arrive: '08-18 18:00', crane: true, tarp: true, created: '08-15 17:30', buyer: '宏远钢构', owner: '陈志远' },
    { no: 'TD24081400156', po: 'PO2408140156', cat: 'PLATE', weight: 22.8, qty: '12 件', wh: 'WH01', whName: '无锡东方钢材城·3号库', from: '无锡', to: '南通', dest: '通州区先锋镇', vehicle: 'V175', dist: 148, status: 'IN_EXECUTION', pool: false, group: '', bids: 9, ref: 2180, cap: 2600, win: '08-16 08:00~16:00', arrive: '08-17 12:00', crane: true, tarp: false, created: '08-14 11:30', buyer: '宏远钢构', owner: '陈志远', waybill: 'WB24081400156' },
    { no: 'TD24081400178', po: 'PO2408140178', cat: 'CRC', weight: 9.8, qty: '2 卷', wh: 'WH03', whName: '上海嘉定沪杨库', from: '上海', to: '嘉兴', dest: '秀洲区洪合镇', vehicle: 'V13', dist: 112, status: 'AWARDED', pool: true, group: 'CP240814011', bids: 5, ref: 1260, cap: 1520, win: '08-16 10:00~18:00', arrive: '08-17 15:00', crane: true, tarp: true, created: '08-14 14:10', buyer: '宏远钢构', owner: '陈志远' },
    { no: 'TD24081400192', po: 'PO2408140192', cat: 'ANGLE', weight: 5.6, qty: '42 支', wh: 'WH01', whName: '无锡东方钢材城·3号库', from: '无锡', to: '苏州', dest: '相城区黄埭镇', vehicle: 'V175', dist: 78, status: 'POOLING', pool: true, group: 'CP240815003', bids: 0, ref: 720, cap: 880, win: '08-16 08:00~18:00', arrive: '08-17 12:00', crane: true, tarp: false, created: '08-14 15:40', buyer: '宏远钢构', owner: '陈志远' },
    { no: 'TD24081400205', po: 'PO2408140205', cat: 'WIRE', weight: 7.2, qty: '3 捆', wh: 'WH01', whName: '无锡东方钢材城·3号库', from: '无锡', to: '无锡', dest: '锡山区东北塘', vehicle: 'V96', dist: 26, status: 'NO_BID', pool: false, group: '', bids: 0, ref: 420, cap: 500, win: '08-16 08:00~18:00', arrive: '08-16 20:00', crane: true, tarp: false, created: '08-14 16:20', buyer: '宏远钢构', owner: '陈志远' },
    { no: 'TD24081300077', po: 'PO2408130077', cat: 'PIPE', weight: 4.8, qty: '32 支', wh: 'WH05', whName: '天津大无缝仓储', from: '天津', to: '沧州', dest: '运河区工业区', vehicle: 'V96', dist: 128, status: 'COMPLETED', pool: true, group: 'CP240813006', bids: 4, ref: 860, cap: 1050, win: '08-15 14:00~20:00', arrive: '08-16 12:00', crane: true, tarp: false, created: '08-13 09:50', buyer: '宏远钢构', owner: '陈志远', waybill: 'WB24081300077' },
    { no: 'TD24081300089', po: 'PO2408130089', cat: 'HRC', weight: 24.5, qty: '4 卷', wh: 'WH02', whName: '上海宝山钢领仓储', from: '上海', to: '杭州', dest: '余杭区良渚', vehicle: 'V175', dist: 186, status: 'IN_EXECUTION', pool: false, group: '', bids: 11, ref: 2480, cap: 2950, win: '08-16 13:00~20:00', arrive: '08-17 16:00', crane: true, tarp: false, created: '08-13 11:20', buyer: '宏远钢构', owner: '陈志远', waybill: 'WB24081300089' },
    { no: 'TD24081200041', po: 'PO2408120041', cat: 'REBAR', weight: 31.2, qty: '12 捆', wh: 'WH01', whName: '无锡东方钢材城·3号库', from: '无锡', to: '泰州', dest: '高港区永安洲', vehicle: 'V175', dist: 164, status: 'SETTLED', pool: false, group: '', bids: 8, ref: 2320, cap: 2780, win: '08-15 08:00~16:00', arrive: '08-16 12:00', crane: true, tarp: false, created: '08-12 14:40', buyer: '宏远钢构', owner: '陈志远', waybill: 'WB24081200041' },
    { no: 'TD24081200058', po: 'PO2408120058', cat: 'HBEAM', weight: 11.4, qty: '18 支', wh: 'WH04', whName: '佛山乐从钢铁世界库', from: '佛山', to: '广州', dest: '番禺区大石街', vehicle: 'V175', dist: 46, status: 'DISPATCHING', pool: true, group: '', bids: 0, ref: 780, cap: 950, win: '08-16 09:00~18:00', arrive: '08-16 20:00', crane: true, tarp: false, created: '08-12 16:55', buyer: '宏远钢构', owner: '陈志远' }
  ];

  /* ---------- 拼车池（跨货主，含其他企业的票据） ---------- */
  M.poolItems = [
    { no: 'TD24081500231', biz: '宏远钢构', mine: true, cat: 'HRC', weight: 12.6, from: '无锡', wh: 'WH01', to: '苏州', dest: '吴中区越溪工业园', win: '08-16 08:00~18:00', ref: 1180, joined: '14:40', fit: 96, dist: 86 },
    { no: 'TD24081500244', biz: '宏远钢构', mine: true, cat: 'REBAR', weight: 8.4, from: '无锡', wh: 'WH01', to: '常州', dest: '武进区西太湖', win: '08-16 08:00~18:00', ref: 890, joined: '15:20', fit: 91, dist: 62 },
    { no: 'TD24081400192', biz: '宏远钢构', mine: true, cat: 'ANGLE', weight: 5.6, from: '无锡', wh: 'WH01', to: '苏州', dest: '相城区黄埭镇', win: '08-16 08:00~18:00', ref: 720, joined: '15:40', fit: 88, dist: 78 },
    { no: 'TD24081500301', biz: '苏合建材', mine: false, cat: 'REBAR', weight: 9.8, from: '无锡', wh: 'WH01', to: '苏州', dest: '吴江区盛泽镇', win: '08-16 08:00~20:00', ref: 1020, joined: '16:02', fit: 93, dist: 92 },
    { no: 'TD24081500318', biz: '中冶物贸', mine: false, cat: 'PLATE', weight: 6.4, from: '无锡', wh: 'WH01', to: '苏州', dest: '工业园区娄葑', win: '08-16 10:00~18:00', ref: 760, joined: '16:35', fit: 85, dist: 88 },
    { no: 'TD24081500326', biz: '恒信钢贸', mine: false, cat: 'HBEAM', weight: 14.2, from: '无锡', wh: 'WH01', to: '常州', dest: '钟楼区邹区镇', win: '08-16 08:00~16:00', ref: 1240, joined: '17:10', fit: 79, dist: 58 },
    { no: 'TD24081500288', biz: '宏远钢构', mine: true, cat: 'GI', weight: 6.2, from: '上海', wh: 'WH02', to: '宁波', dest: '北仑区大港工业城', win: '08-17 09:00~18:00', ref: 1420, joined: '17:30', fit: 74, dist: 226 },
    { no: 'TD24081500334', biz: '浦钢供应链', mine: false, cat: 'CRC', weight: 11.5, from: '上海', wh: 'WH02', to: '宁波', dest: '鄞州区姜山镇', win: '08-17 08:00~20:00', ref: 1980, joined: '18:04', fit: 81, dist: 218 }
  ];

  /* ---------- 拼车组 ---------- */
  M.groups = [
    {
      no: 'CP240815003', status: 'FORMING', vehicle: 'V175', cap: 35, from: '无锡', wh: 'WH01',
      whName: '无锡东方钢材城·3号库', toCities: ['苏州', '常州'], stops: 3, dist: 168, base: 86,
      cutOff: '08-16 02:00', score: 92.4, fillRate: 0.766, totalW: 26.8, freight: 2380,
      soloSum: 2790, saving: 410, members: [
        { no: 'TD24081500231', biz: '宏远钢构', mine: true, cat: 'HRC', weight: 12.6, to: '苏州吴中区越溪工业园', seq: 1, detour: 0, solo: 1180, share: 1004, save: 176 },
        { no: 'TD24081500244', biz: '宏远钢构', mine: true, cat: 'REBAR', weight: 8.4, to: '常州武进区西太湖', seq: 3, detour: 42, solo: 890, share: 762, save: 128 },
        { no: 'TD24081400192', biz: '宏远钢构', mine: true, cat: 'ANGLE', weight: 5.6, to: '苏州相城区黄埭镇', seq: 2, detour: 18, solo: 720, share: 614, save: 106 }
      ],
      candidates: [
        { no: 'TD24081500301', biz: '苏合建材', cat: 'REBAR', weight: 9.8, to: '苏州吴江区盛泽镇', fit: 93, addFill: 0.28, delta: -132 },
        { no: 'TD24081500318', biz: '中冶物贸', cat: 'PLATE', weight: 6.4, to: '苏州工业园区娄葑', fit: 85, addFill: 0.183, delta: -96 }
      ]
    },
    {
      no: 'CP240814011', status: 'LOCKED', vehicle: 'V13', cap: 28, from: '上海', wh: 'WH03',
      whName: '上海嘉定沪杨库', toCities: ['嘉兴'], stops: 2, dist: 124, base: 112,
      cutOff: '08-15 22:00', score: 95.1, fillRate: 0.904, totalW: 25.3, freight: 2960,
      soloSum: 3480, saving: 520, members: [
        { no: 'TD24081400178', biz: '宏远钢构', mine: true, cat: 'CRC', weight: 9.8, to: '嘉兴秀洲区洪合镇', seq: 1, detour: 0, solo: 1260, share: 1082, save: 178 },
        { no: 'TD24081400221', biz: '浦钢供应链', mine: false, cat: 'GI', weight: 15.5, to: '嘉兴南湖区大桥镇', seq: 2, detour: 12, solo: 2220, share: 1878, save: 342 }
      ], candidates: []
    },
    {
      no: 'CP240813006', status: 'COMPLETED', vehicle: 'V96', cap: 18, from: '天津', wh: 'WH05',
      whName: '天津大无缝仓储', toCities: ['沧州'], stops: 2, dist: 142, base: 128,
      cutOff: '08-14 20:00', score: 89.6, fillRate: 0.861, totalW: 15.5, freight: 1520,
      soloSum: 1790, saving: 270, members: [
        { no: 'TD24081300077', biz: '宏远钢构', mine: true, cat: 'PIPE', weight: 4.8, to: '沧州运河区工业区', seq: 2, detour: 14, solo: 860, share: 742, save: 118 },
        { no: 'TD24081300091', biz: '津辉物流', mine: false, cat: 'REBAR', weight: 10.7, to: '沧州新华区南环', seq: 1, detour: 0, solo: 930, share: 778, save: 152 }
      ], candidates: []
    }
  ];

  /* 撮合候选方案（智能撮合工作台） */
  M.matchPlans = [
    {
      id: 'P1', score: 94.6, vehicle: '17.5m 半挂平板', cap: 35, fill: 0.933, weight: 32.66, stops: 3, dist: 174, detour: 1.12,
      est: 2560, soloSum: 3510, saving: 950, saveRate: 0.271, recommend: true, risk: '',
      members: ['TD24081500231', 'TD24081500244', 'TD24081500301', 'TD24081400192'],
      detail: [
        { no: 'TD24081500231', biz: '宏远钢构', cat: 'HRC', w: 12.6, to: '苏州吴中', seq: 1 },
        { no: 'TD24081500301', biz: '苏合建材', cat: 'REBAR', w: 9.8, to: '苏州吴江', seq: 2 },
        { no: 'TD24081400192', biz: '宏远钢构', cat: 'ANGLE', w: 5.6, to: '苏州相城', seq: 3 },
        { no: 'TD24081500244', biz: '宏远钢构', cat: 'REBAR', w: 8.4, to: '常州武进', seq: 4 }
      ]
    },
    {
      id: 'P2', score: 88.2, vehicle: '17.5m 半挂平板', cap: 35, fill: 0.766, weight: 26.8, stops: 3, dist: 168, detour: 1.09,
      est: 2380, soloSum: 2790, saving: 410, saveRate: 0.147, recommend: false, risk: '满载率偏低，建议等待新票加入',
      members: ['TD24081500231', 'TD24081500244', 'TD24081400192'],
      detail: [
        { no: 'TD24081500231', biz: '宏远钢构', cat: 'HRC', w: 12.6, to: '苏州吴中', seq: 1 },
        { no: 'TD24081400192', biz: '宏远钢构', cat: 'ANGLE', w: 5.6, to: '苏州相城', seq: 2 },
        { no: 'TD24081500244', biz: '宏远钢构', cat: 'REBAR', w: 8.4, to: '常州武进', seq: 3 }
      ]
    },
    {
      id: 'P3', score: 81.5, vehicle: '17.5m 半挂平板', cap: 35, fill: 0.977, weight: 34.2, stops: 4, dist: 216, detour: 1.31,
      est: 2880, soloSum: 4180, saving: 1300, saveRate: 0.311, recommend: false, risk: '绕行率 1.31 超阈值 1.25，且卸货 4 点超时风险',
      members: ['TD24081500231', 'TD24081500244', 'TD24081500326', 'TD24081500318'],
      detail: [
        { no: 'TD24081500231', biz: '宏远钢构', cat: 'HRC', w: 12.6, to: '苏州吴中', seq: 1 },
        { no: 'TD24081500318', biz: '中冶物贸', cat: 'PLATE', w: 6.4, to: '苏州娄葑', seq: 2 },
        { no: 'TD24081500326', biz: '恒信钢贸', cat: 'HBEAM', w: 14.2, to: '常州邹区', seq: 3 },
        { no: 'TD24081500244', biz: '宏远钢构', cat: 'REBAR', w: 8.4, to: '常州武进', seq: 4 }
      ]
    }
  ];

  /* ---------- 竞价（多渠道聚合） ---------- */
  M.channels = [
    { code: 'CH_YMM', name: '运帮网络货运', short: '运帮', type: '网络货运', color: '#1b5af5' },
    { code: 'CH_LG', name: '路歌数字货运', short: '路歌', type: '网络货运', color: '#ff6b2c' },
    { code: 'CH_HHT', name: '货好拖平台', short: '货好拖', type: '同城/区域', color: '#0fa968' },
    { code: 'CH_GT', name: '钢途专线', short: '钢途', type: '钢铁专线', color: '#7c5cfc' },
    { code: 'CH_ZJ', name: '中吉物流联盟', short: '中吉', type: '联盟车队', color: '#f59e0b' },
    { code: 'CH_OWN', name: '平台兜底车队', short: '兜底', type: '自有/合作', color: '#64748b' }
  ];

  M.bids = [
    { no: 'BD8801', ch: 'CH_YMM', price: 2520, driver: '王建国', plate: '苏B·5F8**2', vt: '17.5m 半挂平板', score: 4.9, cnt: 386, ontime: 0.982, etaPick: '08-16 14:20', etaArr: '08-17 11:00', valid: 26, rec: 96, tag: '推荐', note: '常跑沪杭线，配防雨布' },
    { no: 'BD8802', ch: 'CH_LG', price: 2480, driver: '李海峰', plate: '浙A·3T7**9', vt: '17.5m 半挂平板', score: 4.6, cnt: 211, ontime: 0.951, etaPick: '08-16 15:40', etaArr: '08-17 14:30', valid: 18, rec: 91, tag: '最低价', note: '返程车，价格优惠' },
    { no: 'BD8803', ch: 'CH_GT', price: 2650, driver: '张德胜', plate: '沪D·9K2**4', vt: '17.5m 低平板', score: 5.0, cnt: 742, ontime: 0.994, etaPick: '08-16 13:30', etaArr: '08-17 09:30', valid: 42, rec: 94, tag: '时效最优', note: '钢途专线金牌司机，带吊装' },
    { no: 'BD8804', ch: 'CH_YMM', price: 2560, driver: '陈国庆', plate: '苏E·6B4**1', vt: '17.5m 半挂平板', score: 4.7, cnt: 298, ontime: 0.966, etaPick: '08-16 16:10', etaArr: '08-17 15:00', valid: 22, rec: 86, tag: '', note: '' },
    { no: 'BD8805', ch: 'CH_ZJ', price: 2720, driver: '刘志刚', plate: '皖K·2M9**7', vt: '17.5m 半挂平板', score: 4.4, cnt: 132, ontime: 0.918, etaPick: '08-16 18:00', etaArr: '08-17 17:00', valid: 30, rec: 72, tag: '', note: '需自行确认吊装' },
    { no: 'BD8806', ch: 'CH_HHT', price: 2590, driver: '赵明宇', plate: '浙B·8H3**5', vt: '17.5m 半挂平板', score: 4.8, cnt: 254, ontime: 0.974, etaPick: '08-16 14:50', etaArr: '08-17 12:20', valid: 15, rec: 89, tag: '', note: '' },
    { no: 'BD8807', ch: 'CH_LG', price: 3120, driver: '孙文彬', plate: '苏C·4N6**8', vt: '17.5m 低平板', score: 4.5, cnt: 176, ontime: 0.943, etaPick: '08-16 13:00', etaArr: '08-17 10:00', valid: 20, rec: 63, tag: '超封顶价', note: '超出封顶价 3050 元' }
  ];

  /* ---------- 运单 ---------- */
  M.waybills = [
    {
      no: 'WB24081300089', demand: 'TD24081300089', ch: 'CH_GT', chNo: 'GT-2024081300712', status: 'IN_TRANSIT',
      raw: '运输中(30)', plate: '沪D·9K2**4', driver: '张德胜', phone: '138****6721', vt: '17.5m 低平板',
      cat: 'HRC', catName: '热轧卷板', weight: 24.5, actual: 24.38, loss: 0.12, freight: 2480,
      from: '上海宝山钢领仓储', to: '杭州市余杭区良渚', fromCity: '上海', toCity: '杭州', dist: 186, done: 128,
      eta: '08-16 17:40', etaRisk: false, group: '', pooled: false,
      nodes: [
        { n: '已派车', t: '08-15 21:12', s: 'done' }, { n: '到仓排队', t: '08-16 08:36', s: 'done' },
        { n: '装货完成', t: '08-16 10:05', s: 'done' }, { n: '已过磅', t: '08-16 10:41', s: 'done' },
        { n: '在途运输', t: '08-16 10:58', s: 'now' }, { n: '到达卸货', t: '预计 17:40', s: '' },
        { n: '签收回单', t: '', s: '' }
      ],
      route: [[64, 34], [60, 40], [54, 46], [48, 52]], plan: [[48, 52], [42, 58], [36, 62], [30, 66]],
      truck: { x: 48, y: 52 }
    },
    {
      no: 'WB24081400156', demand: 'TD24081400156', ch: 'CH_YMM', chNo: 'YMM202408140088', status: 'LOADING',
      raw: '装货中(20)', plate: '苏B·5F8**2', driver: '王建国', phone: '139****3382', vt: '17.5m 半挂平板',
      cat: 'PLATE', catName: '中厚板', weight: 22.8, actual: 0, loss: 0, freight: 2180,
      from: '无锡东方钢材城·3号库', to: '南通市通州区先锋镇', fromCity: '无锡', toCity: '南通', dist: 148, done: 0,
      eta: '08-16 19:20', etaRisk: true, group: '', pooled: false,
      nodes: [
        { n: '已派车', t: '08-15 19:40', s: 'done' }, { n: '到仓排队', t: '08-16 09:12', s: 'done' },
        { n: '装货中', t: '08-16 11:30', s: 'now' }, { n: '过磅', t: '', s: '' },
        { n: '在途运输', t: '', s: '' }, { n: '到达卸货', t: '', s: '' }, { n: '签收回单', t: '', s: '' }
      ],
      route: [[30, 30]], plan: [[30, 30], [40, 26], [50, 22], [58, 18]], truck: { x: 30, y: 30 }
    },
    {
      no: 'WB24081500311', demand: 'TD24081400178', ch: 'CH_LG', chNo: 'LG-88201240815', status: 'ASSIGNED',
      raw: '已接单(10)', plate: '浙A·3T7**9', driver: '李海峰', phone: '137****9012', vt: '13m 高栏',
      cat: 'CRC', catName: '冷轧卷板 + 镀锌板（拼车）', weight: 25.3, actual: 0, loss: 0, freight: 2960,
      from: '上海嘉定沪杨库', to: '嘉兴（2 个卸点）', fromCity: '上海', toCity: '嘉兴', dist: 124, done: 0,
      eta: '08-16 16:00', etaRisk: false, group: 'CP240814011', pooled: true,
      nodes: [
        { n: '已派车', t: '08-15 22:40', s: 'now' }, { n: '到仓排队', t: '', s: '' }, { n: '装货', t: '', s: '' },
        { n: '过磅', t: '', s: '' }, { n: '在途运输', t: '', s: '' }, { n: '卸点1 签收', t: '', s: '' }, { n: '卸点2 签收', t: '', s: '' }
      ],
      route: [[60, 28]], plan: [[60, 28], [56, 36], [52, 44], [48, 50]], truck: { x: 60, y: 28 }
    },
    {
      no: 'WB24081200041', demand: 'TD24081200041', ch: 'CH_GT', chNo: 'GT-2024081200455', status: 'SIGNED',
      raw: '已签收(50)', plate: '苏E·6B4**1', driver: '陈国庆', phone: '135****7788', vt: '17.5m 半挂平板',
      cat: 'REBAR', catName: '螺纹钢', weight: 31.2, actual: 31.06, loss: 0.14, freight: 2320,
      from: '无锡东方钢材城·3号库', to: '泰州市高港区永安洲', fromCity: '无锡', toCity: '泰州', dist: 164, done: 164,
      eta: '已完成', etaRisk: false, group: '', pooled: false,
      nodes: [
        { n: '已派车', t: '08-14 20:10', s: 'done' }, { n: '到仓排队', t: '08-15 08:20', s: 'done' },
        { n: '装货完成', t: '08-15 10:10', s: 'done' }, { n: '已过磅', t: '08-15 10:45', s: 'done' },
        { n: '在途运输', t: '08-15 11:02', s: 'done' }, { n: '到达卸货', t: '08-15 16:20', s: 'done' },
        { n: '签收回单', t: '08-15 17:05', s: 'done' }
      ],
      route: [[30, 30], [34, 22], [40, 16], [46, 12]], plan: [], truck: null
    },
    {
      no: 'WB24081300077', demand: 'TD24081300077', ch: 'CH_ZJ', chNo: 'ZJ-0813-2291', status: 'POD_UPLOADED',
      raw: '回单上传', plate: '津C·7L2**6', driver: '马书强', phone: '136****2244', vt: '9.6m 平板',
      cat: 'PIPE', catName: '无缝管 + 螺纹钢（拼车）', weight: 15.5, actual: 15.42, loss: 0.08, freight: 1520,
      from: '天津大无缝仓储', to: '沧州（2 个卸点）', fromCity: '天津', toCity: '沧州', dist: 142, done: 142,
      eta: '已完成', etaRisk: false, group: 'CP240813006', pooled: true,
      nodes: [
        { n: '已派车', t: '08-14 18:20', s: 'done' }, { n: '到仓排队', t: '08-15 13:40', s: 'done' },
        { n: '装货完成', t: '08-15 15:12', s: 'done' }, { n: '已过磅', t: '08-15 15:40', s: 'done' },
        { n: '在途运输', t: '08-15 15:55', s: 'done' }, { n: '卸点1 签收', t: '08-15 19:10', s: 'done' },
        { n: '卸点2 签收', t: '08-15 20:25', s: 'done' }, { n: '回单回传', t: '08-16 09:12', s: 'done' }
      ],
      route: [[40, 12], [38, 18], [36, 24], [34, 28]], plan: [], truck: null
    },
    {
      no: 'WB24081100022', demand: 'TD24081100022', ch: 'CH_HHT', chNo: 'HHT-24081100091', status: 'EXCEPTION',
      raw: '异常(99)', plate: '苏A·1Q8**3', driver: '周浩然', phone: '138****5566', vt: '17.5m 半挂平板',
      cat: 'HRC', catName: '热轧卷板', weight: 28.4, actual: 28.4, loss: 0, freight: 2650,
      from: '无锡东方钢材城·3号库', to: '合肥市肥东县新城开发区', fromCity: '无锡', toCity: '合肥', dist: 328, done: 196,
      eta: '延误 3.5h', etaRisk: true, group: '', pooled: false,
      nodes: [
        { n: '已派车', t: '08-14 16:10', s: 'done' }, { n: '到仓排队', t: '08-15 09:05', s: 'done' },
        { n: '装货完成', t: '08-15 11:20', s: 'done' }, { n: '已过磅', t: '08-15 11:50', s: 'done' },
        { n: '在途运输', t: '08-15 12:10', s: 'done' }, { n: '在途停滞告警', t: '08-15 18:40', s: 'err' },
        { n: '到达卸货', t: '', s: '' }, { n: '签收回单', t: '', s: '' }
      ],
      route: [[30, 30], [24, 36], [18, 42]], plan: [[18, 42], [12, 48], [8, 54]], truck: { x: 18, y: 42 }
    }
  ];

  /* 轨迹点（详情页时间轴） */
  M.trackLog = [
    { t: '08-16 15:42', d: '沪杭高速 K128+300，速度 78km/h，方向西南', ic: 'gps', c: 'brand' },
    { t: '08-16 14:05', d: '通过嘉兴服务区，停留 18 分钟（司机休息，合规）', ic: 'time', c: 'steel' },
    { t: '08-16 12:30', d: '进入 G60 沪昆高速，ETA 更新为 17:40（提前 20 分钟）', ic: 'route', c: 'ok' },
    { t: '08-16 10:58', d: '出厂离场，运单状态更新为「在途运输」（渠道原始状态 30）', ic: 'truck', c: 'brand' },
    { t: '08-16 10:41', d: '过磅完成：毛重 48.62t / 皮重 24.24t / 净重 24.38t，亏吨 0.12t（0.49%）', ic: 'scale', c: 'purple' },
    { t: '08-16 10:05', d: '装货完成，4 卷热轧，天车吊装，木方垫层已确认', ic: 'crane', c: 'warn' },
    { t: '08-16 08:36', d: '到达上海宝山钢领仓储，取号 A0142，前方排队 6 台', ic: 'warehouse', c: 'info' },
    { t: '08-15 21:12', d: '钢途专线派车成功：沪D·9K2**4 张德胜，接单价 ¥2,480', ic: 'checkCircle', c: 'ok' }
  ];

  /* ---------- 渠道对接监控 ---------- */
  M.channelStats = [
    { code: 'CH_GT', name: '钢途专线', type: '钢铁专线', status: 'ENABLED', multiStop: true, track: '实时 5min', pod: '影像+电子签', weigh: true, settle: '月结 30 天', rate: 0.028, orders: 386, win: 0.42, avgFirstBid: 12, ontime: 0.981, api: 0.9992, score: 96.4, quota: '80/120' },
    { code: 'CH_YMM', name: '运帮网络货运', type: '网络货运', status: 'ENABLED', multiStop: true, track: '实时 10min', pod: '影像', weigh: true, settle: '票结', rate: 0.022, orders: 512, win: 0.31, avgFirstBid: 18, ontime: 0.964, api: 0.9978, score: 92.1, quota: '142/200' },
    { code: 'CH_LG', name: '路歌数字货运', type: '网络货运', status: 'ENABLED', multiStop: true, track: '实时 15min', pod: '影像', weigh: false, settle: '月结 45 天', rate: 0.019, orders: 428, win: 0.24, avgFirstBid: 22, ontime: 0.943, api: 0.9951, score: 87.6, quota: '96/150' },
    { code: 'CH_HHT', name: '货好拖平台', type: '同城/区域', status: 'ENABLED', multiStop: false, track: '节点打卡', pod: '影像', weigh: false, settle: '票结', rate: 0.025, orders: 214, win: 0.18, avgFirstBid: 26, ontime: 0.928, api: 0.9903, score: 79.8, quota: '58/80' },
    { code: 'CH_ZJ', name: '中吉物流联盟', type: '联盟车队', status: 'GRAY', multiStop: true, track: '实时 30min', pod: '线下', weigh: true, settle: '月结 30 天', rate: 0.021, orders: 96, win: 0.12, avgFirstBid: 34, ontime: 0.906, api: 0.9812, score: 71.2, quota: '12/40' },
    { code: 'CH_OWN', name: '平台兜底车队', type: '自有/合作', status: 'ENABLED', multiStop: true, track: '实时 5min', pod: '影像+电子签', weigh: true, settle: '票结', rate: 0, orders: 42, win: 0.05, avgFirstBid: 8, ontime: 0.995, score: 94.0, quota: '4/10' }
  ];

  M.channelMsgs = [
    { id: 'MSG9912', dir: 'IN', ch: 'CH_GT', ev: 'track.reported', biz: 'WB24081300089', st: 'SUCCESS', ms: 42, retry: 0, t: '15:42:08' },
    { id: 'MSG9911', dir: 'OUT', ch: 'CH_YMM', ev: 'order.push', biz: 'TD24081500267', st: 'SUCCESS', ms: 386, retry: 0, t: '15:41:52' },
    { id: 'MSG9910', dir: 'IN', ch: 'CH_LG', ev: 'bid.created', biz: 'TD24081500267', st: 'SUCCESS', ms: 31, retry: 0, t: '15:41:20' },
    { id: 'MSG9909', dir: 'IN', ch: 'CH_HHT', ev: 'order.status_changed', biz: 'WB24081100022', st: 'FAILED', ms: 5021, retry: 3, t: '15:40:44', err: '状态码 87 未映射 → UNMAPPED 告警' },
    { id: 'MSG9908', dir: 'OUT', ch: 'CH_ZJ', ev: 'order.cancel', biz: 'TD24081400205', st: 'DEAD', ms: 30012, retry: 5, t: '15:38:10', err: '连续超时，已进入死信队列，待人工重投' },
    { id: 'MSG9907', dir: 'IN', ch: 'CH_GT', ev: 'document.uploaded', biz: 'WB24081300077', st: 'SUCCESS', ms: 128, retry: 0, t: '15:36:02' },
    { id: 'MSG9906', dir: 'OUT', ch: 'CH_GT', ev: 'order.award', biz: 'TD24081300089', st: 'SUCCESS', ms: 214, retry: 0, t: '15:34:48' },
    { id: 'MSG9905', dir: 'IN', ch: 'CH_YMM', ev: 'order.assigned', biz: 'WB24081400156', st: 'SUCCESS', ms: 58, retry: 0, t: '15:33:12' },
    { id: 'MSG9904', dir: 'IN', ch: 'CH_LG', ev: 'bid.cancelled', biz: 'TD24081500267', st: 'SUCCESS', ms: 26, retry: 0, t: '15:32:40' },
    { id: 'MSG9903', dir: 'IN', ch: 'CH_ZJ', ev: 'track.reported', biz: 'WB24081100022', st: 'PENDING', ms: 0, retry: 1, t: '15:31:08', err: '签名校验通过，处理中' }
  ];

  /* ---------- 异常工单 ---------- */
  M.exceptions = [
    { no: 'EX240816031', type: '在途停滞', level: '高', wb: 'WB24081100022', ch: 'CH_HHT', plate: '苏A·1Q8**3', desc: '车辆在 G42 沪蓉高速安徽段停滞 4.2 小时，电话未接通', sla: '00:38', owner: '李调度', status: '处理中', created: '08-16 11:20' },
    { no: 'EX240816028', type: '到仓排队超时', level: '中', wb: 'WB24081400156', ch: 'CH_YMM', plate: '苏B·5F8**2', desc: '无锡东方钢材城排队 2.3 小时，前方 6 台，预计影响到货 ETA 3.5h', sla: '01:52', owner: '王调度', status: '处理中', created: '08-16 11:32' },
    { no: 'EX240815019', type: '亏吨超标', level: '中', wb: 'WB24081000188', ch: 'CH_LG', plate: '浙F·5R3**8', desc: '发货 26.40t / 收货 26.28t，亏吨 0.45% 超 0.3% 阈值，待理赔核定', sla: '06:10', owner: '张客服', status: '待货主确认', created: '08-15 20:14' },
    { no: 'EX240815012', type: '包装破损', level: '低', wb: 'WB24080900142', ch: 'CH_YMM', plate: '苏D·2W9**1', desc: '2 卷镀锌板边缘擦伤，收货方拍照留证，未拒收', sla: '已超时', owner: '张客服', status: '理赔中', created: '08-15 14:40' },
    { no: 'EX240814008', type: '偏航告警', level: '低', wb: 'WB24081200041', ch: 'CH_GT', plate: '苏E·6B4**1', desc: '偏离规划路径 18km（绕行避堵），司机已说明，自动闭环', sla: '—', owner: '系统', status: '已关闭', created: '08-14 22:05' }
  ];

  /* ---------- 单据 ---------- */
  M.docs = [
    { wb: 'WB24081300089', type: '磅单', name: '发货磅单-上海宝山', gross: 48.62, tare: 24.24, net: 24.38, ocr: '成功', check: '通过', t: '08-16 10:41', by: '渠道回传' },
    { wb: 'WB24081300089', type: '提货单', name: '提货单-PO2408130089', gross: 0, tare: 0, net: 24.5, ocr: '成功', check: '通过', t: '08-16 08:50', by: '交易平台' },
    { wb: 'WB24081200041', type: '磅单', name: '收货磅单-泰州高港', gross: 47.86, tare: 16.8, net: 31.06, ocr: '成功', check: '亏吨 0.14t（0.45%）待确认', t: '08-15 16:32', by: '渠道回传' },
    { wb: 'WB24081200041', type: '回单', name: '签收回单-已盖章', gross: 0, tare: 0, net: 31.06, ocr: '成功', check: '通过', t: '08-15 17:05', by: '司机上传' },
    { wb: 'WB24081300077', type: '回单', name: '签收回单-卸点1', gross: 0, tare: 0, net: 10.7, ocr: '成功', check: '通过', t: '08-15 19:18', by: '司机上传' },
    { wb: 'WB24081300077', type: '回单', name: '签收回单-卸点2', gross: 0, tare: 0, net: 4.72, ocr: '待复核', check: '影像模糊，已退回重传', t: '08-15 20:31', by: '司机上传' }
  ];

  /* ---------- 结算 ---------- */
  M.bills = [
    { no: 'ST2408-CH_GT', ch: '钢途专线', period: '2024-08 上半月', cnt: 42, freight: 96480, fee: 2701, adjust: -320, payable: 98861, diff: 1, status: '待确认' },
    { no: 'ST2408-CH_YMM', ch: '运帮网络货运', period: '2024-08 上半月', cnt: 56, freight: 118240, fee: 2601, adjust: -1180, payable: 119661, diff: 3, status: '差异待核' },
    { no: 'ST2408-CH_LG', ch: '路歌数字货运', period: '2024-08 上半月', cnt: 38, freight: 82160, fee: 1561, adjust: 0, payable: 83721, diff: 0, status: '已确认' },
    { no: 'ST2408-CH_HHT', ch: '货好拖平台', period: '2024-08 上半月', cnt: 21, freight: 34580, fee: 865, adjust: -240, payable: 35205, diff: 0, status: '已确认' },
    { no: 'ST2407-CH_GT', ch: '钢途专线', period: '2024-07 全月', cnt: 88, freight: 198640, fee: 5562, adjust: -860, payable: 203342, diff: 0, status: '已结清' }
  ];

  M.billDiffs = [
    { wb: 'WB24081000188', item: '亏吨扣款', ours: -320, theirs: 0, diff: -320, reason: '亏吨 0.45% 超阈值，我方按合同扣款，渠道未计入', owner: '财务-王' },
    { wb: 'WB24080900142', item: '破损赔付', ours: -480, theirs: -240, diff: -240, reason: '破损赔付标准不一致，待商务确认', owner: '商务-刘' },
    { wb: 'WB24081100066', item: '多点装卸费', ours: 300, theirs: 600, diff: -300, reason: '拼车 3 点卸货，渠道按 2 次计费重复', owner: '财务-王' }
  ];

  /* ---------- 图表数据 ---------- */
  M.chart = {
    days: ['08-06', '08-07', '08-08', '08-09', '08-10', '08-11', '08-12', '08-13', '08-14', '08-15', '08-16'],
    demandCnt: [42, 48, 51, 46, 38, 29, 55, 62, 58, 66, 71],
    dealCnt: [38, 44, 47, 42, 34, 24, 50, 57, 53, 61, 64],
    poolCnt: [9, 12, 14, 13, 10, 6, 17, 21, 19, 24, 27],
    freightPerTon: [92.4, 91.8, 90.6, 91.2, 93.1, 94.2, 89.6, 88.4, 87.9, 86.2, 85.4],
    poolFreightPerTon: [78.2, 77.4, 75.8, 76.2, 79.4, 80.1, 74.6, 72.8, 71.4, 69.8, 68.6],
    fillRate: [0.79, 0.81, 0.83, 0.82, 0.8, 0.78, 0.85, 0.87, 0.86, 0.89, 0.9],
    tons: [1240, 1386, 1452, 1318, 1084, 806, 1580, 1742, 1668, 1864, 1982],
    hours: ['06', '08', '10', '12', '14', '16', '18', '20', '22'],
    bidSpeed: [26, 18, 14, 22, 16, 12, 19, 28, 36]
  };

  M.routeTop = [
    { name: '无锡 → 苏州', value: 186, text: '186 单' }, { name: '上海 → 杭州', value: 152, text: '152 单' },
    { name: '无锡 → 常州', value: 128, text: '128 单' }, { name: '上海 → 宁波', value: 114, text: '114 单' },
    { name: '佛山 → 广州', value: 96, text: '96 单' }, { name: '天津 → 沧州', value: 78, text: '78 单' },
    { name: '无锡 → 南通', value: 64, text: '64 单' }, { name: '上海 → 嘉兴', value: 52, text: '52 单' }
  ];

  M.events = [
    { t: '15:42', ic: 'gps', c: 'brand', txt: '<b>WB24081300089</b> 位置更新，ETA 17:40，正常' },
    { t: '15:41', ic: 'gavel', c: 'warn', txt: '<b>TD24081500267</b> 新增报价 ¥2,480（路歌·李海峰），当前最低' },
    { t: '15:40', ic: 'alert', c: 'danger', txt: '<b>CH_HHT</b> 回传状态码 87 未映射，已进入告警队列' },
    { t: '15:38', ic: 'users', c: 'hot', txt: '<b>CP240815003</b> 撮合引擎新增候选：苏合建材 9.8t，满载率可达 93.3%' },
    { t: '15:36', ic: 'doc', c: 'purple', txt: '<b>WB24081300077</b> 卸点2 回单影像模糊，已自动退回重传' },
    { t: '15:34', ic: 'checkCircle', c: 'ok', txt: '<b>TD24081300089</b> 定标成功 → 钢途专线，其余 2 渠道已撤单' },
    { t: '15:31', ic: 'scale', c: 'info', txt: '<b>WB24081200041</b> 收货磅单 OCR 完成，亏吨 0.45% 触发核定' },
    { t: '15:28', ic: 'truck', c: 'brand', txt: '<b>WB24081400156</b> 到仓排队 2.3h，已生成排队超时工单' }
  ];

  global.MOCK = M;
  M.cat = function (code) { for (var i = 0; i < M.CATEGORY.length; i++) if (M.CATEGORY[i].code === code) return M.CATEGORY[i]; return { name: code, color: '#64748b' }; };
  M.veh = function (code) { for (var i = 0; i < M.VEHICLE.length; i++) if (M.VEHICLE[i].code === code) return M.VEHICLE[i]; return { name: code, cap: 0 }; };
  M.ch = function (code) { for (var i = 0; i < M.channels.length; i++) if (M.channels[i].code === code) return M.channels[i]; return { name: code, short: code, color: '#64748b' }; };
  M.wh = function (id) { for (var i = 0; i < M.WAREHOUSE.length; i++) if (M.WAREHOUSE[i].id === id) return M.WAREHOUSE[i]; return { name: id, x: 50, y: 50 }; };
  M.wb = function (no) { for (var i = 0; i < M.waybills.length; i++) if (M.waybills[i].no === no) return M.waybills[i]; return null; };
  M.grp = function (no) { for (var i = 0; i < M.groups.length; i++) if (M.groups[i].no === no) return M.groups[i]; return null; };
})(window);
