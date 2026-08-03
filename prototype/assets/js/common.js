/* ==========================================================================
   找车 ZhaoChe · 原型公共库（零依赖）
   包含：图标 sprite / 导航外壳 / SVG 图表引擎 / 示意地图 / 工具函数
   ========================================================================== */
(function (global) {
  'use strict';

  var ZC = {};

  /* ============================ 1. 图标 ============================ */
  var S = '<g fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">';
  var ICONS = {
    dashboard: '<rect x="3" y="3" width="7.5" height="7.5" rx="1.6"/><rect x="13.5" y="3" width="7.5" height="4.6" rx="1.6"/><rect x="13.5" y="10.6" width="7.5" height="10.4" rx="1.6"/><rect x="3" y="13.5" width="7.5" height="7.5" rx="1.6"/>',
    truck: '<rect x="1.6" y="5.2" width="11" height="9.6" rx="1.4"/><path d="M12.6 8.8h3.7a1 1 0 0 1 .78.37l2.3 2.85a1 1 0 0 1 .22.63v2.15h-7z"/><circle cx="5.7" cy="17.8" r="2.1"/><circle cx="16.6" cy="17.8" r="2.1"/><path d="M7.8 17.8h6.7"/>',
    box: '<path d="M20.5 7.5 12 3 3.5 7.5v9L12 21l8.5-4.5z"/><path d="M3.5 7.5 12 12l8.5-4.5M12 12v9"/>',
    orders: '<rect x="4" y="2.8" width="16" height="18.4" rx="2.2"/><path d="M8.2 8h7.6M8.2 12h7.6M8.2 16h4.4"/>',
    addBox: '<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M12 8v8M8 12h8"/>',
    gavel: '<path d="M13.4 3.2 20.8 10.6l-2.4 2.4-7.4-7.4z"/><path d="M9.6 7 3.6 13l3 3 6-6"/><path d="M4 21h9"/>',
    users: '<circle cx="8.4" cy="8" r="3.4"/><path d="M2.6 20.2c0-3.2 2.6-5.4 5.8-5.4s5.8 2.2 5.8 5.4"/><path d="M16.2 5.2a3.4 3.4 0 0 1 0 6.5M17.4 14.9c2.3.5 4 2.4 4 5.3"/>',
    magic: '<path d="M5.5 21 15 11.5M13.2 6.5 17.5 10.8"/><path d="M18.4 3.2 19.6 5.8 22.2 7 19.6 8.2 18.4 10.8 17.2 8.2 14.6 7 17.2 5.8z"/><path d="M6.6 3v3M5.1 4.5h3M4 12v2.6M2.8 13.3h2.5"/>',
    route: '<circle cx="5.5" cy="5.5" r="2.6"/><circle cx="18.5" cy="18.5" r="2.6"/><path d="M8.1 5.5h6.2a3.6 3.6 0 0 1 0 7.2H9.4a3.6 3.6 0 0 0 0 7.2h6.5" stroke-dasharray="2.6 2.4"/>',
    mapPin: '<path d="M12 21.5c4.2-4.6 6.4-7.9 6.4-11a6.4 6.4 0 1 0-12.8 0c0 3.1 2.2 6.4 6.4 11z"/><circle cx="12" cy="10.2" r="2.5"/>',
    board: '<rect x="2.6" y="3.4" width="18.8" height="17.2" rx="2.2"/><path d="M8.6 3.4v17.2M15.4 3.4v17.2"/>',
    file: '<path d="M14 2.8H6.6a2 2 0 0 0-2 2v14.4a2 2 0 0 0 2 2h10.8a2 2 0 0 0 2-2V8z"/><path d="M13.8 2.8V8h5.4M8.6 13h6.8M8.6 16.6h4.4"/>',
    alert: '<path d="M12 3.4 21.2 19.4H2.8z"/><path d="M12 9.4v4.6M12 17.2v.2"/>',
    console: '<rect x="2.6" y="4" width="18.8" height="12.6" rx="2"/><path d="M8.6 20.6h6.8M12 16.6v4M6.6 8.4l2.6 2-2.6 2M11.6 12.4h5"/>',
    plug: '<path d="M9 2.8v6.4M15 2.8v6.4"/><path d="M5.6 9.2h12.8v3a6.4 6.4 0 0 1-12.8 0z"/><path d="M12 18.6v2.6"/>',
    pulse: '<path d="M2.6 12.4h4l2.4-6.2 3.6 12.6 2.6-7.4 1.8 3.2h4.4"/>',
    wallet: '<rect x="2.6" y="5.4" width="18.8" height="13.6" rx="2.4"/><path d="M2.6 10h18.8"/><circle cx="17" cy="14.6" r="1.3"/>',
    chart: '<path d="M3.4 3v17.6h17.2"/><path d="M7.4 16.4V11M11.6 16.4V6.6M15.8 16.4v-7M20 16.4V8"/>',
    monitor: '<rect x="2.4" y="3.4" width="19.2" height="13" rx="2.2"/><path d="M8 20.6h8M12 16.4v4.2"/>',
    phone: '<rect x="6.4" y="2.4" width="11.2" height="19.2" rx="2.6"/><path d="M10.8 5.4h2.4M12 18.4v.2"/>',
    grid: '<rect x="3" y="3" width="7.4" height="7.4" rx="1.6"/><rect x="13.6" y="3" width="7.4" height="7.4" rx="1.6"/><rect x="3" y="13.6" width="7.4" height="7.4" rx="1.6"/><rect x="13.6" y="13.6" width="7.4" height="7.4" rx="1.6"/>',
    search: '<circle cx="10.6" cy="10.6" r="6.8"/><path d="M15.6 15.6 20.8 20.8"/>',
    bell: '<path d="M6.2 10a5.8 5.8 0 0 1 11.6 0c0 4 1.4 5.6 1.4 5.6H4.8s1.4-1.6 1.4-5.6z"/><path d="M10 19a2.2 2.2 0 0 0 4 0"/>',
    settings: '<circle cx="12" cy="12" r="3.1"/><path d="M12 2.6v2.6M12 18.8v2.6M4.4 12H1.8M22.2 12h-2.6M6.6 6.6 4.8 4.8M19.2 19.2l-1.8-1.8M17.4 6.6l1.8-1.8M4.8 19.2l1.8-1.8"/>',
    user: '<circle cx="12" cy="7.8" r="4"/><path d="M4.4 20.6c0-3.8 3.4-6.4 7.6-6.4s7.6 2.6 7.6 6.4"/>',
    arrowRight: '<path d="M4.6 12h14.4M13.4 6.4 19 12l-5.6 5.6"/>',
    arrowLeft: '<path d="M19.4 12H5M10.6 6.4 5 12l5.6 5.6"/>',
    arrowUp: '<path d="M12 19.4V4.6M6.4 10.2 12 4.6l5.6 5.6"/>',
    arrowDown: '<path d="M12 4.6v14.8M17.6 13.8 12 19.4l-5.6-5.6"/>',
    chevronRight: '<path d="M9.4 5.6 15.8 12l-6.4 6.4"/>',
    chevronDown: '<path d="M5.6 9.4 12 15.8l6.4-6.4"/>',
    check: '<path d="M4.6 12.6l4.8 4.8L19.4 7.4"/>',
    checkCircle: '<circle cx="12" cy="12" r="9.2"/><path d="M8 12.4l2.8 2.8L16.4 9.6"/>',
    closeCircle: '<circle cx="12" cy="12" r="9.2"/><path d="M9 9l6 6M15 9l-6 6"/>',
    close: '<path d="M5.6 5.6l12.8 12.8M18.4 5.6 5.6 18.4"/>',
    info: '<circle cx="12" cy="12" r="9.2"/><path d="M12 11v5.4M12 7.8v.2"/>',
    more: '<circle cx="5.4" cy="12" r="1.5"/><circle cx="12" cy="12" r="1.5"/><circle cx="18.6" cy="12" r="1.5"/>',
    filter: '<path d="M3.4 5.4h17.2l-6.6 7.8v6.2l-4-2.2v-4z"/>',
    download: '<path d="M12 3.4v11.4M7.4 10.4 12 15l4.6-4.6M4 19.6h16"/>',
    upload: '<path d="M12 15.4V4M7.4 8.6 12 4l4.6 4.6M4 19.6h16"/>',
    refresh: '<path d="M20.4 12a8.4 8.4 0 1 1-2.6-6.1"/><path d="M20.8 4.4v5h-5"/>',
    time: '<circle cx="12" cy="12" r="9.2"/><path d="M12 7v5.4l3.8 2.2"/>',
    scale: '<path d="M12 3.4v17.2M6 20.6h12"/><path d="M4 8.4h16M4 8.4 1.8 14a3.4 3.4 0 0 0 4.4 0zM20 8.4 17.8 14a3.4 3.4 0 0 0 4.4 0z"/>',
    crane: '<path d="M5 20.6V4.2h11.6"/><path d="M5 7.4 16.6 4.2M16.6 4.2v5.2"/><path d="M14.2 9.4h4.8v3.4h-4.8z"/><path d="M2.6 20.6h6"/>',
    umbrella: '<path d="M12 3.4a9 9 0 0 1 9 9H3a9 9 0 0 1 9-9z"/><path d="M12 12.4v5.8a2.4 2.4 0 0 0 4.4 1.2"/>',
    star: '<path d="m12 3.4 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17.4l-5.4 2.9 1-6.1L3.2 9.9l6.1-.9z"/>',
    call: '<path d="M20.6 16.6v3a1.8 1.8 0 0 1-2 1.8 17.6 17.6 0 0 1-14.9-14.9 1.8 1.8 0 0 1 1.8-2h3a1.8 1.8 0 0 1 1.8 1.5 11 11 0 0 0 .6 2.5 1.8 1.8 0 0 1-.4 1.9l-1.2 1.2a14.4 14.4 0 0 0 5.6 5.6l1.2-1.2a1.8 1.8 0 0 1 1.9-.4 11 11 0 0 0 2.5.6 1.8 1.8 0 0 1 1.5 1.8z"/>',
    eye: '<path d="M1.8 12S5.4 5.2 12 5.2 22.2 12 22.2 12 18.6 18.8 12 18.8 1.8 12 1.8 12z"/><circle cx="12" cy="12" r="3"/>',
    edit: '<path d="M16.6 3.4a2.2 2.2 0 0 1 3.1 3.1L8.2 18 4 19.9l1.9-4.2z"/>',
    trash: '<path d="M3.6 6.6h16.8M8.6 6.6V4.4a1.4 1.4 0 0 1 1.4-1.4h4a1.4 1.4 0 0 1 1.4 1.4v2.2"/><path d="M5.8 6.6l1 12.8a1.8 1.8 0 0 0 1.8 1.6h6.8a1.8 1.8 0 0 0 1.8-1.6l1-12.8"/>',
    warehouse: '<path d="M2.8 9.4 12 4.4l9.2 5v11.2H2.8z"/><path d="M8 20.6v-6.4h8v6.4M8 17h8"/>',
    flag: '<path d="M5 21V3.6h9.6l-1 3 6 0v8.4H6"/>',
    lightning: '<path d="M13.4 2.6 4.6 13.6h6l-1.4 7.8 9-11.4h-6z"/>',
    shield: '<path d="M12 2.8 4.4 6v6c0 4.4 3.2 7.8 7.6 9.2 4.4-1.4 7.6-4.8 7.6-9.2V6z"/><path d="M9 12l2.4 2.4L15.4 10"/>',
    link: '<path d="M9.6 14.4a4.4 4.4 0 0 0 6.2 0l2.6-2.6a4.4 4.4 0 0 0-6.2-6.2l-1 1"/><path d="M14.4 9.6a4.4 4.4 0 0 0-6.2 0l-2.6 2.6a4.4 4.4 0 0 0 6.2 6.2l1-1"/>',
    code: '<path d="M8.4 7.4 3.8 12l4.6 4.6M15.6 7.4 20.2 12l-4.6 4.6M13.6 4.4l-3.2 15.2"/>',
    database: '<ellipse cx="12" cy="6" rx="8.4" ry="3.2"/><path d="M3.6 6v12c0 1.8 3.8 3.2 8.4 3.2s8.4-1.4 8.4-3.2V6"/><path d="M3.6 12c0 1.8 3.8 3.2 8.4 3.2s8.4-1.4 8.4-3.2"/>',
    swap: '<path d="M4.4 8.4h15.2L16 4.8M19.6 15.6H4.4L8 19.2"/>',
    plus: '<path d="M12 5.4v13.2M5.4 12h13.2"/>',
    minus: '<path d="M5.4 12h13.2"/>',
    menu: '<path d="M3.4 6.6h17.2M3.4 12h17.2M3.4 17.4h17.2"/>',
    external: '<path d="M14.4 3.6h6v6M20.4 3.6 11.6 12.4"/><path d="M18.6 13.6v5.2a1.8 1.8 0 0 1-1.8 1.8H5.2a1.8 1.8 0 0 1-1.8-1.8V7.2a1.8 1.8 0 0 1 1.8-1.8h5.2"/>',
    expand: '<path d="M8.6 3.4H3.4v5.2M15.4 3.4h5.2v5.2M20.6 15.4v5.2h-5.2M3.4 15.4v5.2h5.2"/>',
    layers: '<path d="m12 2.8 9 4.6-9 4.6-9-4.6z"/><path d="m3 12.4 9 4.6 9-4.6M3 17.2l9 4.6 9-4.6"/>',
    calendar: '<rect x="3.4" y="5" width="17.2" height="15.6" rx="2"/><path d="M8 2.8v4.4M16 2.8v4.4M3.4 10.4h17.2"/>',
    coin: '<circle cx="12" cy="12" r="9.2"/><path d="M15 9.2a3.4 3.4 0 1 0 0 5.6M12 6.4v11.2"/>',
    fire: '<path d="M12 21.4c3.6 0 6.4-2.6 6.4-6 0-4.6-4.4-6.4-4.4-10.8-2.4 1.2-4 3.6-4 6 0-1.2-.8-2.4-1.6-3-1.6 1.8-2.8 4.4-2.8 7.8 0 3.4 2.8 6 6.4 6z"/>',
    target: '<circle cx="12" cy="12" r="9.2"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.3"/>',
    sort: '<path d="M8 4.6v14.8M4.4 8.2 8 4.6l3.6 3.6M16 19.4V4.6M12.4 15.8 16 19.4l3.6-3.6"/>',
    building: '<rect x="4.4" y="2.8" width="15.2" height="18.4" rx="1.8"/><path d="M8.6 7.4h2M13.4 7.4h2M8.6 11.4h2M13.4 11.4h2M10.4 21.2v-4.6h3.2v4.6"/>',
    steel: '<path d="M2.8 8.4h18.4v7.2H2.8z"/><path d="M6.6 8.4v7.2M10.4 8.4v7.2M14.2 8.4v7.2M18 8.4v7.2"/>',
    gps: '<circle cx="12" cy="12" r="3"/><circle cx="12" cy="12" r="8.4"/><path d="M12 1.6v2.4M12 20v2.4M1.6 12h2.4M20 12h2.4"/>',
    sync: '<path d="M20.6 8.4A9.2 9.2 0 0 0 5 6.6L3.4 8.4"/><path d="M3.4 3.4v5h5M3.4 15.6a9.2 9.2 0 0 0 15.6 1.8l1.6-1.8"/><path d="M20.6 20.6v-5h-5"/>',
    doc: '<rect x="4.4" y="2.8" width="15.2" height="18.4" rx="2"/><path d="M8.4 8h7.2M8.4 12h7.2M8.4 16h4"/>',
    percent: '<circle cx="7" cy="7" r="2.6"/><circle cx="17" cy="17" r="2.6"/><path d="M19 5 5 19"/>',
    trendUp: '<path d="M3.4 17.4 9 11.8l3.6 3.6 8-8"/><path d="M15.6 7.4h5v5"/>',
    trendDown: '<path d="M3.4 6.6 9 12.2l3.6-3.6 8 8"/><path d="M15.6 16.6h5v-5"/>'
  };

  ZC.icon = function (name, cls) {
    return '<svg class="ic ' + (cls || '') + '" aria-hidden="true"><use href="#i-' + name + '"/></svg>';
  };

  ZC.injectSprite = function () {
    if (document.getElementById('zc-sprite')) return;
    var s = '<svg id="zc-sprite" style="display:none" xmlns="http://www.w3.org/2000/svg">';
    for (var k in ICONS) {
      s += '<symbol id="i-' + k + '" viewBox="0 0 24 24">' + S + ICONS[k] + '</g></symbol>';
    }
    document.body.insertAdjacentHTML('afterbegin', s + '</svg>');
  };

  /* ============================ 2. 导航 ============================ */
  ZC.NAV = [
    {
      group: '货主 · 采购员',
      items: [
        { id: 'dashboard', name: '货主工作台', icon: 'dashboard', href: 'dashboard.html' },
        { id: 'purchase-orders', name: '采购订单 / 待发运', icon: 'box', href: 'purchase-orders.html', badge: '12' },
        { id: 'demand-create', name: '发布运输需求', icon: 'addBox', href: 'demand-create.html' },
        { id: 'demand-list', name: '运输需求管理', icon: 'orders', href: 'demand-list.html' },
        { id: 'bidding-hall', name: '统一竞价大厅', icon: 'gavel', href: 'bidding-hall.html', badge: '8' }
      ]
    },
    {
      group: '拼车业务 · 核心',
      items: [
        { id: 'carpool-center', name: '拼车中心', icon: 'users', href: 'carpool-center.html', hot: true },
        { id: 'carpool-match', name: '智能撮合工作台', icon: 'magic', href: 'carpool-match.html' },
        { id: 'carpool-detail', name: '拼车组详情', icon: 'route', href: 'carpool-detail.html' }
      ]
    },
    {
      group: '物流履约',
      items: [
        { id: 'waybill-board', name: '运单看板', icon: 'board', href: 'waybill-board.html' },
        { id: 'waybill-detail', name: '运单全链路跟踪', icon: 'mapPin', href: 'waybill-detail.html' },
        { id: 'document-center', name: '单据中心（磅/回单）', icon: 'doc', href: 'document-center.html' },
        { id: 'exception-center', name: '异常工单', icon: 'alert', href: 'exception-center.html', badge: '5', danger: true }
      ]
    },
    {
      group: '平台运营 · 我方',
      items: [
        { id: 'dispatch-console', name: '调度作战台', icon: 'console', href: 'dispatch-console.html' },
        { id: 'channel-manage', name: '第三方渠道对接', icon: 'plug', href: 'channel-manage.html' },
        { id: 'channel-monitor', name: '渠道接口监控', icon: 'pulse', href: 'channel-monitor.html' },
        { id: 'settlement', name: '结算对账', icon: 'wallet', href: 'settlement.html' },
        { id: 'analytics', name: '经营数据分析', icon: 'chart', href: 'analytics.html' }
      ]
    },
    {
      group: '更多视图',
      items: [
        { id: 'bigscreen', name: '调度指挥大屏', icon: 'monitor', href: 'bigscreen.html', blank: true },
        { id: 'mobile-buyer', name: '货主移动端 H5', icon: 'phone', href: 'mobile-buyer.html' },
        { id: 'mobile-driver', name: '司机端 H5（映射）', icon: 'truck', href: 'mobile-driver.html' },
        { id: 'overview', name: '原型总览', icon: 'grid', href: '../index.html' }
      ]
    }
  ];

  ZC.shell = function (opt) {
    opt = opt || {};
    ZC.injectSprite();
    var nav = '';
    ZC.NAV.forEach(function (g) {
      nav += '<div class="sb-group">' + g.group + '</div>';
      g.items.forEach(function (it) {
        var on = it.id === opt.active ? ' on' : '';
        var badge = it.badge
          ? '<span class="sb-dot' + (it.danger ? '' : (it.hot ? '' : ' gray')) + '"' +
            (it.hot ? ' style="background:var(--hot)"' : '') + '>' + it.badge + '</span>'
          : (it.hot ? '<span class="sb-dot" style="background:var(--hot)">拼</span>' : '');
        nav += '<a class="sb-item' + on + '" href="' + it.href + '"' + (it.blank ? ' target="_blank"' : '') + '>' +
          ZC.icon(it.icon, 'ic-18') + '<span class="ell">' + it.name + '</span>' + badge + '</a>';
      });
    });

    var role = opt.role || { name: '陈志远', desc: '采购员 · 宏远钢构', abbr: '陈', color: '' };
    var actions = opt.actions || '';

    var shell =
      '<div class="app">' +
        '<aside class="sidebar">' +
          '<div class="sb-brand">' +
            '<div class="sb-logo">' + ZC.icon('truck', 'ic-18') + '</div>' +
            '<div><div class="sb-name">找车 ZhaoChe</div><div class="sb-sub">STEEL LOGISTICS HUB</div></div>' +
          '</div>' +
          '<div class="sb-scroll">' + nav + '</div>' +
          '<div class="sb-foot">' +
            '<div class="row" style="gap:6px"><span class="stat t-ok pulse">渠道 6 家在线</span></div>' +
            '<div style="margin-top:3px;color:#5b6479">v1.0 原型 · 信息整合平台</div>' +
          '</div>' +
        '</aside>' +
        '<div class="main">' +
          '<header class="topbar">' +
            '<div class="tb-title">' + (opt.title || '') + '</div>' +
            (opt.desc ? '<div class="tb-desc">' + opt.desc + '</div>' : '') +
            '<div class="tb-right">' + actions +
              '<div class="search"><label>' + ZC.icon('search', 'ic-14') + '</label><input placeholder="搜运单号 / 需求号 / 车牌"></label></div>' +
              '<button class="tb-icon" title="刷新">' + ZC.icon('refresh', 'ic-18') + '</button>' +
              '<button class="tb-icon" title="消息">' + ZC.icon('bell', 'ic-18') + '<i class="pip"></i></button>' +
              '<button class="tb-icon" title="设置">' + ZC.icon('settings', 'ic-18') + '</button>' +
              '<div class="user"><div class="avatar ' + (role.color || '') + '">' + role.abbr + '</div>' +
                '<div style="line-height:1.25"><div style="font-size:12.5px;font-weight:600">' + role.name + '</div>' +
                '<div style="font-size:10.5px;color:var(--text-3)">' + role.desc + '</div></div>' +
                ZC.icon('chevronDown', 'ic-14') + '</div>' +
            '</div>' +
          '</header>' +
          '<div class="' + (opt.wide ? 'page-wide' : 'page') + '" id="zc-page"></div>' +
        '</div>' +
      '</div>';

    var content = document.getElementById('page');
    var html = content ? content.innerHTML : '';
    if (content) content.remove();
    document.body.insertAdjacentHTML('beforeend', shell);
    document.getElementById('zc-page').innerHTML = html;
    ZC.bindUI();
    document.title = (opt.title || '找车 ZhaoChe') + ' · 找车 ZhaoChe';
  };

  /* 通用交互绑定：tab / seg / chip / switch / radio-card */
  ZC.bindUI = function () {
    document.addEventListener('click', function (e) {
      var t = e.target.closest('.tab, .seg-i, .chip[data-toggle], .switch, .radio-card');
      if (!t) return;
      if (t.classList.contains('switch')) { t.classList.toggle('on'); return; }
      if (t.classList.contains('chip')) { t.classList.toggle('on'); return; }
      var box = t.parentElement;
      [].forEach.call(box.children, function (c) { c.classList.remove('on'); });
      t.classList.add('on');
    });
  };

  /* ============================ 3. 工具 ============================ */
  ZC.money = function (n, d) {
    d = d === undefined ? 0 : d;
    return (n || 0).toLocaleString('zh-CN', { minimumFractionDigits: d, maximumFractionDigits: d });
  };
  ZC.pct = function (n, d) { return ((n || 0) * 100).toFixed(d === undefined ? 1 : d) + '%'; };

  /* 平台标准状态 → 展示样式 */
  var ST = {
    DRAFT: ['草稿', 'tag'], PENDING_MATCH: ['待撮合', 'tag-info'], POOLING: ['拼车池中', 'tag-hot'],
    GROUPED: ['已成组', 'tag-purple'], DISPATCHING: ['渠道分发中', 'tag-brand'], BIDDING: ['竞价中', 'tag-warn'],
    AWARDED: ['已定标', 'tag-ok'], NO_BID: ['流标', 'tag-danger'], IN_EXECUTION: ['执行中', 'tag-brand'],
    COMPLETED: ['已完成', 'tag-ok'], SETTLED: ['已结算', 'tag-steel'], CANCELLED: ['已取消', 'tag'],
    ASSIGNED: ['已派车', 'tag-info'], TO_PICKUP: ['前往提货', 'tag-info'], AT_WAREHOUSE: ['到仓排队', 'tag-warn'],
    LOADING: ['装货中', 'tag-warn'], WEIGHED: ['已过磅', 'tag-purple'], IN_TRANSIT: ['在途运输', 'tag-brand'],
    ARRIVED: ['到达卸货地', 'tag-info'], UNLOADING: ['卸货中', 'tag-warn'], SIGNED: ['已签收', 'tag-ok'],
    POD_UPLOADED: ['回单已回传', 'tag-ok'], EXCEPTION: ['异常', 'tag-danger'], UNMAPPED: ['状态未映射', 'tag-danger'],
    FORMING: ['组队中', 'tag-hot'], LOCKED: ['已锁定', 'tag-purple'], DISSOLVED: ['已解散', 'tag'],
    REGROUPING: ['重组中', 'tag-warn']
  };
  ZC.st = function (code, extra) {
    var v = ST[code] || [code, 'tag'];
    return '<span class="tag ' + v[1] + ' ' + (extra || '') + '">' + v[0] + '</span>';
  };
  ZC.stName = function (code) { return (ST[code] || [code])[0]; };

  /* 倒计时 */
  ZC.countdown = function (sel, endTs, cls) {
    var el = typeof sel === 'string' ? document.querySelectorAll(sel) : [sel];
    function tick() {
      [].forEach.call(el, function (n) {
        var end = +n.dataset.end || endTs;
        var s = Math.max(0, Math.floor((end - Date.now()) / 1000));
        var h = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60), ss = s % 60;
        var c = n.dataset.cls || cls || '';
        n.innerHTML = '<span class="cd-cell ' + c + '">' + String(h).padStart(2, '0') + '</span>:' +
          '<span class="cd-cell ' + c + '">' + String(m).padStart(2, '0') + '</span>:' +
          '<span class="cd-cell ' + c + '">' + String(ss).padStart(2, '0') + '</span>';
      });
    }
    tick(); setInterval(tick, 1000);
  };

  ZC.toast = function (msg, type) {
    var d = document.createElement('div');
    d.style.cssText = 'position:fixed;left:50%;top:70px;transform:translateX(-50%);z-index:200;' +
      'background:' + (type === 'err' ? '#e5484d' : type === 'warn' ? '#f59e0b' : '#101828') + ';color:#fff;' +
      'padding:9px 18px;border-radius:8px;font-size:13px;box-shadow:0 8px 24px rgba(0,0,0,.2);opacity:0;transition:.2s';
    d.textContent = msg;
    document.body.appendChild(d);
    requestAnimationFrame(function () { d.style.opacity = 1; d.style.top = '80px'; });
    setTimeout(function () { d.style.opacity = 0; setTimeout(function () { d.remove(); }, 250); }, 1800);
  };

  /* ============================ 4. SVG 图表引擎 ============================ */
  var PAL = ['#1b5af5', '#ff6b2c', '#0fa968', '#7c5cfc', '#f59e0b', '#0ea5e9', '#e5484d', '#64748b'];
  function $(sel) { return typeof sel === 'string' ? document.querySelector(sel) : sel; }
  function nice(max) {
    if (max <= 0) return 10;
    var p = Math.pow(10, Math.floor(Math.log10(max)));
    var r = max / p;
    var m = r <= 1 ? 1 : r <= 2 ? 2 : r <= 2.5 ? 2.5 : r <= 5 ? 5 : 10;
    return m * p;
  }
  function fmtAxis(v) {
    if (Math.abs(v) >= 10000) return (v / 10000).toFixed(v % 10000 === 0 ? 0 : 1) + 'w';
    if (Math.abs(v) >= 1000) return (v / 1000).toFixed(v % 1000 === 0 ? 0 : 1) + 'k';
    return (Math.round(v * 100) / 100) + '';
  }
  function path(pts, smooth) {
    if (!pts.length) return '';
    if (!smooth) return 'M' + pts.map(function (p) { return p[0].toFixed(1) + ' ' + p[1].toFixed(1); }).join('L');
    var d = 'M' + pts[0][0].toFixed(1) + ' ' + pts[0][1].toFixed(1);
    for (var i = 0; i < pts.length - 1; i++) {
      var p0 = pts[i], p1 = pts[i + 1];
      var cx = (p0[0] + p1[0]) / 2;
      d += 'C' + cx.toFixed(1) + ' ' + p0[1].toFixed(1) + ',' + cx.toFixed(1) + ' ' + p1[1].toFixed(1) +
        ',' + p1[0].toFixed(1) + ' ' + p1[1].toFixed(1);
    }
    return d;
  }

  /* 折线 / 面积图 */
  ZC.line = function (sel, o) {
    var el = $(sel); if (!el) return;
    var W = el.clientWidth || 600, H = o.height || 220;
    var pad = { t: 16, r: 14, b: 26, l: 42 };
    if (o.legend !== false) pad.t = 30;
    var iw = W - pad.l - pad.r, ih = H - pad.t - pad.b;
    var series = o.series, labels = o.labels;
    var max = 0;
    series.forEach(function (s) { s.data.forEach(function (v) { if (v > max) max = v; }); });
    max = nice(max * 1.12);
    var step = labels.length > 1 ? iw / (labels.length - 1) : iw;
    var X = function (i) { return pad.l + i * step; };
    var Y = function (v) { return pad.t + ih - v / max * ih; };

    var gc = o.dark ? 'rgba(90,140,240,.2)' : '#eef1f6';
    var tc = o.dark ? '#8ba6d6' : '#8b95a8';
    var g = '';
    for (var k = 0; k <= 4; k++) {
      var y = pad.t + ih - ih / 4 * k;
      g += '<line x1="' + pad.l + '" y1="' + y.toFixed(1) + '" x2="' + (W - pad.r) + '" y2="' + y.toFixed(1) +
        '" stroke="' + gc + '" stroke-width="1"/>' +
        '<text x="' + (pad.l - 7) + '" y="' + (y + 3.5).toFixed(1) + '" text-anchor="end" font-size="10" fill="' + tc + '">' +
        fmtAxis(max / 4 * k) + '</text>';
    }
    labels.forEach(function (l, i) {
      if (labels.length > 12 && i % 2) return;
      g += '<text x="' + X(i).toFixed(1) + '" y="' + (H - 8) + '" text-anchor="middle" font-size="10" fill="' + tc + '">' + l + '</text>';
    });

    var defs = '', body = '', dots = '', legend = '';
    series.forEach(function (s, si) {
      var c = s.color || PAL[si % PAL.length];
      var pts = s.data.map(function (v, i) { return [X(i), Y(v)]; });
      var d = path(pts, o.smooth !== false);
      if (o.area !== false) {
        var id = 'lg' + Math.random().toString(36).slice(2, 8);
        defs += '<linearGradient id="' + id + '" x1="0" y1="0" x2="0" y2="1">' +
          '<stop offset="0" stop-color="' + c + '" stop-opacity=".26"/>' +
          '<stop offset="1" stop-color="' + c + '" stop-opacity="0"/></linearGradient>';
        body += '<path d="' + d + 'L' + X(pts.length - 1).toFixed(1) + ' ' + (pad.t + ih) + 'L' + pad.l + ' ' + (pad.t + ih) +
          'Z" fill="url(#' + id + ')"/>';
      }
      body += '<path d="' + d + '" fill="none" stroke="' + c + '" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"' +
        (s.dash ? ' stroke-dasharray="5 4"' : '') + '/>';
      if (o.dots !== false) {
        pts.forEach(function (p, i) {
          dots += '<circle cx="' + p[0].toFixed(1) + '" cy="' + p[1].toFixed(1) + '" r="2.8" fill="#fff" stroke="' + c + '" stroke-width="2"><title>' +
            labels[i] + ' · ' + s.name + ' ' + ZC.money(s.data[i], 0) + '</title></circle>';
        });
      }
      legend += '<g transform="translate(' + (pad.l + si * 96) + ',14)">' +
        '<rect x="0" y="-5" width="10" height="3" rx="1.5" fill="' + c + '"/>' +
        '<text x="15" y="0" font-size="11" fill="' + (o.dark ? '#a9c0e8' : '#55617a') + '">' + s.name + '</text></g>';
    });

    el.innerHTML = '<svg viewBox="0 0 ' + W + ' ' + H + '" style="width:100%;height:' + H + 'px">' +
      '<defs>' + defs + '</defs>' + g + body + dots + (o.legend === false ? '' : legend) + '</svg>';
  };

  /* 柱状图（支持堆叠 / 分组） */
  ZC.bar = function (sel, o) {
    var el = $(sel); if (!el) return;
    var W = el.clientWidth || 600, H = o.height || 220;
    var pad = { t: o.legend === false ? 14 : 30, r: 14, b: 28, l: 42 };
    var iw = W - pad.l - pad.r, ih = H - pad.t - pad.b;
    var series = o.series, labels = o.labels, stack = !!o.stack;
    var max = 0;
    if (stack) {
      labels.forEach(function (_, i) {
        var s = 0; series.forEach(function (se) { s += se.data[i] || 0; });
        if (s > max) max = s;
      });
    } else series.forEach(function (s) { s.data.forEach(function (v) { if (v > max) max = v; }); });
    max = nice(max * 1.14);
    var bw = iw / labels.length;
    var inner = stack ? bw * 0.46 : bw * 0.62 / series.length;
    var Y = function (v) { return pad.t + ih - v / max * ih; };

    var gc = o.dark ? 'rgba(90,140,240,.2)' : '#eef1f6';
    var tc = o.dark ? '#8ba6d6' : '#8b95a8';
    var g = '';
    for (var k = 0; k <= 4; k++) {
      var y = pad.t + ih - ih / 4 * k;
      g += '<line x1="' + pad.l + '" y1="' + y.toFixed(1) + '" x2="' + (W - pad.r) + '" y2="' + y.toFixed(1) + '" stroke="' + gc + '"/>' +
        '<text x="' + (pad.l - 7) + '" y="' + (y + 3.5).toFixed(1) + '" text-anchor="end" font-size="10" fill="' + tc + '">' + fmtAxis(max / 4 * k) + '</text>';
    }
    var body = '', legend = '';
    labels.forEach(function (l, i) {
      var cx = pad.l + bw * i + bw / 2;
      g += '<text x="' + cx.toFixed(1) + '" y="' + (H - 9) + '" text-anchor="middle" font-size="10" fill="' + tc + '">' + l + '</text>';
      var acc = 0;
      series.forEach(function (s, si) {
        var c = s.color || PAL[si % PAL.length];
        var v = s.data[i] || 0;
        var h = v / max * ih;
        var x = stack ? cx - inner / 2 : pad.l + bw * i + bw * 0.19 + si * inner;
        var y2 = stack ? Y(acc + v) : Y(v);
        var r = stack ? (si === series.length - 1 ? 3 : 0) : 3;
        body += '<rect x="' + x.toFixed(1) + '" y="' + y2.toFixed(1) + '" width="' + (stack ? inner : inner * 0.82).toFixed(1) +
          '" height="' + Math.max(0, h).toFixed(1) + '" rx="' + r + '" fill="' + c + '" opacity="' + (s.opacity || 1) + '">' +
          '<title>' + l + ' · ' + s.name + ' ' + ZC.money(v, 0) + '</title></rect>';
        acc += v;
      });
    });
    series.forEach(function (s, si) {
      legend += '<g transform="translate(' + (pad.l + si * 90) + ',14)">' +
        '<rect x="0" y="-7" width="9" height="9" rx="2" fill="' + (s.color || PAL[si % PAL.length]) + '"/>' +
        '<text x="14" y="0" font-size="11" fill="' + (o.dark ? '#a9c0e8' : '#55617a') + '">' + s.name + '</text></g>';
    });
    el.innerHTML = '<svg viewBox="0 0 ' + W + ' ' + H + '" style="width:100%;height:' + H + 'px">' + g + body +
      (o.legend === false ? '' : legend) + '</svg>';
  };

  /* 横向条形排行 */
  ZC.hbar = function (sel, o) {
    var el = $(sel); if (!el) return;
    var items = o.items, max = Math.max.apply(null, items.map(function (i) { return i.value; })) * 1.02;
    var h = o.rowH || 30;
    var html = '';
    items.forEach(function (it, i) {
      var c = it.color || PAL[i % PAL.length];
      html += '<div style="margin-bottom:' + (i === items.length - 1 ? 0 : 9) + 'px' + (o.dark ? ';color:#cfe0ff' : '') + '">' +
        '<div class="row" style="font-size:11.5px;margin-bottom:3px"><span class="' + (o.rankStyle ? 'b6' : '') + '">' +
        (o.rank ? '<span class="num t-3" style="display:inline-block;width:14px">' + (i + 1) + '</span>' : '') + it.name + '</span>' +
        '<span class="spacer"></span><span class="num b6">' + (it.text || ZC.money(it.value)) + '</span></div>' +
        '<div class="pbar" style="height:' + (o.thin ? 5 : 7) + 'px' + (o.dark ? ';background:rgba(90,140,240,.22)' : '') + '"><i style="width:' + (it.value / max * 100).toFixed(1) +
        '%;background:' + c + '"></i></div></div>';
    });
    el.innerHTML = html;
  };

  /* 环形图 */
  ZC.donut = function (sel, o) {
    var el = $(sel); if (!el) return;
    var size = o.size || 160, r = size / 2, thick = o.thick || 20, rr = r - thick / 2;
    var total = o.items.reduce(function (a, b) { return a + b.value; }, 0) || 1;
    var ang = -90, arcs = '';
    o.items.forEach(function (it, i) {
      var a = it.value / total * 360;
      var c = it.color || PAL[i % PAL.length];
      var large = a > 180 ? 1 : 0;
      var s = ang * Math.PI / 180, e = (ang + a - (o.gap === false ? 0 : 1.4)) * Math.PI / 180;
      arcs += '<path d="M' + (r + rr * Math.cos(s)).toFixed(2) + ' ' + (r + rr * Math.sin(s)).toFixed(2) +
        'A' + rr + ' ' + rr + ' 0 ' + large + ' 1 ' + (r + rr * Math.cos(e)).toFixed(2) + ' ' + (r + rr * Math.sin(e)).toFixed(2) +
        '" fill="none" stroke="' + c + '" stroke-width="' + thick + '" stroke-linecap="' + (o.round ? 'round' : 'butt') + '">' +
        '<title>' + it.name + ' ' + ZC.money(it.value) + '</title></path>';
      ang += a;
    });
    var center = o.center
      ? '<div class="txt"><div style="font-size:' + (o.centerSize || 21) + 'px;font-weight:700;font-family:var(--mono)' +
        (o.dark ? ';color:#57d9ff' : '') + '">' + o.center + '</div><div style="font-size:11px;color:' +
        (o.dark ? '#8ba6d6' : 'var(--text-3)') + '">' + (o.centerSub || '') + '</div></div>' : '';
    var legend = '';
    if (o.legend !== false) {
      legend = '<div style="flex:1;min-width:0">';
      o.items.forEach(function (it, i) {
        legend += '<div class="row" style="font-size:11.5px;padding:2.5px 0">' +
          '<i style="width:8px;height:8px;border-radius:2px;background:' + (it.color || PAL[i % PAL.length]) + ';flex:none"></i>' +
          '<span class="ell" style="max-width:118px' + (o.dark ? ';color:#a9c0e8' : '') + '">' + it.name + '</span><span class="spacer"></span>' +
          '<span class="num b6">' + (it.text || ZC.pct(it.value / total, 0)) + '</span></div>';
      });
      legend += '</div>';
    }
    el.innerHTML = '<div class="row gap16" style="justify-content:center">' +
      '<div class="fill-ring" style="width:' + size + 'px;height:' + size + 'px;flex:none">' +
      '<svg width="' + size + '" height="' + size + '"><circle cx="' + r + '" cy="' + r + '" r="' + rr +
      '" fill="none" stroke="' + (o.dark ? 'rgba(90,140,240,.18)' : '#f0f3f8') + '" stroke-width="' + thick + '"/>' + arcs + '</svg>' + center + '</div>' + legend + '</div>';
  };

  /* 迷你走势 */
  ZC.spark = function (sel, data, color, h) {
    var el = $(sel); if (!el) return;
    var W = el.clientWidth || 120; h = h || 30;
    var max = Math.max.apply(null, data), min = Math.min.apply(null, data);
    var rng = max - min || 1;
    var pts = data.map(function (v, i) { return [i / (data.length - 1) * W, h - 3 - (v - min) / rng * (h - 8)]; });
    color = color || '#1b5af5';
    var id = 'sp' + Math.random().toString(36).slice(2, 7);
    el.innerHTML = '<svg viewBox="0 0 ' + W + ' ' + h + '" style="width:100%;height:' + h + 'px">' +
      '<defs><linearGradient id="' + id + '" x1="0" y1="0" x2="0" y2="1">' +
      '<stop offset="0" stop-color="' + color + '" stop-opacity=".3"/><stop offset="1" stop-color="' + color + '" stop-opacity="0"/></linearGradient></defs>' +
      '<path d="' + path(pts, true) + 'L' + W + ' ' + h + 'L0 ' + h + 'Z" fill="url(#' + id + ')"/>' +
      '<path d="' + path(pts, true) + '" fill="none" stroke="' + color + '" stroke-width="1.8"/>' +
      '<circle cx="' + pts[pts.length - 1][0].toFixed(1) + '" cy="' + pts[pts.length - 1][1].toFixed(1) + '" r="2.4" fill="' + color + '"/></svg>';
  };

  /* 仪表盘（满载率 / 达成率） */
  ZC.gauge = function (sel, o) {
    var el = $(sel); if (!el) return;
    var size = o.size || 150, r = size / 2, rr = r - 13;
    var v = Math.max(0, Math.min(1, o.value));
    var start = 145, sweep = 250;
    function pt(a) { var x = a * Math.PI / 180; return [(r + rr * Math.cos(x)).toFixed(2), (r + rr * Math.sin(x)).toFixed(2)]; }
    var a0 = pt(start), a1 = pt(start + sweep), av = pt(start + sweep * v);
    var color = o.color || (v >= .85 ? '#0fa968' : v >= .6 ? '#f59e0b' : '#e5484d');
    el.innerHTML = '<div class="fill-ring" style="width:' + size + 'px;height:' + (size * 0.82) + 'px;margin:0 auto">' +
      '<svg width="' + size + '" height="' + size * 0.82 + '" viewBox="0 0 ' + size + ' ' + size * 0.82 + '">' +
      '<path d="M' + a0[0] + ' ' + a0[1] + 'A' + rr + ' ' + rr + ' 0 1 1 ' + a1[0] + ' ' + a1[1] + '" fill="none" stroke="#eef1f6" stroke-width="11" stroke-linecap="round"/>' +
      '<path d="M' + a0[0] + ' ' + a0[1] + 'A' + rr + ' ' + rr + ' 0 ' + (sweep * v > 180 ? 1 : 0) + ' 1 ' + av[0] + ' ' + av[1] +
      '" fill="none" stroke="' + color + '" stroke-width="11" stroke-linecap="round"/></svg>' +
      '<div class="txt" style="margin-top:-6px"><div style="font-size:23px;font-weight:700;font-family:var(--mono);color:' + color + '">' +
      ZC.pct(v, o.digits === undefined ? 1 : o.digits) + '</div>' +
      '<div style="font-size:11px;color:var(--text-3)">' + (o.label || '') + '</div></div></div>';
  };

  /* 热力矩阵 */
  ZC.heat = function (sel, o) {
    var el = $(sel); if (!el) return;
    var max = 0;
    o.rows.forEach(function (r) { r.data.forEach(function (v) { if (v > max) max = v; }); });
    var html = '<table style="width:100%;border-collapse:separate;border-spacing:3px;font-size:11px">';
    html += '<tr><td></td>' + o.cols.map(function (c) { return '<td class="center t-3" style="font-size:10.5px">' + c + '</td>'; }).join('') + '</tr>';
    o.rows.forEach(function (r) {
      html += '<tr><td class="t-2" style="white-space:nowrap;padding-right:4px">' + r.name + '</td>';
      r.data.forEach(function (v, i) {
        var a = max ? (0.08 + v / max * 0.92) : 0.08;
        html += '<td style="background:rgba(27,90,245,' + a.toFixed(2) + ');border-radius:4px;height:26px;text-align:center;color:' +
          (a > .55 ? '#fff' : '#55617a') + '" title="' + r.name + ' / ' + o.cols[i] + '：' + v + '">' + (v || '') + '</td>';
      });
      html += '</tr>';
    });
    el.innerHTML = html + '</table>';
  };

  /* ============================ 5. 示意地图（自绘，无需 Key） ============================ */
  /* opts: { height, nodes:[{x,y,type,name,sub}], route:[[x,y]...], truck:{x,y,plate,pct},
            plan:[[x,y]...], legend:[], title }  坐标为 0~100 归一化 */
  ZC.map = function (sel, o) {
    var el = $(sel); if (!el) return;
    var H = o.height || 320;
    var W = el.clientWidth || 700;
    var X = function (v) { return (v / 100 * W).toFixed(1); };
    var Y = function (v) { return (v / 100 * H).toFixed(1); };
    var dark = !!o.dark;

    var land = dark
      ? ['#0d1a33', '#122448'] : ['#eef3f9', '#e3ebf4'];
    var s = '<svg viewBox="0 0 ' + W + ' ' + H + '" style="width:100%;height:' + H + 'px" preserveAspectRatio="none">';
    s += '<defs>' +
      '<linearGradient id="mg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="' + land[0] + '"/><stop offset="1" stop-color="' + land[1] + '"/></linearGradient>' +
      '<pattern id="mgrid" width="34" height="34" patternUnits="userSpaceOnUse">' +
      '<path d="M34 0H0V34" fill="none" stroke="' + (dark ? 'rgba(90,140,240,.13)' : 'rgba(140,160,190,.16)') + '" stroke-width="1"/></pattern>' +
      '<filter id="mshadow"><feDropShadow dx="0" dy="1.5" stdDeviation="1.6" flood-opacity=".28"/></filter>' +
      '</defs>';
    s += '<rect width="' + W + '" height="' + H + '" fill="url(#mg)"/><rect width="' + W + '" height="' + H + '" fill="url(#mgrid)"/>';

    /* 装饰：城市块、水域、路网 */
    var cityFill = dark ? 'rgba(70,120,220,.16)' : 'rgba(150,170,200,.15)';
    [[6, 10, 22, 16], [40, 6, 26, 13], [72, 22, 22, 18], [12, 60, 24, 20], [50, 66, 30, 22], [78, 56, 18, 14]]
      .forEach(function (b) {
        s += '<rect x="' + X(b[0]) + '" y="' + Y(b[1]) + '" width="' + X(b[2]) + '" height="' + Y(b[3]) +
          '" rx="8" fill="' + cityFill + '"/>';
      });
    s += '<path d="M0 ' + Y(46) + 'Q' + X(28) + ' ' + Y(38) + ' ' + X(52) + ' ' + Y(50) + 'T' + W + ' ' + Y(42) +
      '" fill="none" stroke="' + (dark ? 'rgba(60,150,230,.3)' : 'rgba(120,180,230,.5)') + '" stroke-width="9" stroke-linecap="round"/>';
    var roadC = dark ? 'rgba(120,160,230,.2)' : 'rgba(160,175,200,.42)';
    [[0, 24, 100, 30], [0, 72, 100, 62], [18, 0, 30, 100], [66, 0, 58, 100], [0, 90, 100, 12]].forEach(function (r) {
      s += '<path d="M' + X(r[0]) + ' ' + Y(r[1]) + 'Q' + X((r[0] + r[2]) / 2) + ' ' + Y((r[1] + r[3]) / 2 + 6) + ' ' +
        X(r[2]) + ' ' + Y(r[3]) + '" fill="none" stroke="' + roadC + '" stroke-width="2.4"/>';
    });

    /* 规划路径（虚线） */
    if (o.plan && o.plan.length > 1) {
      s += '<path d="M' + o.plan.map(function (p) { return X(p[0]) + ' ' + Y(p[1]); }).join('L') +
        '" fill="none" stroke="' + (dark ? '#4d8bff' : '#9db6e8') + '" stroke-width="2.4" stroke-dasharray="7 6" opacity=".85"/>';
    }
    /* 已行驶路径（实线 + 光晕） */
    if (o.route && o.route.length > 1) {
      var d = 'M' + o.route.map(function (p) { return X(p[0]) + ' ' + Y(p[1]); }).join('L');
      s += '<path d="' + d + '" fill="none" stroke="' + (dark ? 'rgba(87,217,255,.28)' : 'rgba(27,90,245,.18)') + '" stroke-width="9" stroke-linecap="round"/>';
      s += '<path d="' + d + '" fill="none" stroke="' + (dark ? '#57d9ff' : '#1b5af5') + '" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>';
    }
    /* 多条线路（大屏用） */
    (o.lines || []).forEach(function (ln) {
      s += '<path d="M' + ln.pts.map(function (p) { return X(p[0]) + ' ' + Y(p[1]); }).join('L') +
        '" fill="none" stroke="' + (ln.color || '#57d9ff') + '" stroke-width="' + (ln.w || 1.8) + '" opacity="' + (ln.op || .75) +
        '"' + (ln.dash ? ' stroke-dasharray="5 5"' : '') + '/>';
      var last = ln.pts[ln.pts.length - 1];
      s += '<circle cx="' + X(last[0]) + '" cy="' + Y(last[1]) + '" r="3" fill="' + (ln.color || '#57d9ff') + '"/>';
    });

    /* 节点 */
    (o.nodes || []).forEach(function (n) {
      var x = +X(n.x), y = +Y(n.y);
      var c = n.type === 'wh' ? '#1b5af5' : n.type === 'dest' ? '#0fa968' : n.type === 'stop' ? '#ff6b2c' : '#7c5cfc';
      if (n.type === 'wh') {
        s += '<g filter="url(#mshadow)"><rect x="' + (x - 11) + '" y="' + (y - 11) + '" width="22" height="22" rx="6" fill="' + c + '"/>' +
          '<path d="M' + (x - 5.5) + ' ' + (y + 4) + 'v-5l5.5-3.4 5.5 3.4v5z" fill="#fff" opacity=".95"/></g>';
      } else if (n.type === 'dest') {
        s += '<g filter="url(#mshadow)"><path d="M' + x + ' ' + (y + 10) + 'c5-6.4 8-10.4 8-13.4a8 8 0 1 0-16 0c0 3 3 7 8 13.4z" fill="' + c + '"/>' +
          '<circle cx="' + x + '" cy="' + (y - 3.6) + '" r="3.1" fill="#fff"/></g>';
      } else {
        s += '<g filter="url(#mshadow)"><circle cx="' + x + '" cy="' + y + '" r="9" fill="' + c + '"/>' +
          '<text x="' + x + '" y="' + (y + 3.6) + '" text-anchor="middle" font-size="10" font-weight="700" fill="#fff">' + (n.label || '') + '</text></g>';
      }
      if (n.name) {
        var tw = n.name.length * 6.4 + 12;
        s += '<g transform="translate(' + (x - tw / 2) + ',' + (y + 14) + ')">' +
          '<rect width="' + tw + '" height="' + (n.sub ? 30 : 17) + '" rx="4" fill="' + (dark ? 'rgba(10,22,48,.9)' : 'rgba(255,255,255,.94)') +
          '" stroke="' + (dark ? 'rgba(90,140,240,.35)' : '#e5e9f1') + '"/>' +
          '<text x="' + tw / 2 + '" y="12" text-anchor="middle" font-size="10.5" font-weight="600" fill="' + (dark ? '#cfe0ff' : '#101828') + '">' + n.name + '</text>' +
          (n.sub ? '<text x="' + tw / 2 + '" y="24" text-anchor="middle" font-size="9.5" fill="' + (dark ? '#8ba6d6' : '#8b95a8') + '">' + n.sub + '</text>' : '') +
          '</g>';
      }
    });

    /* 车辆当前位置 */
    if (o.truck) {
      var tx = +X(o.truck.x), ty = +Y(o.truck.y);
      s += '<g><circle cx="' + tx + '" cy="' + ty + '" r="18" fill="rgba(255,107,44,.18)">' +
        '<animate attributeName="r" values="13;24;13" dur="2.4s" repeatCount="indefinite"/>' +
        '<animate attributeName="opacity" values=".5;0;.5" dur="2.4s" repeatCount="indefinite"/></circle>' +
        '<circle cx="' + tx + '" cy="' + ty + '" r="13" fill="#ff6b2c" filter="url(#mshadow)"/>' +
        '<g transform="translate(' + (tx - 7) + ',' + (ty - 6) + ') scale(.58)" fill="none" stroke="#fff" stroke-width="2.6" stroke-linejoin="round">' +
        '<rect x="1.6" y="5.2" width="11" height="9.6" rx="1.4"/><path d="M12.6 8.8h3.7l3.3 3.85V15h-7z"/>' +
        '<circle cx="5.7" cy="17.8" r="2.1"/><circle cx="16.6" cy="17.8" r="2.1"/></g></g>';
      if (o.truck.plate) {
        var pw = o.truck.plate.length * 7 + 46;
        s += '<g transform="translate(' + (tx - pw / 2) + ',' + (ty - 42) + ')">' +
          '<rect width="' + pw + '" height="26" rx="6" fill="#ff6b2c" filter="url(#mshadow)"/>' +
          '<text x="10" y="17" font-size="11.5" font-weight="700" fill="#fff">' + o.truck.plate + '</text>' +
          '<text x="' + (pw - 10) + '" y="17" text-anchor="end" font-size="10.5" fill="rgba(255,255,255,.85)">' + (o.truck.pct || '') + '</text>' +
          '<path d="M' + (pw / 2 - 5) + ' 26l5 6 5-6z" fill="#ff6b2c"/></g>';
      }
    }
    s += '</svg>';

    var extra = '';
    if (o.legend) {
      extra += '<div class="map-legend">' + o.legend.map(function (l) {
        return '<div class="row" style="gap:5px"><i style="width:8px;height:8px;border-radius:2px;background:' + l[1] + '"></i>' +
          '<span style="color:' + (dark ? '#8ba6d6' : 'var(--text-2)') + '">' + l[0] + '</span></div>';
      }).join('') + '</div>';
    }
    if (o.tools !== false) {
      extra += '<div class="map-tools">' +
        '<button class="map-tool" title="放大">' + ZC.icon('plus', 'ic-14') + '</button>' +
        '<button class="map-tool" title="缩小">' + ZC.icon('minus', 'ic-14') + '</button>' +
        '<button class="map-tool" title="定位车辆">' + ZC.icon('gps', 'ic-14') + '</button>' +
        '<button class="map-tool" title="全屏">' + ZC.icon('expand', 'ic-14') + '</button></div>';
    }
    if (o.card) extra += '<div class="map-card">' + o.card + '</div>';
    el.classList.add('map-box');
    el.style.height = H + 'px';
    el.innerHTML = s + extra;
  };

  /* 车厢装载示意 */
  ZC.truckBed = function (sel, o) {
    var el = $(sel); if (!el) return;
    var cap = o.capacity, used = 0;
    var html = '';
    o.segs.forEach(function (sg, i) {
      used += sg.weight;
      html += '<div class="truck-seg c' + ((i % 5) + 1) + '" style="flex:' + sg.weight + '" title="' + sg.name + ' ' + sg.weight + 't">' +
        '<span class="ell">' + (sg.label || sg.weight + 't') + '</span></div>';
    });
    var rest = Math.max(0, cap - used);
    if (rest > 0.05) html += '<div class="truck-seg empty" style="flex:' + rest + '">空余 ' + rest.toFixed(1) + 't</div>';
    el.className = 'truck-bed';
    el.innerHTML = html;
  };

  /* 响应式重绘 */
  ZC.charts = [];
  ZC.draw = function (fn) { ZC.charts.push(fn); fn(); };
  var t;
  global.addEventListener('resize', function () {
    clearTimeout(t);
    t = setTimeout(function () { ZC.charts.forEach(function (f) { f(); }); }, 160);
  });

  global.ZC = ZC;
})(window);
