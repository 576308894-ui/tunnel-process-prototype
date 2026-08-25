(() => {
  'use strict';

  const $ = (s, root = document) => root.querySelector(s);
  const $$ = (s, root = document) => [...root.querySelectorAll(s)];
  const fmt = new Intl.NumberFormat('zh-CN', { maximumFractionDigits: 1 });

  const icons = {
    tunnel: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 21V10a8 8 0 0 1 16 0v11"/><path d="M8 21V11a4 4 0 0 1 8 0v10"/><path d="M2 21h20"/></svg>`,
    home: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V21h14V9.5"/><path d="M9 21v-6h6v6"/></svg>`,
    cycle: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M20 7h-7V2"/><path d="M20 7a9 9 0 1 0 1 8"/><path d="m20 7-4-4"/></svg>`,
    chart: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 20V10"/><path d="M10 20V4"/><path d="M16 20v-7"/><path d="M22 20H2"/></svg>`,
    user: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></svg>`,
    plus: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 5v14M5 12h14"/></svg>`,
    clock: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>`,
    warning: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M10.3 3.4 2.6 17a2 2 0 0 0 1.7 3h15.4a2 2 0 0 0 1.7-3L13.7 3.4a2 2 0 0 0-3.4 0Z"/><path d="M12 9v4M12 17h.01"/></svg>`,
    resource: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 17h16"/><path d="M6 17V9l6-4 6 4v8"/><path d="M9 17v-5h6v5"/><circle cx="7" cy="20" r="1"/><circle cx="17" cy="20" r="1"/></svg>`,
    search: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></svg>`,
    bell: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9"/><path d="M10 21h4"/></svg>`,
    more: `<svg viewBox="0 0 24 24" fill="currentColor"><circle cx="5" cy="12" r="1.5"/><circle cx="12" cy="12" r="1.5"/><circle cx="19" cy="12" r="1.5"/></svg>`,
    chevron: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m9 18 6-6-6-6"/></svg>`,
    edit: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L8 18l-4 1 1-4Z"/></svg>`,
    file: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M6 2h8l4 4v16H6z"/><path d="M14 2v5h5M9 12h6M9 16h6"/></svg>`,
    settings: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1-2.8 2.8-.1-.1a1.7 1.7 0 0 0-1.9-.3 1.7 1.7 0 0 0-1 1.6V21h-4v-.1a1.7 1.7 0 0 0-1-1.6 1.7 1.7 0 0 0-1.9.3l-.1.1L4.2 17l.1-.1a1.7 1.7 0 0 0 .3-1.9A1.7 1.7 0 0 0 3 14H3v-4h.1a1.7 1.7 0 0 0 1.6-1 1.7 1.7 0 0 0-.3-1.9L4.2 7 7 4.2l.1.1a1.7 1.7 0 0 0 1.9.3A1.7 1.7 0 0 0 10 3V3h4v.1a1.7 1.7 0 0 0 1 1.6 1.7 1.7 0 0 0 1.9-.3l.1-.1L19.8 7l-.1.1a1.7 1.7 0 0 0-.3 1.9 1.7 1.7 0 0 0 1.6 1h.1v4H21a1.7 1.7 0 0 0-1.6 1Z"/></svg>`,
    list: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M8 6h13M8 12h13M8 18h13"/><circle cx="3" cy="6" r="1" fill="currentColor"/><circle cx="3" cy="12" r="1" fill="currentColor"/><circle cx="3" cy="18" r="1" fill="currentColor"/></svg>`,
    database: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v7c0 1.7 3.6 3 8 3s8-1.3 8-3V5"/><path d="M4 12v7c0 1.7 3.6 3 8 3s8-1.3 8-3v-7"/></svg>`,
    users: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="9" cy="8" r="3"/><path d="M3 20a6 6 0 0 1 12 0"/><circle cx="17" cy="9" r="2.5"/><path d="M15 15a5 5 0 0 1 6 5"/></svg>`,
    download: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 3v12"/><path d="m7 10 5 5 5-5"/><path d="M4 21h16"/></svg>`,
    back: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m15 18-6-6 6-6"/></svg>`,
    check: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m5 12 4 4L19 6"/></svg>`,
    info: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7h.01"/></svg>`,
    logout: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M10 17l5-5-5-5"/><path d="M15 12H3"/><path d="M14 3h7v18h-7"/></svg>`,
    play: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M7 4.5v15a1 1 0 0 0 1.5.9l12-7.5a1 1 0 0 0 0-1.8l-12-7.5A1 1 0 0 0 7 4.5Z"/></svg>`,
    pause: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z"/></svg>`,
    stop: `<svg viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="6" width="12" height="12" rx="2"/></svg>`,
    flag: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M5 21V4"/><path d="M5 4h12l-2.5 3.5L17 11H5"/></svg>`,
    bolt: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M13 2 4.5 13.5H11L9.5 22 19 10h-6.5Z"/></svg>`,
    tag: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M3 12V4h8l10 10-8 8z"/><circle cx="8" cy="8" r="1.5" fill="currentColor"/></svg>`,
    layers: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="m12 3 9 5-9 5-9-5Z"/><path d="m3 13 9 5 9-5"/><path d="m3 17.5 9 5 9-5"/></svg>`,
    skip: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M5 5.5a1 1 0 0 1 1.6-.8L16 12l-9.4 7.3a1 1 0 0 1-1.6-.8Z"/><path d="M19 5a1 1 0 0 1 1 1v12a1 1 0 1 1-2 0V6a1 1 0 0 1 1-1Z"/></svg>`,
    target: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3.5"/><circle cx="12" cy="12" r=".8" fill="currentColor"/></svg>`,
    timer: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M9 2h6"/><path d="M12 2v4"/><circle cx="12" cy="13" r="8"/><path d="M12 13l3-3"/></svg>`
  };

  const processTemplates = {
    'Ⅳ-3.6': [
      ['刨断面、出渣底',60,66.3],['施工准备（含测量、大机设备到位）',60,82],['钻孔',140,100.9],['装药爆破',60,74.5],['通风出渣',300,453.7],['立架准备（排险、扒渣、推台车、测量）',50,94.8],['立钢架、挂网',180,130.8],['小导管、锚杆、报检',150,142.3],['喷射混凝土',240,327.6]
    ],
    'Ⅳ-4.0': [
      ['刨断面、出渣底',60,61.4],['施工准备（含测量、大机设备到位）',60,67.4],['钻孔',140,308.9],['装药爆破',60,108.6],['通风出渣',310,462.1],['立架准备（排险、扒渣、推台车、测量）',120,243.1],['立钢架、挂网',180,169.1],['小导管、锚杆、报检',150,173.5],['喷射混凝土',240,410]
    ],
    'Ⅴ-1.6': [
      ['刨断面、出渣底',40,null],['施工准备（含测量、大机设备到位）',60,null],['钻孔',90,null],['装药爆破',60,null],['通风出渣',260,null],['立架准备（排险、扒渣、推台车、测量）',50,null],['立钢架、挂网',180,null],['小导管、锚杆、报检',150,null],['喷射混凝土',180,null]
    ]
  };

  const STD_MAIN = ['开挖','出渣','立架','喷浆','其他'];
  const STD_SUBS = {
    '开挖': ['扒断面','开挖测量','钻孔','装药','爆破'],
    '出渣': ['通风排烟','出渣','扒渣排险','断面扫描'],
    '立架': ['初喷','支护测量','立架','锚杆','超前','锁脚','报检'],
    '喷浆': ['喷浆'],
    '其他': ['TSP','加深炮孔','地质雷达','监控量测','导线测量','高压进洞','风水电改造','瓦斯监测']
  };
  const subObjs = (...ns) => ns.map(n=>({name:n}));
  let workTemplates = [
    { id:'tp-iv-std', name:'XX项目标准钻爆模板', code:'MB-IV-DB', source:'集团引用', srcTemplateId:'gt-0001', srcTemplateName:'集团标准钻爆循环模板', refTime:'2026-07-02', createdAt:'2026-07-02', updatedAt:'2026-07-02', applicable:'适用于IV级围岩钻爆法常规开挖-出渣-立架-喷浆循环', status:'启用', remark:'引用集团标准钻爆模板后按项目实际生成', usedBy:['红寨隧道进口','红寨隧道出口','XX隧道进口'],
      mains:[ {id:'m1',name:'开挖',subs:subObjs('扒断面','开挖测量','钻孔','装药','爆破','断面复测')},
              {id:'m2',name:'出渣',subs:subObjs('通风排烟','出渣','扒渣排险','断面扫描')},
              {id:'m3',name:'立架',subs:subObjs('初喷','支护测量','立架','锚杆','超前','锁脚','报检')},
              {id:'m4',name:'喷浆',subs:subObjs('喷浆')} ] },
    { id:'tp-iii-lp', name:'III级连炮循环模板', code:'MB-III-LP', source:'集团引用', srcTemplateId:'gt-0002', srcTemplateName:'集团连炮施工模板', refTime:'2026-06-10', createdAt:'2026-06-10', updatedAt:'2026-06-10', applicable:'III级围岩连炮施工，开挖后直接进入出渣', status:'启用', remark:'连炮精简工序', usedBy:['XX隧道出口'],
      mains:[ {id:'m1',name:'开挖',subs:subObjs('开挖测量','钻孔','装药','爆破')},
              {id:'m2',name:'出渣',subs:subObjs('通风排烟','出渣')} ] },
    { id:'tp-daji', name:'大机施工模板', code:'MB-DJ', source:'项目自建', srcTemplateId:null, srcTemplateName:'', createdAt:'2026-05-20', updatedAt:'2026-05-20', applicable:'大机配套施工开挖-出渣-立架-喷浆', status:'启用', remark:'大机机械化配套', usedBy:[],
      mains:[ {id:'m1',name:'开挖',subs:subObjs('开挖测量','钻孔','装药','爆破')},
              {id:'m2',name:'出渣',subs:subObjs('通风排烟','出渣','扒渣排险','断面扫描')},
              {id:'m3',name:'立架',subs:subObjs('初喷','支护测量','立架','锚杆','锁脚','报检')},
              {id:'m4',name:'喷浆',subs:subObjs('喷浆')} ] },
    { id:'tp-other', name:'其他工序补充模板', code:'MB-QT', source:'项目自建', srcTemplateId:null, srcTemplateName:'', createdAt:'2026-04-02', updatedAt:'2026-04-02', applicable:'增加超前地质预报、监控量测等辅助工序', status:'停用', remark:'辅助工序补充循环', usedBy:[],
      mains:[ {id:'m1',name:'开挖',subs:subObjs('开挖测量','钻孔','装药','爆破')},
              {id:'m2',name:'出渣',subs:subObjs('通风排烟','出渣')},
              {id:'m3',name:'其他',subs:subObjs('TSP','监控量测','瓦斯监测')} ] }
  ];

  let groupTemplates = [
    { id:'gt-0001', name:'集团标准钻爆循环模板', code:'GTMB-0001', applicable:'适用于IV级围岩钻爆法常规开挖-出渣-立架-喷浆循环', status:'启用', remark:'集团统一标准的常规四工序循环模板', creator:'集团生产管理中心', createdAt:'2026-01-12', updatedAt:'2026-06-28', refProjects:[{name:'XX铁路项目',time:'2026-07-02'},{name:'红寨隧道项目',time:'2026-07-15'},{name:'XX高速公路项目',time:'2026-08-01'},{name:'合武铁路项目',time:'2026-08-06'}],
      mains:[ {id:'m1',name:'开挖',subs:subObjs('扒断面','开挖测量','钻孔','装药','爆破')},
              {id:'m2',name:'出渣',subs:subObjs('通风排烟','出渣','扒渣排险','断面扫描')},
              {id:'m3',name:'立架',subs:subObjs('初喷','支护测量','立架','锚杆','超前','锁脚','报检')},
              {id:'m4',name:'喷浆',subs:subObjs('喷浆')} ] },
    { id:'gt-0002', name:'集团连炮施工模板', code:'GTMB-0002', applicable:'适用于III级围岩连炮施工，开挖后直接出渣', status:'启用', remark:'连炮精简工序模板', creator:'集团生产管理中心', createdAt:'2026-02-20', updatedAt:'2026-05-14', refProjects:[{name:'成达万项目',time:'2026-06-10'},{name:'漳汕高铁项目',time:'2026-07-22'}],
      mains:[ {id:'m1',name:'开挖',subs:subObjs('开挖测量','钻孔','装药','爆破')},
              {id:'m2',name:'出渣',subs:subObjs('通风排烟','出渣')} ] },
    { id:'gt-0003', name:'集团大机施工模板', code:'GTMB-0003', applicable:'大机配套施工开挖-出渣-立架-喷浆', status:'启用', remark:'大机机械化配套标准模板', creator:'集团生产管理中心', createdAt:'2026-03-08', updatedAt:'2026-06-18', refProjects:[{name:'宝中铁路项目',time:'2026-07-30'}],
      mains:[ {id:'m1',name:'开挖',subs:subObjs('开挖测量','钻孔','装药','爆破')},
              {id:'m2',name:'出渣',subs:subObjs('通风排烟','出渣','扒渣排险','断面扫描')},
              {id:'m3',name:'立架',subs:subObjs('初喷','支护测量','立架','锚杆','锁脚','报检')},
              {id:'m4',name:'喷浆',subs:subObjs('喷浆')} ] },
    { id:'gt-0004', name:'集团其他工序补充模板', code:'GTMB-0004', applicable:'增加超前地质预报、监控量测等辅助工序', status:'停用', remark:'辅助工序补充模板，当前停用', creator:'集团生产管理中心', createdAt:'2026-04-02', updatedAt:'2026-06-01', refProjects:[],
      mains:[ {id:'m1',name:'开挖',subs:subObjs('开挖测量','钻孔','装药','爆破')},
              {id:'m2',name:'出渣',subs:subObjs('通风排烟','出渣')},
              {id:'m3',name:'其他',subs:subObjs('TSP','监控量测','瓦斯监测')} ] }
  ];

  const STD_ROCKS = ['II级','III级','IV级','V级'];
  const CYCLE_PROJECT = 'KSTB';
  const CYCLE_STATUSES = ['草稿','写实中','待确认','已完成'];
  const ROCK_CLASS = {'II级':'r2','III级':'r3','IV级':'r4','V级':'r5'};
  function cycleStatusTag(s){ return s==='草稿'?'gray':s==='写实中'?'blue':s==='待确认'?'orange':'green'; }
  function fmtH(h){ return h==null?'--':(typeof h==='number'?h.toFixed(1)+'h':'--'); }
  function overrateClass(o){ return o==null?'':(o<=0?'green':o>10?'orange':''); }
  const DEFAULT_DUR = {
    '扒断面':0.5,'开挖测量':1.0,'钻孔':3.5,'装药':1.5,'爆破':1.5,
    '通风排烟':0.5,'出渣':5.5,'扒渣排险':0.5,'断面扫描':0.5,
    '初喷':0.5,'支护测量':1.0,'立架':2.0,'锚杆':2.0,'超前':1.0,'锁脚':0.5,'报检':1.0,
    '喷浆':4.0,'TSP':0.5,'加深炮孔':1.0,'地质雷达':0.5,'监控量测':1.0,'导线测量':0.5,'高压进洞':0.5,'风水电改造':0.5,'瓦斯监测':0.5,'断面复测':0.5
  };
  function buildDurations(tpl, overrides) {
    const d={};
    tpl.mains.forEach(m=>{
      d[m.id]={};
      m.subs.forEach(s=>{
        const o=overrides&&overrides[m.id]&&overrides[m.id][s.name];
        d[m.id][s.name]=(o!=null)?o:(DEFAULT_DUR[s.name]!=null?DEFAULT_DUR[s.name]:null);
      });
    });
    return d;
  }
  function makePlan(id, templateId, rock, advance, overrides, opts) {
    const tpl=workTemplates.find(t=>t.id===templateId);
    opts=opts||{};
    return { id, templateId, rock, advance, status:opts.status||'启用', remark:opts.remark||'', updatedAt:opts.updatedAt||'2026-06-28', usedByCycles:!!opts.usedByCycles, durations:buildDurations(tpl,overrides) };
  }
  let standardPlans = [
    makePlan('sp-1','tp-iv-std','IV级',3.6,{}, {updatedAt:'2026-06-28',usedByCycles:true,remark:'进口左线掌子面当前使用方案'}),
    makePlan('sp-2','tp-iv-std','IV级',3.0,{
      'm1':{'扒断面':0.5,'开挖测量':1.0,'钻孔':2.5,'装药':1.5,'爆破':1.5},
      'm2':{'通风排烟':0.5,'出渣':5.0},
      'm3':{'初喷':0.5,'支护测量':1.0,'立架':2.0,'锚杆':1.5,'超前':0.5,'锁脚':0.5,'报检':1.0},
      'm4':{'喷浆':3.5}
    }, {updatedAt:'2026-05-12',remark:'短进尺钻爆方案'}),
    makePlan('sp-3','tp-iv-std','V级',2.0,{
      'm1':{'扒断面':1.0,'开挖测量':1.0,'钻孔':4.5,'装药':2.0,'爆破':1.5},
      'm2':{'通风排烟':1.0,'出渣':7.0},
      'm3':{'初喷':1.0,'支护测量':1.0,'立架':2.5,'锚杆':2.0,'超前':1.0,'锁脚':0.5,'报检':1.0},
      'm4':{'喷浆':3.0}
    }, {updatedAt:'2026-04-20',remark:'V级软弱围岩慢速钻爆'}),
    makePlan('sp-4','tp-iii-lp','III级',3.6,{
      'm1':{'开挖测量':0.5,'钻孔':2.5,'装药':1.0,'爆破':1.0},
      'm2':{'通风排烟':0.5,'出渣':8.5}
    }, {updatedAt:'2026-06-10',usedByCycles:true,remark:'连炮精简方案'})
  ];

  const reasonCategories = [
    {code:'GZ', name:'设备故障'},
    {code:'XJ', name:'工序衔接'},
    {code:'JX', name:'工序交叉'},
    {code:'QW', name:'欠挖处理'},
    {code:'AZ', name:'安全质量问题'},
    {code:'BZ', name:'风水电保障'},
    {code:'WB', name:'外部环境'},
    {code:'QT', name:'其他'}
  ];
  const PRESET_REASONS = {
    'GZ': ['凿岩台车','拱架（锚）台车','钻锚注','湿喷机','挖机','出渣车','装载机','其他'],
    'XJ': ['等工人','等材料','等设备'],
    'JX': ['洞室施工占道','仰拱施工占道','二衬施工占道','其他工序交叉'],
    'QW': ['欠挖处理'],
    'AZ': ['安全隐患停工','质量问题返工'],
    'BZ': ['停风','停水','停电'],
    'WB': ['外部基础设施中断','重大节日、专项活动停工','各类检查、现场会筹备停工'],
    'QT': ['其他']
  };
  const USED_REASON_CODES = ['GZ-01','XJ-01','JX-01','QW-01','BZ-03','QT-01'];
  let reasons = [
    {id:'rp1', catCode:'GZ', code:'P-GZ-001', name:'特殊进口钻机故障', source:'项目自定义', status:'启用', sort:1, remark:'', used:false},
    {id:'rp2', catCode:'GZ', code:'P-GZ-002', name:'台车液压故障', source:'项目自定义', status:'启用', sort:2, remark:'', used:true},
    {id:'rp3', catCode:'XJ', code:'P-XJ-001', name:'等测量', source:'项目自定义', status:'启用', sort:1, remark:'', used:false},
    {id:'rp4', catCode:'BZ', code:'P-BZ-001', name:'水泵抽水', source:'项目自定义', status:'停用', sort:1, remark:'', used:false}
  ];

  let groupReasons = [];
  (function buildGroupReasons(){
    let seq=0;
    reasonCategories.forEach(cat=>{
      (PRESET_REASONS[cat.code]||[]).forEach((name,i)=>{
        const code=cat.code+'-'+String(i+1).padStart(2,'0');
        const used = USED_REASON_CODES.indexOf(code)>=0;
        groupReasons.push({id:'gr'+(++seq), catCode:cat.code, code, name, status:'启用', sort:i+1, remark:'', projectCount: used?(2+(seq%5)):0, recordCount: used?(4+seq*3):0});
      });
    });
    groupReasons.push({id:'gr-c1', catCode:'GZ', code:'GZ-09', name:'空压机故障', status:'启用', sort:9, remark:'集团新增标准原因', projectCount:0, recordCount:0});
    groupReasons.push({id:'gr-c2', catCode:'BZ', code:'BZ-04', name:'风带破损', status:'停用', sort:4, remark:'', projectCount:2, recordCount:9});
  })();
  let groupReasonLogs = [
    {time:'2026-08-06 10:12', user:'集团管理员', type:'新增', content:'新增标准原因 GZ-09 空压机故障'},
    {time:'2026-08-01 15:40', user:'集团管理员', type:'停用', content:'停用标准原因 BZ-04 风带破损'},
    {time:'2026-07-28 09:05', user:'集团管理员', type:'编辑', content:'修改 GZ-03 钻锚注 排序'}
  ];

  const MONTH_OPTIONS = ['2026-06','2026-07','2026-08','2026-09','2026-10','2026-11','2026-12'];
  let monthlyPlans = [
    {id:'mp1', month:'2026-08', tunnelId:'t-hongzhai', faceId:'f-hz-in', plan:120, actual:86.4, remark:'', updatedAt:'2026-08-01'},
    {id:'mp2', month:'2026-08', tunnelId:'t-hongzhai', faceId:'f-hz-out', plan:100, actual:92.0, remark:'', updatedAt:'2026-08-02'},
    {id:'mp3', month:'2026-08', tunnelId:'t-xx', faceId:'f-xx-in', plan:150, actual:150.0, remark:'', updatedAt:'2026-08-03'},
    {id:'mp4', month:'2026-07', tunnelId:'t-hongzhai', faceId:'f-hz-in', plan:130, actual:110.5, remark:'', updatedAt:'2026-07-01'},
    {id:'mp5', month:'2026-07', tunnelId:'t-hongzhai', faceId:'f-hz-out', plan:110, actual:110.0, remark:'', updatedAt:'2026-07-01'},
    {id:'mp6', month:'2026-07', tunnelId:'t-xx', faceId:'f-xx-in', plan:120, actual:95.0, remark:'', updatedAt:'2026-07-02'},
    {id:'mp7', month:'2026-09', tunnelId:'t-hongzhai', faceId:'f-hz-in', plan:120, actual:0, remark:'', updatedAt:'2026-08-20'},
    {id:'mp8', month:'2026-03', tunnelId:'t-hongzhai', faceId:'f-hz-in', plan:130, actual:118, remark:'', updatedAt:'2026-03-01'},
    {id:'mp9', month:'2026-03', tunnelId:'t-hongzhai', faceId:'f-hz-out', plan:110, actual:108, remark:'', updatedAt:'2026-03-01'},
    {id:'mp10', month:'2026-04', tunnelId:'t-hongzhai', faceId:'f-hz-in', plan:130, actual:126, remark:'', updatedAt:'2026-04-01'},
    {id:'mp11', month:'2026-04', tunnelId:'t-hongzhai', faceId:'f-hz-out', plan:110, actual:112, remark:'', updatedAt:'2026-04-01'},
    {id:'mp12', month:'2026-05', tunnelId:'t-hongzhai', faceId:'f-hz-in', plan:130, actual:134, remark:'', updatedAt:'2026-05-01'},
    {id:'mp13', month:'2026-05', tunnelId:'t-hongzhai', faceId:'f-hz-out', plan:110, actual:105, remark:'', updatedAt:'2026-05-01'},
    {id:'mp14', month:'2026-06', tunnelId:'t-hongzhai', faceId:'f-hz-in', plan:130, actual:122, remark:'', updatedAt:'2026-06-01'},
    {id:'mp15', month:'2026-06', tunnelId:'t-hongzhai', faceId:'f-hz-out', plan:110, actual:118, remark:'', updatedAt:'2026-06-01'}
  ];

  const RES_PERSONNEL_CATS = ['开挖班组','支护班组','喷浆班组','出渣班组','测量人员','辅助人员','其他'];
  const RES_EQUIP_TYPES = ['开挖设备','出渣设备','支护设备','喷浆设备','运输设备','测量设备','辅助设备','其他'];
  let resourceConfigs = [
    { id:'rc-hzin-08', month:'2026-08', tunnelId:'t-hongzhai', faceId:'f-hz-in',
      personnel:[
        {id:'p1', cat:'开挖班组', count:12, date:'2026-08-01', remark:''},
        {id:'p2', cat:'支护班组', count:8, date:'2026-08-01', remark:''},
        {id:'p3', cat:'喷浆班组', count:6, date:'2026-08-03', remark:''},
        {id:'p4', cat:'辅助人员', count:4, date:'2026-08-01', remark:''}
      ],
      equipment:[
        {id:'e1', name:'凿岩台车', type:'开挖设备', count:1, date:'2026-08-01', remark:''},
        {id:'e2', name:'挖机', type:'出渣设备', count:2, date:'2026-08-01', remark:''},
        {id:'e3', name:'装载机', type:'出渣设备', count:1, date:'2026-08-01', remark:''},
        {id:'e4', name:'出渣车', type:'运输设备', count:6, date:'2026-08-01', remark:''},
        {id:'e5', name:'湿喷机', type:'支护设备', count:1, date:'2026-08-02', remark:''}
      ] },
    { id:'rc-hzout-08', month:'2026-08', tunnelId:'t-hongzhai', faceId:'f-hz-out',
      personnel:[
        {id:'p1', cat:'开挖班组', count:10, date:'2026-08-01', remark:''},
        {id:'p2', cat:'支护班组', count:6, date:'2026-08-01', remark:''},
        {id:'p3', cat:'喷浆班组', count:4, date:'2026-08-01', remark:''}
      ],
      equipment:[
        {id:'e1', name:'凿岩台车', type:'开挖设备', count:1, date:'2026-08-01', remark:''},
        {id:'e2', name:'挖机', type:'出渣设备', count:1, date:'2026-08-01', remark:''},
        {id:'e3', name:'出渣车', type:'运输设备', count:4, date:'2026-08-01', remark:''},
        {id:'e4', name:'湿喷机', type:'支护设备', count:1, date:'2026-08-01', remark:''}
      ] },
    { id:'rc-hzin-07', month:'2026-07', tunnelId:'t-hongzhai', faceId:'f-hz-in',
      personnel:[
        {id:'p1', cat:'开挖班组', count:11, date:'2026-07-01', remark:''},
        {id:'p2', cat:'支护班组', count:7, date:'2026-07-01', remark:''},
        {id:'p3', cat:'喷浆班组', count:5, date:'2026-07-02', remark:''},
        {id:'p4', cat:'辅助人员', count:4, date:'2026-07-01', remark:''}
      ],
      equipment:[
        {id:'e1', name:'凿岩台车', type:'开挖设备', count:1, date:'2026-06-15', remark:'首次进场'},
        {id:'e2', name:'挖机', type:'出渣设备', count:2, date:'2026-07-01', remark:''},
        {id:'e3', name:'装载机', type:'出渣设备', count:1, date:'2026-07-01', remark:''},
        {id:'e4', name:'出渣车', type:'运输设备', count:5, date:'2026-07-01', remark:''}
      ] }
  ];

  const causes = [
    ['01','设备故障',114,0.89,'三臂凿岩台车、装载机、挖机、出渣车、二衬台车、液压栈桥等故障'],
    ['02','工序衔接',452,3.54,'工人、材料、设备等未及时到达工作面'],
    ['03','其他工序交叉',4863,38.12,'除仰拱、中心水沟原因的其他工序交叉，如堵路、作业面占用等'],
    ['04','仰拱工序冲突',415,3.25,'仰拱施工导致堵路、作业面占用、工序等待等'],
    ['05','中心水沟工序冲突',1576,12.35,'中心水沟施工导致堵路、作业面占用、工序等待等'],
    ['07','欠挖处理',1264,9.91,'欠挖处理导致的等待时间'],
    ['08','风水电保障',1740,13.64,'风带、施工用电、水泵抽水等导致的等待时间'],
    ['09','迎检停工',97,0.76,'迎检导致的停工'],
    ['10','安全步距问题',172,1.35,'仰拱或二衬安全步距超标导致掌子面停工'],
    ['11','火工品问题',33,0.26,'等待火工品、火工品质量问题等'],
    ['12','混凝土供应',286,2.24,'混凝土供应不及时或质量问题导致误工'],
    ['13','其他',1746,13.69,'其他原因']
  ];

  const resources = [
    ['主要设备','凿岩台车','ZYS93G',1,'2025-08-26',''],['主要设备','钻锚注一体机','MT91G',1,'2026-05-02',''],['主要设备','拱架安装台车','SCD93G',1,'2026-06-28',''],['主要设备','湿喷机械手','HPS4517AG',1,'2026-06-28',''],['主要设备','挖掘机','柳工923FN',2,'2026-06-25',''],['主要设备','装载机','柳工50CN窄体',2,'2026-06-08',''],['主要设备','出渣车','HOWO',5,'2025-08-04',''],['劳务人员','开挖、立架班','/',21,'2026-03-10','4名焊工，其他6人为炮工'],['劳务人员','机械班','/',10,'2026-03-26',''],['劳务人员','喷浆工','/',3,'2026-01-08',''],['劳务人员','杂工班','/',8,'2025-07-21','']
  ];

  const cycles = [
    {id:'KSTB-JK-20260806-001',loopNo:'第39循环',tunnel:'科什特伯隧道',date:'2026-08-06',face:'进口左线掌子面',template:'Ⅳ-3.6',rock:'IV级',advance:3.6,status:'running',progress:5,start:'08-06 06:20',elapsed:'12.4h',interrupt:'1.2h'},
    {id:'KSTB-JK-20260805-001',loopNo:'第38循环',tunnel:'科什特伯隧道',date:'2026-08-05',face:'进口左线掌子面',template:'Ⅳ-3.6',rock:'IV级',advance:3.6,status:'done',progress:9,start:'08-05 04:43',elapsed:'25.8h',interrupt:'5.1h'},
    {id:'KSTB-JK-20260804-001',loopNo:'第37循环',tunnel:'科什特伯隧道',date:'2026-08-04',face:'进口左线掌子面',template:'Ⅳ-4.0',rock:'IV级',advance:3,status:'warning',progress:9,start:'08-04 01:25',elapsed:'31.6h',interrupt:'8.7h'},
    {id:'KSTB-JK-20260803-001',loopNo:'第36循环',tunnel:'科什特伯隧道',date:'2026-08-03',face:'进口左线掌子面',template:'Ⅳ-3.6',rock:'IV级',advance:3.6,status:'done',progress:9,start:'08-03 02:12',elapsed:'24.2h',interrupt:'3.4h'}
  ];

  /* ===== 项目管理端 · 循环记录（独立数据集，与小程序端 cycles 解耦） ===== */
  function seedProjectCycles(){
    const out=[];
    const std=(()=>{const p=standardPlans.find(x=>x.id==='sp-1');return p?planSummary(p).circle:27;})();
    function addH(base,h){const [d,t]=base.split(' ');let [hh,mm]=t.split(':').map(Number);let total=hh*60+mm+Math.round(h*60);hh=Math.floor(total/60)%24;mm=total%60;return d+' '+String(hh).padStart(2,'0')+':'+String(mm).padStart(2,'0');}
    function pushCycle(o){out.push(o);}
    for(let i=1;i<=40;i++){
      const ym=i<=29?'2026-07':'2026-08';
      const day=i===37?'24':i===39?'25':i===40?'25':(i<=29?String(32-i).padStart(2,'0'):String(i-29).padStart(2,'0'));
      const date=ym+'-'+day;
      const loopNo='第'+i+'循环';
      const id=CYCLE_PROJECT+'-HZ-JK-'+(ym.replace('-',''))+'-'+loopNo;
      const base={id,loopNo,tunnelId:'t-hongzhai',faceId:'f-hz-in',rock:'IV级',advance:3.6,templateId:'tp-iv-std',standardPlanId:'sp-1',standardDuration:std,createdAt:date};
      let status,actualAdvance=null,actualDuration=null,startTime=null,endTime=null;
      if(i<=36||i===38){status='已完成';}
      else if(i===37){status='待确认';}
      else if(i===39){status='写实中';}
      else{status='草稿';}
      if(status==='已完成'||status==='待确认'){
        const actDur=+(std+(i%4-1.5)*1.1).toFixed(1);
        const st=date+' 06:20';const et=addH(st,actDur);
        actualAdvance=+(3.4+((i*0.37)%0.4)).toFixed(1);actualDuration=actDur;startTime=st;endTime=et;
      }
      if(status==='写实中'){startTime=date+' 08:10';}
      pushCycle(Object.assign(base,{status,actualAdvance,actualDuration,startTime,endTime}));
    }
    for(let i=1;i<=5;i++){
      const ym='2026-08';const day=String(i).padStart(2,'0');const date=ym+'-'+day;
      const loopNo='第'+i+'循环';const id=CYCLE_PROJECT+'-HZ-CK-'+(ym.replace('-',''))+'-'+loopNo;
      const actDur=+(std+(i%3-1)*1.0).toFixed(1);const st=date+' 07:10';const et=addH(st,actDur);
      pushCycle({id,loopNo,tunnelId:'t-hongzhai',faceId:'f-hz-out',rock:'IV级',advance:3.6,templateId:'tp-iv-std',standardPlanId:'sp-1',standardDuration:std,createdAt:date,status:'已完成',actualAdvance:+(3.3+((i*0.2)%0.5)).toFixed(1),actualDuration:actDur,startTime:st,endTime:et});
    }
    return out;
  }
  let projectCycles = seedProjectCycles();

  let corrRecords = [
    {id:'XZ202608220001', time:'2026-08-22 15:10', cycleId:'KSTB-HZ-JK-202608-第36循环', type:'循环信息', object:'第36循环 / 实际进尺', summary:'实际进尺 3.4m → 3.5m', reason:'现场测量记录复核，实际进尺应为3.5m，原数据误填为3.4m。', operator:'张工', changes:[{f:'实际进尺',old:'3.4m',nw:'3.5m'}], impacts:['循环实际进尺','掌子面开累进尺','2026年8月实际进尺','月计划完成率','平均循环进尺']},
    {id:'XZ202608210002', time:'2026-08-21 09:35', cycleId:'KSTB-HZ-JK-202608-第32循环', type:'工序时间', object:'第32循环 / 开挖 / 钻孔', summary:'结束时间 08-05 12:30 → 12:00', reason:'小程序时间误操作，钻孔结束时间与现场纸质记录不一致。', operator:'李四', changes:[{f:'钻孔结束时间',old:'08-05 12:30',nw:'08-05 12:00'}], impacts:['工序实际占用时长','主工序时长','循环时长统计','工序平均时长','超时率','低效率分析']},
    {id:'XZ202608190003', time:'2026-08-19 17:42', cycleId:'KSTB-HZ-JK-202608-第34循环', type:'中断记录', object:'第34循环 / 开挖 / 钻孔 / 中断1', summary:'中断时长 1.2h → 0.8h', reason:'中断结束时间漏填，实际恢复施工时间早于记录时间。', operator:'张工', changes:[{f:'中断结束时间',old:'11:50',nw:'11:26'}], impacts:['工序中断时长','有效施工时长','中断原因统计','低效率分析']}
  ];

  // 操作日志：记录项目管理端关键业务数据变更（新增/修改/删除/启停/同步/开始/确认/修正/导入）
  let logRecords = [
    {id:'LOG20260825112015', time:'2026-08-25 11:20:15', module:'数据修正', type:'修正', object:'第38循环 / 实际进尺', operator:'张工', result:'成功', ip:'10.12.3.21', summary:'实际进尺 3.4m → 3.5m', reason:'现场测量记录复核，实际进尺应为3.5m，原数据误填为3.4m。', changes:[{field:'实际进尺',old:'3.4m',nw:'3.5m'}]},
    {id:'LOG20260825103218', time:'2026-08-25 10:32:18', module:'数据修正', type:'修正', object:'第38循环 / 中断时长', operator:'张工', result:'成功', ip:'10.12.3.21', summary:'中断时长 1.2h → 0.8h', reason:'中断结束时间漏填，实际恢复施工时间早于记录时间。', changes:[{field:'中断时长',old:'1.2h',nw:'0.8h'}]},
    {id:'LOG20260825091632', time:'2026-08-25 09:16:32', module:'标准用时', type:'修改', object:'IV级 / 3.6m', operator:'张三', result:'成功', ip:'10.12.3.22', summary:'钻孔 3.5h → 3.0h；装药 1.5h → 1.8h', info:{工序模板:'XX项目标准钻爆模板'}, changes:[{field:'钻孔标准时长',old:'3.5h',nw:'3.0h'},{field:'装药标准时长',old:'1.5h',nw:'1.8h'},{field:'标准循环时长',old:'27.0h',nw:'26.8h'}]},
    {id:'LOG20260824172045', time:'2026-08-24 17:20:45', module:'工序模板', type:'修改', object:'XX项目标准钻爆模板', operator:'王五', result:'成功', ip:'10.12.3.23', summary:'模板结构变更：新增断面复测、删除扒断面', additions:['新增子工序：断面复测'], deletions:['删除子工序：扒断面'], reorders:['顺序调整：钻孔 03 → 02'], impacts:['4套标准用时标记为“待完善”']},
    {id:'LOG20260824160210', time:'2026-08-24 16:02:10', module:'标准用时', type:'同步', object:'IV级 / 3.6m 标准用时', operator:'王五', result:'成功', ip:'10.12.3.23', summary:'同步工序结构变更', additions:['新增：断面复测'], deletions:['删除：扒断面'], info:{同步结果:'新增工序“断面复测”待配置标准时长'}},
    {id:'LOG20260824153022', time:'2026-08-24 15:30:22', module:'月度计划', type:'新增', object:'2026-08 / 红寨隧道进口', operator:'李四', result:'成功', ip:'10.12.3.24', summary:'新增月度计划，月计划进尺 130m', info:{月计划进尺:'130m',计划开始:'2026-08-01',计划结束:'2026-08-31',关联掌子面:'红寨隧道进口'}},
    {id:'LOG20260824140833', time:'2026-08-24 14:08:33', module:'月度计划', type:'修改', object:'2026-08 / 红寨隧道进口', operator:'李四', result:'成功', ip:'10.12.3.24', summary:'月计划进尺 120m → 130m', changes:[{field:'月计划进尺',old:'120m',nw:'130m'}]},
    {id:'LOG20260824111209', time:'2026-08-24 11:12:09', module:'中断原因', type:'新增', object:'P-GZ-001 特殊钻机故障', operator:'孙磊', result:'成功', ip:'10.12.3.25', summary:'新增项目自定义中断原因', info:{所属分类:'设备故障',原因名称:'特殊钻机故障',状态:'启用',适用范围:'项目自定义'}},
    {id:'LOG20260823164551', time:'2026-08-23 16:45:51', module:'中断原因', type:'修改', object:'特殊钻机故障', operator:'孙磊', result:'成功', ip:'10.12.3.25', summary:'原因名称变更', changes:[{field:'原因名称',old:'特殊钻机故障',nw:'进口钻机液压故障'}]},
    {id:'LOG20260823102037', time:'2026-08-23 10:20:37', module:'中断原因', type:'停用', object:'P-GZ-001 特殊钻机故障', operator:'孙磊', result:'成功', ip:'10.12.3.25', summary:'停用中断原因', info:{状态:'启用 → 停用',原因名称:'特殊钻机故障'}},
    {id:'LOG20260822183014', time:'2026-08-22 18:30:14', module:'中断原因', type:'删除', object:'P-GZ-003 特殊设备故障', operator:'孙磊', result:'成功', ip:'10.12.3.25', summary:'删除尚未使用的项目自定义原因', info:{所属分类:'设备故障',原因名称:'特殊设备故障',状态:'启用',备注:'未产生业务数据，可安全删除'}},
    {id:'LOG20260822094802', time:'2026-08-22 09:48:02', module:'资源配置', type:'修改', object:'出渣车（装载机 ZL50CN）', operator:'李工', result:'成功', ip:'10.12.3.26', summary:'配置数量 4台 → 5台', info:{类型:'运输设备',分包商:'中建一局'}, changes:[{field:'配置数量',old:'4台',nw:'5台'}]},
    {id:'LOG20260821153327', time:'2026-08-21 15:33:27', module:'资源配置', type:'新增', object:'设备台账 / 挖掘机 PC360', operator:'李工', result:'成功', ip:'10.12.3.26', summary:'新增设备配置', info:{类型:'开挖设备',型号:'PC360',数量:'1台',分包商:'中铁建设',状态:'在用'}},
    {id:'LOG20260821110546', time:'2026-08-21 11:05:46', module:'资源配置', type:'修改', object:'人员台账 / 赵六', operator:'李工', result:'成功', ip:'10.12.3.26', summary:'人员退场状态变更', info:{工种:'钢筋工',分包商:'中建三局',退场日期:'2024-08-15'}, changes:[{field:'状态',old:'在职',nw:'退场'}]},
    {id:'LOG20260820141238', time:'2026-08-20 14:12:38', module:'循环记录', type:'开始', object:'第39循环', operator:'孙磊', result:'成功', ip:'10.12.3.25', summary:'开始施工循环', info:{掌子面:'红寨隧道进口',围岩等级:'IV级',标准进尺:'3.6m',工序模板:'XX项目标准钻爆模板',标准循环时长:'27.0h'}},
    {id:'LOG20260820092011', time:'2026-08-20 09:20:11', module:'循环记录', type:'确认', object:'第37循环', operator:'孙磊', result:'成功', ip:'10.12.3.25', summary:'确认循环完成', info:{掌子面:'红寨隧道进口',围岩等级:'IV级',实际进尺:'3.5m',实际循环时长:'27.8h'}},
    {id:'LOG20260819175503', time:'2026-08-19 17:55:03', module:'循环记录', type:'新增', object:'第40循环', operator:'孙磊', result:'成功', ip:'10.12.3.25', summary:'新建施工循环（草稿）', info:{掌子面:'红寨隧道进口',围岩等级:'IV级',标准进尺:'3.6m',状态:'草稿'}},
    {id:'LOG20260819104229', time:'2026-08-19 10:42:29', module:'循环记录', type:'删除', object:'第36循环（草稿）', operator:'孙磊', result:'成功', ip:'10.12.3.25', summary:'删除未开始施工的草稿循环', info:{掌子面:'红寨隧道进口',围岩等级:'IV级',状态:'草稿',备注:'尚未产生业务数据'}},
    {id:'LOG20260818160855', time:'2026-08-18 16:08:55', module:'工序模板', type:'新增', object:'XX项目标准开挖模板', operator:'王五', result:'成功', ip:'10.12.3.23', summary:'新增工序模板', info:{关联围岩:'III级 / IV级',主工序数:'5',状态:'启用'}},
    {id:'LOG20260818113040', time:'2026-08-18 11:30:40', module:'隧道与掌子面', type:'新增', object:'红寨隧道出口 掌子面', operator:'孙磊', result:'成功', ip:'10.12.3.25', summary:'新增掌子面', info:{所属隧道:'红寨隧道',施工方法:'人工钻爆',开挖队伍:'XX施工队',状态:'施工中'}},
    {id:'LOG20260817151822', time:'2026-08-17 15:18:22', module:'标准用时', type:'修改', object:'III级 / 3.0m', operator:'张三', result:'成功', ip:'10.12.3.22', summary:'钻孔 3.0h → 2.8h', info:{工序模板:'XX项目标准钻爆模板'}, changes:[{field:'钻孔标准时长',old:'3.0h',nw:'2.8h'},{field:'标准循环时长',old:'24.0h',nw:'23.6h'}]},
    {id:'LOG20260816142509', time:'2026-08-16 14:25:09', module:'数据修正', type:'修正', object:'第35循环 / 循环结束时间', operator:'张工', result:'成功', ip:'10.12.3.21', summary:'循环结束时间调整', reason:'小程序结束时间误操作，纸质记录与系统不一致，已复核确认。', changes:[{field:'循环结束时间',old:'08-12 18:40',nw:'08-12 18:10'}]},
    {id:'LOG20260815134051', time:'2026-08-15 13:40:51', module:'工序模板', type:'删除', object:'XX项目废弃模板', operator:'王五', result:'失败', ip:'10.12.3.23', summary:'删除模板失败', failReason:'当前模板已被标准用时及施工循环引用，无法删除'},
    {id:'LOG20260814101533', time:'2026-08-14 10:15:33', module:'资源配置', type:'导入', object:'设备台账（批量导入）', operator:'李工', result:'成功', ip:'10.12.3.26', summary:'批量导入设备台账', info:{导入数量:'12 台（套）',来源:'设备台账模板.xlsx'}}
  ];

  const state = {
    platform: 'mobile',
    mobilePage: 'home',
    mobileTab: 'home',
    adminPage: 'overview',
    groupPage: 'overview',
    cycleFilter: '全部',
    selectedCycle: cycles[0],
    selectedProcess: 4,
    interruptionEnabled: true,
    crossEnabled: true,
    interruptions: [{cause:'03.其他工序交叉',minutes:35,detail:'二衬钢筋转运占用运输通道'}],
    crosses: [{process:'仰拱施工',start:'2026-08-06T09:10',end:'2026-08-06T10:30',impact:45}],
    /* 小程序端 · 循环详情（施工循环全过程管理） */
    mpSheet: null,                    // 'interrupt' | 'temp' | null 底部弹窗
    mpIntCat: '设备故障',             // 中断原因一级分类
    mpIntReason: '',                  // 中断原因二级原因
    mpIntStart: null,                 // 新增中断开始时间戳
    mpIntEnd: null,                   // 新增中断结束时间戳
    mpTempName: '',                   // 新增临时工序名称
    mpTempStd: '30',                  // 新增临时工序标准时长(分钟)
    mpInterrupts: [],                 // 详情页运行时新增的中断记录
    mpTemps: [],                      // 详情页运行时新增的临时工序
    mpSkipped: {},                    // 已跳过工序 {taskIndex:true}
    mpRunningTask: null,              // 正在进行的工序 {index, startTs}
    mpConfirmOpen: false,             // 确认完成循环弹窗
    selectedTemplateId: 'tp-iv-std',
    templateSearch: '',
    templateSearchFocus: false,
    templateStatus: '全部',
    templateModalOpen: false,
    templateModalMode: 'add',
    templateEditId: null,
    templateForm: {},
    mainProcessModalOpen: false,
    mpEditId: null,
    mpForm: {mainKey:'', subs:[], customSubs:[]},
    referGroupModalOpen: false,
    referGroupSearch: '',
    referGroupSearchFocus: false,
    referGroupStatus: '全部',
    referSelectedId: null,
    groupPreviewOpen: false,
    referConfirmOpen: false,
    referProjectName: '',
    groupTemplateId: 'gt-0001',
    groupTemplateSearch: '',
    groupTemplateSearchFocus: false,
    groupTemplateStatus: '全部',
    gtRole: 'admin',
    groupTemplateModalOpen: false,
    groupTemplateModalMode: 'add',
    groupTemplateEditId: null,
    groupTemplateForm: {},
    groupMainModalOpen: false,
    groupMpEditId: null,
    groupMpForm: {mainKey:'', subs:[], customSubs:[]},
    groupReferModalOpen: false,
    groupReferName: '',
    selectedPlanId: 'sp-1',
    stdSearch: '',
    stdSearchFocus: false,
    stdTplFilter: '全部',
    stdRockFilter: '全部',
    stdStatusFilter: '全部',
    standardModalOpen: false,
    standardModalMode: 'add',
    standardEditId: null,
    standardForm: {templateId:'', rock:'IV级', advance:'', status:'启用', remark:'', durations:{}},
    stdEditMode: false,
    stdEditDurations: {},
    syncStdModalOpen: false,
    cycleBlockModalOpen: false,
    cycleBlockMsg: '',
    cycleFilters: { tunnel:'全部', face:'全部', rock:'全部', status:'全部', startDate:'2026-08-01', endDate:'2026-08-31', keyword:'' },
    cyclePage: 1,
    cyclePageSize: 10,
    cycleModalOpen: false,
    cycleModalMode: 'add',
    cycleEditId: null,
    cycleForm: {},
    cycleSummaryId: null,
    cycleDetailId: null,
    cycleConfirmOpen: false,
    cycleConfirmId: null,
    cycleConfirmInput: '',
    anaTab: 'interrupt',
    anaRankMode: 'duration',
    anaFilters: { startDate:'2026-08-01', endDate:'2026-08-31', tunnel:'全部', face:'全部', rock:'全部', main:'全部', sub:'全部' },
    anaDrillOpen: false,
    anaDrill: null,
    corrTab: 'list',
    corrFilters: { keyword:'', tunnel:'全部', face:'全部', rock:'全部', startDate:'2026-08-01', endDate:'2026-08-31' },
    corrPage: 1,
    corrDetailId: null,
    corrType: 'info',
    corrSubKey: null,
    corrIntKey: null,
    corrForm: {},
    corrReason: '',
    corrConfirmOpen: false,
    corrLogFilters: { keyword:'', type:'全部', operator:'全部', startDate:'', endDate:'' },
    corrLogId: null,
    ovPeriod: '本月',
    ovTrendFace: '全部',
    ovIntRank: 'duration',
    ovLowRank: 'h',
    confirmOpen: false,
    confirmTitle: '',
    confirmMsg: '',
    selectedReasonCat: 'GZ',
    reasonSearch: '',
    reasonSearchFocus: false,
    reasonSourceFilter: '全部',
    reasonStatusFilter: '全部',
    reasonModalOpen: false,
    reasonModalMode: 'add',
    reasonEditId: null,
    reasonViewOnly: false,
    reasonForm: {},
    groupReasonCat: 'GZ',
    groupReasonSearch: '',
    groupReasonSearchFocus: false,
    groupReasonStatusFilter: '全部',
    groupReasonModalOpen: false,
    groupReasonModalMode: 'add',
    groupReasonEditId: null,
    groupReasonForm: {},
    groupReasonStopOpen: false,
    groupReasonStopId: null,
    monthlyMonth: '2026-08',
    monthlyTunnel: '全部',
    monthlyFace: '全部',
    monthlyModalOpen: false,
    monthlyModalMode: 'add',
    monthlyEditId: null,
    monthlyForm: {},
    resMonth: '2026-08',
    resTunnel: 't-hongzhai',
    resFace: 'f-hz-in',
    resTab: 'personnel',
    resModalOpen: false,
    resModalMode: 'add',
    resModalKind: 'personnel',
    resEditId: null,
    resForm: {},
    resCopyConfirm: false,
    resCopySrc: null,
    personnelFilter: { subcontractor:'', keyword:'', idcard:'', team:'', status:'' },
    personnelPage: 1,
    personnelPageSize: 10,
    personnelModalOpen: false,
    personnelModalMode: 'add',
    personnelEditId: null,
    personnelForm: {},
    personnelImportOpen: false,
    personnelSearchFocus: false,
    equipmentFilter: { keyword:'', type:'', status:'' },
    equipmentPage: 1,
    equipmentPageSize: 10,
    equipmentModalOpen: false,
    equipmentModalMode: 'add',
    equipmentEditId: null,
    equipmentForm: {},
    equipmentImportOpen: false,
    detailPanel: false,
    openGroups: { resources: true, system: true },
    selectedOrgId: 'hq',
    orgCollapsed: {},
    orgModalOpen: false,
    orgModalMode: 'add',
    orgEditId: null,
    orgParentId: 'hq',
    orgForm: {},
    linkModalOpen: false,
    linkProjectId: null,
    currentProjectId: 'pj-xx',
    projectPickerOpen: false,
    selectedTunnelId: 't-hongzhai',
    tunnelSearch: '',
    tunnelModalOpen: false,
    tunnelModalMode: 'add',
    tunnelEditId: null,
    tunnelForm: {},
    faceModalOpen: false,
    faceModalMode: 'add',
    faceEditId: null,
    faceDetailId: null,
    faceForm: {},
    searchFocus: false,
    logFilters: { module:'全部', type:'全部', operator:'全部', startDate:'2026-08-01', endDate:'2026-08-31', keyword:'' },
    logPage: 1,
    logDetailId: null
  };

  let organizations = [
    {id:'hq', name:'湖北启辰', parentId:null, type:'company', isProjectDept:false, status:'enabled', inStatistics:true, sort:1, remark:'集团总部'},
    {id:'c1', name:'一公司', parentId:'hq', type:'company', isProjectDept:false, status:'enabled', inStatistics:true, sort:1, remark:''},
    {id:'c2', name:'二公司', parentId:'hq', type:'company', isProjectDept:false, status:'enabled', inStatistics:true, sort:2, remark:''},
    {id:'c1-fin', name:'财务部', parentId:'c1', type:'dept', isProjectDept:false, status:'enabled', inStatistics:true, sort:1, remark:''},
    {id:'c1-eng', name:'工程管理部', parentId:'c1', type:'dept', isProjectDept:false, status:'enabled', inStatistics:true, sort:2, remark:''},
    {id:'c1-p1', name:'XX铁路项目部', parentId:'c1', type:'dept', isProjectDept:true, status:'enabled', inStatistics:true, sort:3, remark:''},
    {id:'c1-p2', name:'YY铁路项目部', parentId:'c1', type:'dept', isProjectDept:true, status:'enabled', inStatistics:true, sort:4, remark:''},
    {id:'p1-proj', name:'工程部', parentId:'c1-p1', type:'dept', isProjectDept:false, status:'enabled', inStatistics:true, sort:1, remark:''},
    {id:'p1-safe', name:'安质部', parentId:'c1-p1', type:'dept', isProjectDept:false, status:'enabled', inStatistics:true, sort:2, remark:''},
    {id:'p1-mat', name:'物资设备部', parentId:'c1-p1', type:'dept', isProjectDept:false, status:'enabled', inStatistics:true, sort:3, remark:''},
    {id:'p1-team', name:'测量班组', parentId:'c1-p1', type:'team', isProjectDept:false, status:'enabled', inStatistics:true, sort:4, remark:''}
  ];

  let projects = [
    {id:'pj-xx', name:'XX铁路项目', orgId:'c1-p1', orgPath:'湖北启辰 / 一公司 / XX铁路项目部'},
    {id:'pj-yy', name:'YY铁路项目', orgId:'c1-p2', orgPath:'湖北启辰 / 一公司 / YY铁路项目部'},
    {id:'pj-zz', name:'ZZ公路项目', orgId:'', orgPath:''}
  ];

  let tunnels = [
    {id:'t-hongzhai', projectId:'pj-xx', name:'红寨隧道', shortName:'HZ', status:'施工中', length:4900, startMileage:'DK180+000', endMileage:'DK184+900', remark:'全线控制性工程，双线分离式隧道'},
    {id:'t-xx', projectId:'pj-xx', name:'XX隧道', shortName:'XX', status:'未开工', length:3200, startMileage:'DK185+000', endMileage:'DK188+200', remark:''},
    {id:'t-shan', projectId:'pj-xx', name:'山口隧道', shortName:'SK', status:'已完成', length:1850, startMileage:'DK188+200', endMileage:'DK190+050', remark:'已贯通'}
  ];

  let faces = [
    {id:'f-hz-in', tunnelId:'t-hongzhai', projectId:'pj-xx', name:'红寨隧道进口', shortName:'HZ-JK', defaultTemplateId:'tp-iv-std', team:'XX隧道队', company:'XX建设集团有限公司', contractLength:2800, advance:1260, method:'大机施工', features:['高原','大断面'], status:'施工中', startLoop:'第38循环', loopStatus:'进行中', currentRock:'IV级', currentProcess:'通风出渣', planStart:'2026-03-01', planEnd:'2026-12-31', hasBusinessData:true},
    {id:'f-hz-out', tunnelId:'t-hongzhai', projectId:'pj-xx', name:'红寨隧道出口', shortName:'HZ-CK', defaultTemplateId:'tp-iv-std', team:'XX施工队', company:'XX建设集团有限公司', contractLength:2100, advance:820, method:'人工钻爆', features:['高富水'], status:'施工中', startLoop:'第25循环', loopStatus:'进行中', currentRock:'IV级', currentProcess:'立架准备', planStart:'2026-03-01', planEnd:'2026-12-31', hasBusinessData:true},
    {id:'f-xx-in', tunnelId:'t-xx', projectId:'pj-xx', name:'XX隧道进口', shortName:'XX-JK', defaultTemplateId:'tp-iv-std', team:'XX隧道一队', company:'XX建设集团有限公司', contractLength:1600, advance:0, method:'机械开挖', features:['长掘进'], status:'未开工', startLoop:'—', loopStatus:'未开始', currentRock:'V级', currentProcess:'—', planStart:'2026-09-01', planEnd:'2027-06-30', hasBusinessData:false}
  ];

  const tunnelStatusOptions = ['未开工','施工中','已完成'];
  const faceMethodOptions = ['大机施工','人工钻爆','机械开挖'];
  const tunnelFeatureOptions = ['海外','高原','大断面','长掘进','瓦斯','高富水','浅埋','软岩大变形'];

  const SUBCONTRACTORS = ['全部分包商','中铁二十四局','中建一局','中铁建设','中建三局','中铁十四局'];
  const TEAMS = ['全部班组','钢筋班组','混凝土班组','管理人员','模板班组','架子班组','木工班组','水电班组'];
  const WORK_TYPES = ['钢筋工','混凝土工','安全员','木工','架子工','质检员','电工'];
  const PERSONNEL_STATUS = ['全部','在职','退场'];
  const EQUIPMENT_TYPES = ['全部类型','开挖设备','运输设备','支护设备','喷射设备','测量设备','通风设备','其他'];
  const EQUIPMENT_STATUS = ['全部','在用','停用','维修'];

  let personnel = [
    {id:'p001', code:'P001', name:'张建国', gender:'男', age:42, idcard:'370101********0012', subcontractor:'中铁二十四局', team:'钢筋班组', workType:'钢筋工', phone:'138****0001', entryDate:'2024-03-05', exitDate:'', status:'在职', photo:''},
    {id:'p002', code:'P002', name:'李明', gender:'男', age:35, idcard:'370102********0034', subcontractor:'中建一局', team:'混凝土班组', workType:'混凝土工', phone:'139****0002', entryDate:'2024-03-05', exitDate:'', status:'在职', photo:''},
    {id:'p003', code:'P003', name:'王芳', gender:'女', age:28, idcard:'370103********0056', subcontractor:'中铁建设', team:'管理人员', workType:'安全员', phone:'137****0003', entryDate:'2024-02-28', exitDate:'', status:'在职', photo:''},
    {id:'p004', code:'P004', name:'赵六', gender:'男', age:38, idcard:'370104********0078', subcontractor:'中建三局', team:'钢筋班组', workType:'钢筋工', phone:'136****0004', entryDate:'2024-04-01', exitDate:'2024-08-15', status:'退场', photo:''},
    {id:'p005', code:'P005', name:'陈志强', gender:'男', age:45, idcard:'370105********0090', subcontractor:'中铁二十四局', team:'模板班组', workType:'木工', phone:'135****0005', entryDate:'2024-03-01', exitDate:'', status:'在职', photo:''},
    {id:'p006', code:'P006', name:'刘海波', gender:'男', age:33, idcard:'370106********0012', subcontractor:'中建一局', team:'架子班组', workType:'架子工', phone:'134****0006', entryDate:'2024-03-10', exitDate:'', status:'在职', photo:''},
    {id:'p007', code:'P007', name:'孙丽', gender:'女', age:26, idcard:'370107********0034', subcontractor:'中铁建设', team:'管理人员', workType:'质检员', phone:'133****0007', entryDate:'2024-02-29', exitDate:'', status:'在职', photo:''},
    {id:'p008', code:'P008', name:'周八', gender:'男', age:41, idcard:'370108********0056', subcontractor:'中建三局', team:'木工班组', workType:'木工', phone:'132****0008', entryDate:'2024-04-05', exitDate:'2024-05-20', status:'退场', photo:''},
    {id:'p009', code:'P009', name:'吴建平', gender:'男', age:39, idcard:'370109********0078', subcontractor:'中铁二十四局', team:'水电班组', workType:'电工', phone:'131****0009', entryDate:'2024-03-15', exitDate:'', status:'在职', photo:''},
    {id:'p010', code:'P010', name:'郑伟', gender:'男', age:36, idcard:'370110********0090', subcontractor:'中建一局', team:'混凝土班组', workType:'混凝土工', phone:'130****0010', entryDate:'2024-03-20', exitDate:'2025-07-01', status:'退场', photo:''},
    {id:'p011', code:'P011', name:'王强', gender:'男', age:32, idcard:'370111********0011', subcontractor:'中铁建设', team:'钢筋班组', workType:'钢筋工', phone:'138****0011', entryDate:'2024-05-10', exitDate:'', status:'在职', photo:''},
    {id:'p012', code:'P012', name:'李红', gender:'女', age:29, idcard:'370112********0022', subcontractor:'中建三局', team:'管理人员', workType:'安全员', phone:'139****0012', entryDate:'2024-06-01', exitDate:'', status:'在职', photo:''}
  ];

  let equipment = [
    {id:'e001', code:'E001', name:'液压凿岩台车', type:'开挖设备', model:'YT-1200', count:2, subcontractor:'中铁二十四局', status:'在用', purchaseDate:'2023-08-10', remark:'大机配套'},
    {id:'e002', code:'E002', name:'装载机', type:'运输设备', model:'ZL50CN', count:3, subcontractor:'中建一局', status:'在用', purchaseDate:'2023-09-15', remark:'出渣转运'},
    {id:'e003', code:'E003', name:'湿喷机械手', type:'喷射设备', model:'SPJ-30', count:1, subcontractor:'中铁建设', status:'在用', purchaseDate:'2023-10-20', remark:'喷射混凝土'},
    {id:'e004', code:'E004', name:'空压机', type:'通风设备', model:'SA-220A', count:2, subcontractor:'中建三局', status:'维修', purchaseDate:'2023-07-05', remark:'故障待修'},
    {id:'e005', code:'E005', name:'全站仪', type:'测量设备', model:'TS-09', count:1, subcontractor:'中铁二十四局', status:'在用', purchaseDate:'2023-11-01', remark:'测量放样'},
    {id:'e006', code:'E006', name:'钢筋加工设备', type:'支护设备', model:'GW-40', count:2, subcontractor:'中建一局', status:'停用', purchaseDate:'2023-06-18', remark:'项目收尾停用'},
    {id:'e007', code:'E007', name:'挖掘机', type:'开挖设备', model:'PC360', count:1, subcontractor:'中铁建设', status:'在用', purchaseDate:'2024-01-12', remark:'仰拱开挖'},
    {id:'e008', code:'E008', name:'混凝土搅拌运输车', type:'运输设备', model:'JC-8', count:4, subcontractor:'中建三局', status:'在用', purchaseDate:'2023-12-01', remark:'混凝土运输'},
    {id:'e009', code:'E009', name:'锚杆钻机', type:'支护设备', model:'MGJ-50', count:2, subcontractor:'中铁二十四局', status:'在用', purchaseDate:'2023-08-22', remark:'锚杆施工'},
    {id:'e010', code:'E010', name:'轴流风机', type:'通风设备', model:'SDF-12', count:2, subcontractor:'中建一局', status:'在用', purchaseDate:'2023-07-30', remark:'隧道通风'}
  ];

  const navConfig = {
    mobile: [
      ['home','工作台'],['cycles','循环列表'],['new-cycle','新建循环'],['cycle-detail','循环详情'],['process-form','工序填报'],['finish-cycle','完成循环'],['analytics','数据分析'],['profile','我的']
    ],
    admin: [
      ['overview','项目总览'],['workface','隧道与掌子面'],['templates','工序模板'],['standards','标准用时'],['monthly','月度计划'],['reasons','中断原因'],
      {id:'resources', label:'资源配置', items:[['personnel','人员管理'],['equipment','设备管理']]},
      ['cycles','循环记录'],['analysis','工序分析'],['correction','数据修正'],['logs','操作日志'],
      {id:'system', label:'系统管理', items:[['org-structure','组织结构'],['project-info','工程项目信息']]}
    ],
    group: [
      ['overview','集团总览'],['grouptemplates','工序模板库'],['reasons','中断原因库'],['comparison','项目对比'],['efficiency','工序效率'],['interruptions','中断分析'],['quality','数据质量']
    ]
  };

  function appShell(content) {
    return `<div class="app-root">
      <header class="prototype-toolbar enterprise-toolbar">
        <div class="prototype-brand"><span class="brand-mark">${icons.tunnel}</span><div><div class="enterprise-brand-name">启辰科技</div><div class="prototype-meta">隧道工序写实分系统 · 一期高保真原型</div></div></div>
        <div class="platform-switch">
          <button data-platform="mobile" class="${state.platform==='mobile'?'active':''}">小程序端</button>
          <button data-platform="admin" class="${state.platform==='admin'?'active':''}">项目管理端</button>
          <button data-platform="group" class="${state.platform==='group'?'active':''}">集团分析端</button>
        </div>
        <div class="toolbar-actions">
          <button class="project-context" data-action="open-project-picker"><span>项目</span><strong>${projects.find(p=>p.id===state.currentProjectId)?projects.find(p=>p.id===state.currentProjectId).name:'—'}</strong><i>⌄</i>${state.projectPickerOpen?`<div class="proj-picker"><div class="proj-picker-title">切换工程项目</div>${projects.map(p=>`<button class="proj-pick-item ${p.id===state.currentProjectId?'active':''}" data-action="select-project" data-project="${p.id}">${p.name}</button>`).join('')}</div>`:''}</button>
          <button class="icon-btn" title="重置原型" data-action="reset">↺</button>
          <div class="top-user"><span class="top-avatar">孙</span><b>孙磊</b></div>
        </div>
      </header>
      <main class="prototype-stage">${content}</main>
      ${orgModal()}
      ${linkModal()}
      ${tunnelModal()}
      ${faceModal()}
      ${faceDetailPanel()}
      ${templateModal()}
      ${mainProcessModal()}
      ${referGroupModal()}
      ${groupPreviewModal()}
      ${referConfirmModal()}
      ${standardModal()}
      ${syncStdModal()}
      ${confirmModal()}
      ${cycleBlockModal()}
      ${reasonModal()}
      ${monthlyModal()}
      ${resModal()}
      ${resCopyModal()}
      ${personnelModal()}
      ${personnelImportModal()}
      ${equipmentModal()}
      ${equipmentImportModal()}
      ${cycleModal()}
      ${cycleSummaryModal()}
      ${confirmCycleModal()}
      ${anaDrillModal()}
      ${corrConfirmModal()}
      ${corrLogModal()}
      ${logDetailModal()}
      ${groupReasonModal()}
      ${groupReasonStopModal()}
      ${groupTemplateModal()}
      ${groupMainModal()}
      ${groupReferModal()}
      <div class="overlay ${state.detailPanel||state.orgModalOpen||state.linkModalOpen||state.tunnelModalOpen||state.faceModalOpen||state.faceDetailId||state.projectPickerOpen||state.templateModalOpen||state.mainProcessModalOpen||state.referGroupModalOpen||state.groupPreviewOpen||state.referConfirmOpen||state.standardModalOpen||state.syncStdModalOpen||state.confirmOpen||state.cycleBlockModalOpen||state.reasonModalOpen||state.monthlyModalOpen||state.resModalOpen||state.resCopyConfirm||state.personnelModalOpen||state.personnelImportOpen||state.equipmentModalOpen||state.equipmentImportOpen||state.cycleModalOpen||state.cycleSummaryId||state.cycleConfirmOpen||state.anaDrillOpen||state.corrConfirmOpen||state.corrLogId||state.logDetailId||state.groupReasonModalOpen||state.groupReasonStopOpen||state.groupTemplateModalOpen||state.groupMainModalOpen||state.groupReferModalOpen?'open':''}" data-action="close-overlays"></div>
      <div id="toast" class="toast"></div>
    </div>`;
  }


  function prototypeNotes() {
    return `<aside class="prototype-notes">
      <h3>当前页面说明</h3>
      <div class="note-block"><span class="source-tag">直接依据</span><strong>工序循环单—表单视图</strong><p>单次填报对应一个循环中的一道主工序，人工选择起止时间，并登记中断原因、时长及附加工序。</p></div>
      <div class="note-block"><span class="source-tag">一期优化</span><strong>循环化、结构化填报</strong><p>公共信息只录入一次；工序由模板生成；中断和交叉施工改为动态子记录，避免固定3组、2组字段。</p></div>
      <div class="note-block"><strong>示例数据</strong><p>看板与分析数据来自《科什特伯隧道进口工序写实.xlsx》，包含36个循环、324条工序记录及3套工序标准模板。</p></div>
    </aside>`;
  }

  function screenMap() {
    const list = navConfig.mobile;
    return `<aside class="screen-map"><h3>小程序页面导航</h3><div class="screen-map-list">${list.map(([key,name],i)=>`<button data-mobile-page="${key}" class="${state.mobilePage===key?'active':''}"><span>${String(i+1).padStart(2,'0')} · ${name}</span><span>进入</span></button>`).join('')}</div></aside>`;
  }

  function phoneHeader(title, subtitle='', back=false) {
    return `<div class="phone-status"><span>12:51</span><span class="status-icons">▮▮▮ 5G ◉</span></div>
      <div class="mini-header">
        <div style="display:flex;align-items:center;gap:8px">${back?`<button class="circle-action" data-action="mobile-back">${icons.back}</button>`:''}<div><div class="mini-header-title">${title}</div>${subtitle?`<div class="mini-header-sub">${subtitle}</div>`:''}</div></div>
        <div class="mini-header-actions"><button class="circle-action">${icons.more}</button></div>
      </div>`;
  }

  function bottomNav() {
    const items = [['home','工作台',icons.home],['cycles','循环',icons.cycle],['analytics','分析',icons.chart],['profile','我的',icons.user]];
    return `<nav class="mobile-bottom-nav">${items.map(([key,name,icon])=>`<button data-mobile-tab="${key}" class="${state.mobileTab===key?'active':''}">${icon}<span>${name}</span></button>`).join('')}</nav>`;
  }

  function mobileStage() {
    return `<section class="mobile-stage">${prototypeNotes()}<div class="phone-frame"><div class="phone-screen">${renderMobilePage()}</div></div>${screenMap()}</section>`;
  }

  function renderMobilePage() {
    const content = {
      home: mobileHome,
      cycles: mobileCycles,
      'new-cycle': mobileNewCycle,
      'cycle-detail': mobileCycleDetail,
      'process-form': mobileProcessForm,
      'finish-cycle': mobileFinishCycle,
      analytics: mobileAnalytics,
      profile: mobileProfile
    }[state.mobilePage] || mobileHome;
    return content();
  }

  function mobileHome() {
    return `${phoneHeader('工序写实','科什特伯隧道进口')}
      <div class="mobile-content">
        <section class="mobile-hero"><div class="hero-label">当前掌子面</div><div class="hero-title">科什特伯隧道进口左线掌子面</div><div class="hero-meta"><span>设计长度 3838m</span><span>开累 675m</span><span>完成 17.58%</span></div><div class="hero-progress"><span></span></div></section>
        <div class="mobile-kpis">
          ${mobileKpi('今日循环','1','个','进行中 1 个',icons.cycle)}
          ${mobileKpi('今日进尺','3.6','m','月累 18.0m',icons.chart)}
          ${mobileKpi('平均循环','26.5','h','标准 21.0h',icons.clock)}
          ${mobileKpi('累计中断','215.2','h','主要：工序交叉',icons.warning)}
        </div>
        <div class="section-title"><h3>快捷操作</h3></div>
        <div class="quick-grid">
          ${quick('new-cycle','green',icons.plus,'新建循环')}
          ${quick('cycle-detail','blue',icons.edit,'继续填报')}
          ${quick('cycles','orange',icons.list,'历史循环')}
          ${quick('analytics','purple',icons.chart,'数据分析')}
        </div>
        <div class="section-title"><h3>当前循环</h3><button data-mobile-page="cycles">全部循环</button></div>
        ${cycleCard(cycles[0],true)}
        <div class="section-title"><h3>效率提示</h3></div>
        <div class="info-strip"><strong>通风出渣</strong>平均实际用时 453.7 分钟，较标准时间超出 153.7 分钟，是当前主要瓶颈工序。</div>
      </div>${bottomNav()}`;
  }

  function mobileKpi(label,value,unit,foot,icon) {
    return `<div class="mobile-kpi"><div class="kpi-top"><span>${label}</span><span class="kpi-icon">${icon}</span></div><div class="kpi-value">${value}<span class="kpi-unit">${unit}</span></div><div class="kpi-foot">${foot}</div></div>`;
  }

  function quick(page,color,icon,name) {
    return `<button class="quick-action" data-mobile-page="${page}"><span class="quick-icon ${color}">${icon}</span><span>${name}</span></button>`;
  }

  function statusName(status) { return ({running:'进行中',done:'已完成',warning:'已超时',draft:'草稿'})[status] || status; }

  function cycleCard(c, current=false) {
    return `<article class="cycle-card"><div class="cycle-head"><div><div class="cycle-title">${c.face}</div><div class="cycle-code">${c.id}</div></div><span class="status-pill ${c.status}">${statusName(c.status)}</span></div>
      <div class="cycle-stats"><div class="cycle-stat">工序进度<strong>${c.progress}/9</strong></div><div class="cycle-stat">循环用时<strong>${c.elapsed}</strong></div><div class="cycle-stat">中断时长<strong>${c.interrupt}</strong></div></div>
      <div class="cycle-actions"><button class="btn-soft" data-action="view-cycle" data-cycle="${c.id}">查看详情</button>${c.status==='running'?`<button class="btn-fill" data-action="continue-cycle" data-cycle="${c.id}">继续填报</button>`:''}</div></article>`;
  }

  function mobileCycles() {
    const filtered = state.cycleFilter==='全部' ? cycles : cycles.filter(c => statusName(c.status)===state.cycleFilter);
    return `${phoneHeader('施工循环','科什特伯隧道进口')}
      <div class="mobile-content"><div class="filter-tabs">${['全部','进行中','已完成','已超时'].map(x=>`<button data-cycle-filter="${x}" class="${state.cycleFilter===x?'active':''}">${x}</button>`).join('')}</div>${filtered.map(c=>cycleCard(c)).join('')}</div>
      <div class="sticky-submit" style="position:absolute;bottom:68px;left:0;right:0"><button class="primary" data-mobile-page="new-cycle">＋ 新建施工循环</button></div>${bottomNav()}`;
  }

  function mobileNewCycle() {
    return `${phoneHeader('新建施工循环','创建循环公共信息',true)}<div class="stepper"><span class="step active"></span><span class="step"></span><span class="step"></span></div>
      <div class="mobile-content">
        <div class="info-strip">循环公共信息只填写一次，保存后系统根据工序模板自动生成9道工序，避免逐条重复录入循环编号。</div>
        <section class="form-card"><div class="form-section-head"><h3>作业对象</h3><small>步骤 1/3</small></div><div class="form-body">
          ${field('项目','科什特伯隧道项目','text',true)}
          ${field('隧道/工区','科什特伯隧道 / 进口工区','text',true)}
          ${selectField('掌子面','进口左线掌子面',['进口左线掌子面','进口右线掌子面'])}
          ${field('循环编号','KSTB-JK-20260806-002','text',true,'系统自动生成')}
        </div></section>
        <section class="form-card"><div class="form-section-head"><h3>施工条件</h3><small>模板匹配</small></div><div class="form-body">
          ${selectField('围岩等级','IV级',['IV级','V级'])}
          ${selectField('工序模板','Ⅳ-3.6',['Ⅳ-3.6','Ⅳ-4.0','Ⅴ-1.6'])}
          <div class="two-col">${field('开始里程','DK186+675')}${field('计划进尺','3.6 m')}</div>
          ${selectField('施工班组','开挖、立架班',['开挖、立架班','机械班'])}
          ${field('循环负责人','张工')}
        </div></section>
        <section class="form-card"><div class="form-section-head"><h3>资源确认</h3><small>当前资源快照</small></div><div class="form-body"><div class="info-strip" style="margin:10px 0 0">主要设备 13 台 · 劳务人员 42 人<br>创建循环后保存资源快照，后续配置变化不影响历史数据。</div></div></section>
      </div><div class="sticky-submit"><button class="secondary" data-action="mobile-back">取消</button><button class="primary" data-action="create-cycle">创建并生成工序</button></div>`;
  }

  function field(label,value='',type='text',readonly=false,hint='') {
    return `<div class="form-field"><label>${label}${hint?`<span class="field-hint">${hint}</span>`:''}</label><input class="form-control" type="${type}" value="${value}" ${readonly?'readonly':''}></div>`;
  }

  function selectField(label,value,options) {
    return `<div class="form-field"><label>${label}</label><select class="form-control">${options.map(o=>`<option ${o===value?'selected':''}>${o}</option>`).join('')}</select></div>`;
  }

  function mobileCycleDetail() {
    const c = state.selectedCycle;
    const data = mpExec(c);
    return `${phoneHeader('循环详情', c.status==='running'?'写实中 · '+c.id:c.id, true)}
      <div class="mobile-content mp-detail">
        ${mpInfoCard(c,data)}
        ${mpSwitchBar(c)}
        ${mpMainsCard(c,data)}
        ${c.status==='running'?mpCurrentCard(c,data):''}
        ${mpTimelineCard(c,data)}
        ${mpInterruptCard(c,data)}
        ${mpTempCard(c,data)}
        ${mpStatsCard(c,data)}
        <div class="mp-view-tip">${icons.info} 点击顶部循环切换条可查看历史循环</div>
      </div>
      ${mpBottomBar(c,data)}
      ${mpSheets(c,data)}`;
  }

  /* ===== 小程序端 · 循环详情：施工循环全过程管理 ===== */
  const MP_MAIN_GROUPS = [
    {main:'开挖', idx:[0,1,2,3]},
    {main:'出渣', idx:[4]},
    {main:'立架', idx:[5,6,7]},
    {main:'喷浆', idx:[8]}
  ];
  const MP_INT_CATS = ['设备故障','材料供应','工序衔接','地质条件','停电停风','其他'];
  const MP_INT_REASONS = {
    '设备故障':['凿岩台车液压故障','装载机故障','出渣车故障','风水电管路故障'],
    '材料供应':['钢筋未到位','爆破材料未送达','喷射料供应不足'],
    '工序衔接':['二衬施工占道','运输通道占用','交叉作业等待'],
    '地质条件':['欠挖处理','涌水处置','围岩破碎排险'],
    '停电停风':['停电','停风','空压机故障'],
    '其他':['安全检查停工','恶劣天气','其他原因']
  };
  const MP_TEMP_PRESETS = ['断面复测','监控量测','TSP超前预报','地质雷达','加深炮孔','瓦斯监测'];

  function mpClock(ts){ if(!ts) return '--:--'; const d=new Date(ts); return String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0'); }
  function mpHms(ms){ if(ms==null) return '00:00:00'; const s=Math.floor(Math.max(0,ms)/1000); return String(Math.floor(s/3600)).padStart(2,'0')+':'+String(Math.floor(s%3600/60)).padStart(2,'0')+':'+String(s%60).padStart(2,'0'); }
  function mpFmtMin(min){ if(min==null) return '--'; if(min<1) return '<1分'; const h=Math.floor(min/60), m=Math.round(min%60); if(h&&m) return h+'小时'+m+'分'; if(h) return h+'小时'; return m+'分钟'; }
  function mpH(min){ return min==null?'--':(min/60).toFixed(1)+'h'; }

  /* 生成循环执行数据：大工序/小工序状态、当前工序、中断、临时工序、统计 */
  function mpExec(c){
    const tpl = processTemplates[c.template] || processTemplates['Ⅳ-3.6'];
    const running = c.status==='running';
    if(state.mpBaseKey!==c.id){ state.mpBaseKey=c.id; state.mpBaseTs=Date.now(); }
    const base = state.mpBaseTs || Date.now();
    const prog = state.mpProgress!=null ? state.mpProgress : (c.progress||0);
    const tasks = tpl.map((p,i)=>{
      const g = MP_MAIN_GROUPS.find(x=>x.idx.includes(i));
      let status = c.status==='draft' ? 'todo' : (i<prog?'done':i===prog?'current':'todo');
      if(state.mpSkipped[i]) status='skipped';
      if(state.mpRunningTask && state.mpRunningTask.index===i) status='current';
      let act=null;
      if(state.mpActs && state.mpActs[i]!=null) act=state.mpActs[i];
      else if(status==='done'){
        if(c.status==='done'||c.status==='warning') act=p[2]||p[1];
        else if(running && i<5) act=[36,49,172,75,332][i];
        else act=p[1];
      }
      return {i, main:g?g.main:'其他', name:p[0], std:p[1], act, status};
    });
    const curTask = tasks.find(t=>t.status==='current');
    let curStartTs=null, curElapsed=0;
    if(curTask){
      if(state.mpRunningTask && state.mpRunningTask.index===curTask.i) curStartTs=state.mpRunningTask.startTs;
      else if(running) curStartTs = base - 80*60000;
      if(curStartTs) curElapsed=(Date.now()-curStartTs)/60000;
    }
    const doneAct = tasks.filter(t=>t.status==='done').reduce((s,t)=>s+(t.act||0),0);
    const interrupts = mpInterruptList(c);
    const temps = mpTempList(c);
    const intTotal = interrupts.reduce((s,x)=>s+x.min,0);
    const actTotal = doneAct + curElapsed;
    const cycleStartTs = running ? (base - (doneAct + (curTask?80:0))*60000) : null;
    return {
      running, prog, tpl,
      groups: MP_MAIN_GROUPS.map(g=>Object.assign({}, g, mpMainStatus(tasks,g))),
      tasks, current: curTask?{index:curTask.i, main:curTask.main, name:curTask.name, std:curTask.std, startTs:curStartTs, elapsed:curElapsed}:null,
      interrupts, temps, intTotal, actTotal, stdTotal: tpl.reduce((s,p)=>s+p[1],0),
      cycleStartTs, doneAct
    };
  }
  function mpMainStatus(tasks,g){
    const ts=tasks.filter(t=>g.idx.includes(t.i));
    const done=ts.filter(t=>t.status==='done'||t.status==='skipped').length;
    const total=ts.length, current=ts.some(t=>t.status==='current');
    const status = done===total?'done':current?'current':done>0?'doing':'todo';
    return {done,total,status};
  }
  function mpInterruptList(c){
    let list=[];
    if(c.status==='running') list=[
      {id:'ZD-01', cat:'设备故障', reason:'凿岩台车液压故障', start:'07:58', end:'08:28', min:30},
      {id:'ZD-02', cat:'工序衔接', reason:'出渣车辆调度等待', start:'13:10', end:'13:52', min:42}
    ];
    else if(c.status==='done'||c.status==='warning') list=[
      {id:'ZD-01', cat:'工序衔接', reason:'二衬施工占道', start:'08:45', end:'09:20', min:35},
      {id:'ZD-02', cat:'设备故障', reason:'装载机故障', start:'14:02', end:'14:28', min:26}
    ];
    return list.concat(state.mpInterrupts.map((x,i)=>({id:'ZD-N'+i, cat:x.cat, reason:x.reason, start:x.startText, end:x.endText, min:x.min})));
  }
  function mpTempList(c){
    let list=[];
    if(c.status==='running') list=[{name:'断面复测', std:30, act:null, status:'running'}];
    else if(c.status==='done'||c.status==='warning') list=[{name:'断面复测', std:30, act:28, status:'done'}];
    return list.concat(state.mpTemps.map(t=>({name:t.name, std:t.std, act:null, status:'running'})));
  }

  /* 顶部循环基本信息卡 */
  function mpInfoCard(c,data){
    const prog=data.prog;
    const tag={running:'run',done:'done',warning:'warn',draft:'draft'}[c.status]||'draft';
    const statusText={running:'写实中',done:'已完成',warning:'已超时',draft:'草稿'}[c.status]||c.status;
    const pct=Math.min(100,prog/9*100);
    return `<section class="mp-info">
      <div class="mp-info-top"><span class="mp-badge ${tag}">${statusText}</span><span class="mp-loop-no">${c.loopNo||'施工循环'}</span></div>
      <div class="mp-info-id">${c.id}</div>
      <div class="mp-info-grid">
        <div><span>隧道</span><strong>${c.tunnel||'科什特伯隧道'}</strong></div>
        <div><span>掌子面</span><strong>${c.face}</strong></div>
        <div><span>围岩等级</span><strong>${c.rock}</strong></div>
        <div><span>标准进尺</span><strong>${c.advance} m</strong></div>
      </div>
      <div class="mp-prog">
        <div class="mp-prog-head"><span>施工进度</span><strong>${prog}/9 道工序</strong></div>
        <div class="mp-prog-bar"><span style="width:${pct}%"></span></div>
      </div>
    </section>`;
  }

  /* 历史循环切换条 */
  function mpSwitchBar(c){
    return `<div class="mp-switch">${cycles.map(x=>`<button data-mp-action="cycle-pick" data-cycle="${x.id}" class="${x.id===c.id?'active':''}"><span>${x.loopNo||'--'}</span><small>${(x.date||'').slice(5)}</small></button>`).join('')}</div>`;
  }

  /* 大工序流程卡（步骤式） */
  function mpMainsCard(c,data){
    const gs=data.groups;
    return `<section class="mp-card mp-mains">
      <div class="mp-card-head"><h3>大工序流程</h3><small>步骤式 · 当前阶段高亮</small></div>
      <div class="mp-mains-track">
        ${gs.map((g,i)=>`
          <div class="mp-mstep ${g.status}">
            <div class="mp-mnode"><span>${g.status==='done'?icons.check:i+1}</span></div>
            <div class="mp-mname">${g.main}</div>
            <div class="mp-mmeta">${g.done}/${g.total}${g.status==='current'?' 施工中':''}</div>
          </div>${i<gs.length-1?`<div class="mp-mline ${g.status==='done'||g.status==='doing'?'on':''}"></div>`:''}`).join('')}
      </div>
    </section>`;
  }

  /* 当前工序突出卡（蓝色高亮 + 实时计时 + 操作） */
  function mpCurrentCard(c,data){
    const cur=data.current;
    if(!cur) return '';
    return `<section class="mp-card mp-current">
      <div class="mp-cur-top">
        <span class="mp-cur-ico">${icons.timer}</span>
        <div><div class="mp-cur-name">${cur.main} · ${cur.name}</div><div class="mp-cur-sub">当前工序 · 施工中</div></div>
        <span class="mp-cur-live">施工中</span>
      </div>
      <div class="mp-cur-kv">
        <div><span>开始时间</span><strong>${mpClock(cur.startTs)}</strong></div>
        <div><span>标准时间</span><strong>${mpFmtMin(cur.std)}</strong></div>
        <div><span>实际时间</span><strong>${mpFmtMin(cur.elapsed)}</strong></div>
      </div>
      <div class="mp-cur-actions">
        <button class="mp-btn primary" data-mp-action="task-end" data-index="${cur.index}">${icons.stop}结束工序</button>
        <button class="mp-btn soft" data-mp-action="open-int">${icons.bolt}新增中断</button>
        <button class="mp-btn ghost" data-mp-action="task-skip" data-index="${cur.index}">${icons.flag}跳过</button>
      </div>
    </section>`;
  }

  /* 小工序任务时间轴 */
  function mpTimelineCard(c,data){
    return `<section class="mp-card mp-timeline">
      <div class="mp-card-head"><h3>小工序任务</h3><small>${data.tpl} 模板 · ${data.tasks.length} 道</small></div>
      <div class="mp-task-list">${data.tasks.map(mpTaskRow).join('')}</div>
    </section>`;
  }
  function mpTaskRow(t){
    const ico = t.status==='done'?'<span class="mp-tico done">'+icons.check+'</span>':t.status==='current'?'<span class="mp-tico cur">'+icons.target+'</span>':t.status==='skipped'?'<span class="mp-tico skip">'+icons.skip+'</span>':'<span class="mp-tico todo"></span>';
    const stTxt={done:'已完成',current:'进行中',skipped:'已跳过',todo:'未开始'}[t.status];
    return `<div class="mp-task ${t.status}">
      ${ico}
      <div class="mp-task-main">
        <div class="mp-task-name">${t.name}<span class="mp-mtag">${t.main}</span></div>
        <div class="mp-task-meta">标准 ${mpFmtMin(t.std)}${t.act!=null?' · 实际 '+mpFmtMin(t.act):''}</div>
      </div>
      <div class="mp-task-right">
        <span class="mp-tstatus ${t.status}">${stTxt}</span>
        ${t.status==='todo'?`<button class="mp-start-btn" data-mp-action="task-start" data-index="${t.i}">${icons.play}开始</button>`:''}
        ${t.status==='current'?`<button class="mp-end-btn" data-mp-action="task-end" data-index="${t.i}">${icons.stop}结束</button>`:''}
      </div>
    </div>`;
  }

  /* 中断管理卡 */
  function mpInterruptCard(c,data){
    return `<section class="mp-card mp-int">
      <div class="mp-card-head"><h3>中断管理</h3><small>累计 ${mpH(data.intTotal)}</small><button class="mp-add-btn" data-mp-action="open-int">＋ 新增中断</button></div>
      ${data.interrupts.length?`<div class="mp-int-list">${data.interrupts.map(mpIntItem).join('')}</div>`:'<div class="mp-empty">本循环暂无中断记录</div>'}
    </section>`;
  }
  function mpIntItem(x){
    return `<div class="mp-int-item">
      <div class="mp-int-top"><span class="mp-int-cat">${x.cat}</span><strong>${x.min} 分钟</strong></div>
      <div class="mp-int-reason">${x.reason}</div>
      <div class="mp-int-time">${icons.clock} ${x.start} — ${x.end||'进行中'}</div>
    </div>`;
  }

  /* 临时工序卡（黄色标签） */
  function mpTempCard(c,data){
    return `<section class="mp-card mp-temp">
      <div class="mp-card-head"><h3>临时工序</h3><small>非模板附加作业</small><button class="mp-add-btn" data-mp-action="open-temp">＋ 新增临时</button></div>
      ${data.temps.length?`<div class="mp-temp-list">${data.temps.map(mpTempItem).join('')}</div>`:'<div class="mp-empty">暂无临时工序</div>'}
    </section>`;
  }
  function mpTempItem(x){
    return `<div class="mp-temp-item">
      <span class="mp-temp-tag">${icons.tag} 临时</span>
      <div class="mp-temp-main"><div class="mp-temp-name">${x.name}</div><div class="mp-temp-meta">标准 ${mpFmtMin(x.std)}${x.act!=null?' · 实际 '+mpFmtMin(x.act):''}</div></div>
      <span class="mp-tstatus ${x.status||'done'}">${x.status==='running'?'进行中':'已完成'}</span>
    </div>`;
  }

  /* 循环统计卡 */
  function mpStatsCard(c,data){
    const eff=Math.max(0,data.actTotal-data.intTotal);
    return `<section class="mp-card mp-stats">
      <div class="mp-card-head"><h3>循环统计</h3><small>全过程数据</small></div>
      <div class="mp-stats-grid">
        <div class="mp-stat"><span>标准循环时长</span><strong>${mpH(data.stdTotal)}</strong></div>
        <div class="mp-stat hl"><span>实际循环时长</span><strong>${mpH(data.actTotal)}</strong></div>
        <div class="mp-stat"><span>有效施工时长</span><strong>${mpH(eff)}</strong></div>
        <div class="mp-stat warn"><span>累计中断时长</span><strong>${mpH(data.intTotal)}</strong></div>
        <div class="mp-stat"><span>实际完成进尺</span><strong>${c.status==='running'?'— 未完成':(c.advance+' m')}</strong></div>
      </div>
    </section>`;
  }

  /* 底部固定操作栏 */
  function mpBottomBar(c,data){
    if(c.status==='running'){
      return `<div class="mp-bottom-bar">
        <button class="mp-bb" data-mp-action="open-int">${icons.bolt}<span>新增中断</span></button>
        <button class="mp-bb" data-mp-action="open-temp">${icons.tag}<span>临时工序</span></button>
        <button class="mp-bb primary" data-mp-action="confirm-finish">${icons.check}<span>确认完成</span></button>
      </div>`;
    }
    if(c.status==='draft'){
      return `<div class="mp-bottom-bar">
        <button class="mp-bb" data-mobile-page="cycles">${icons.list}<span>返回列表</span></button>
        <button class="mp-bb primary" data-mp-action="task-start" data-index="0">${icons.play}<span>开始循环</span></button>
      </div>`;
    }
    return `<div class="mp-bottom-bar">
      <button class="mp-bb" data-mobile-page="cycles">${icons.list}<span>返回列表</span></button>
      <button class="mp-bb primary" data-mobile-page="analytics">${icons.chart}<span>统计分析</span></button>
    </div>`;
  }

  /* 底部弹窗：新增中断 / 新增临时工序 / 确认完成 */
  function mpSheets(c,data){
    return `${mpIntSheet()}${mpTempSheet()}${mpConfirmSheet(c,data)}`;
  }
  function mpIntSheet(){
    if(state.mpSheet!=='interrupt') return '';
    const reasons=MP_INT_REASONS[state.mpIntCat]||MP_INT_REASONS['其他'];
    const dur=(state.mpIntStart&&state.mpIntEnd)?Math.round((state.mpIntEnd-state.mpIntStart)/60000):0;
    return `<div class="mp-sheet">
      <div class="mp-sheet-mask" data-mp-action="close-sheet"></div>
      <div class="mp-sheet-panel">
        <div class="mp-sheet-head"><h3>新增中断</h3><button class="mp-x" data-mp-action="close-sheet">×</button></div>
        <div class="mp-sheet-body">
          <div class="mp-sheet-label">中断原因分类</div>
          <div class="mp-chips">${MP_INT_CATS.map(cat=>`<button class="${state.mpIntCat===cat?'active':''}" data-mp-action="int-cat" data-cat="${cat}">${cat}</button>`).join('')}</div>
          <div class="mp-sheet-label">具体原因</div>
          <div class="mp-reasons">${reasons.map(r=>`<button class="${state.mpIntReason===r?'active':''}" data-mp-action="int-reason" data-r="${r}">${r}</button>`).join('')}</div>
          <div class="mp-sheet-label">中断时间（一键记录当前时刻）</div>
          <div class="mp-time-pick">
            <div class="mp-tp"><span>开始</span><strong>${state.mpIntStart?mpClock(state.mpIntStart):'--:--'}</strong><button class="mp-btn ghost" data-mp-action="int-start">${icons.clock}记录开始</button></div>
            <div class="mp-tp"><span>结束</span><strong>${state.mpIntEnd?mpClock(state.mpIntEnd):'--:--'}</strong><button class="mp-btn ghost" data-mp-action="int-end" ${state.mpIntStart?'':'disabled'}>${icons.clock}记录结束</button></div>
          </div>
          <div class="mp-int-dur">本次中断时长 <strong>${dur?mpFmtMin(dur):'待记录'}</strong></div>
        </div>
        <div class="mp-sheet-foot"><button class="mp-btn ghost" data-mp-action="close-sheet">取消</button><button class="mp-btn primary" data-mp-action="int-add" ${(state.mpIntStart&&state.mpIntEnd&&state.mpIntReason)?'':'disabled'}>${icons.check}确认添加</button></div>
      </div>
    </div>`;
  }
  function mpTempSheet(){
    if(state.mpSheet!=='temp') return '';
    return `<div class="mp-sheet">
      <div class="mp-sheet-mask" data-mp-action="close-sheet"></div>
      <div class="mp-sheet-panel">
        <div class="mp-sheet-head"><h3>新增临时工序</h3><button class="mp-x" data-mp-action="close-sheet">×</button></div>
        <div class="mp-sheet-body">
          <div class="mp-sheet-label">选择临时工序</div>
          <div class="mp-chips">${MP_TEMP_PRESETS.map(n=>`<button class="${state.mpTempName===n?'active':''}" data-mp-action="temp-name" data-name="${n}">${n}</button>`).join('')}</div>
          <div class="mp-sheet-label">标准时长（分钟）</div>
          <input class="mp-input" id="mp-temp-std" type="number" min="5" step="5" value="${state.mpTempStd}">
          <div class="mp-sheet-tip">${icons.info} 临时工序以黄色标签区分，不占用模板工序序号</div>
        </div>
        <div class="mp-sheet-foot"><button class="mp-btn ghost" data-mp-action="close-sheet">取消</button><button class="mp-btn primary" data-mp-action="temp-add" ${state.mpTempName?'':'disabled'}>${icons.check}确认添加</button></div>
      </div>
    </div>`;
  }
  function mpConfirmSheet(c,data){
    if(!state.mpConfirmOpen) return '';
    const eff=Math.max(0,data.actTotal-data.intTotal);
    return `<div class="mp-sheet">
      <div class="mp-sheet-mask" data-mp-action="close-confirm"></div>
      <div class="mp-sheet-panel">
        <div class="mp-sheet-head"><h3>确认完成循环</h3><button class="mp-x" data-mp-action="close-confirm">×</button></div>
        <div class="mp-sheet-body">
          <div class="mp-confirm-grid">
            <div><span>标准循环时长</span><strong>${mpH(data.stdTotal)}</strong></div>
            <div><span>实际循环时长</span><strong>${mpH(data.actTotal)}</strong></div>
            <div><span>有效施工时长</span><strong>${mpH(eff)}</strong></div>
            <div><span>累计中断时长</span><strong>${mpH(data.intTotal)}</strong></div>
          </div>
          <div class="mp-sheet-tip">${icons.info} 确认后进入完成填报：填写实际进尺、结束里程并生成循环记录，同时进入工序分析统计。</div>
        </div>
        <div class="mp-sheet-foot"><button class="mp-btn ghost" data-mp-action="close-confirm">返回</button><button class="mp-btn primary" data-action="finish-cycle">确认完成</button></div>
      </div>
    </div>`;
  }

  /* 实时计时已停用：保留 stopLiveClock 以便外部清理 */
  function stopLiveClock(){ /* noop */ }

  function processItem(p,i,progress) {
    const done=i<progress, current=i===progress;
    return `<div class="process-item ${done?'done':''} ${current?'current':''}" data-process-index="${i}"><div class="process-no">${done?icons.check:i+1}</div><div class="process-main"><div class="process-name">${p[0]}</div><div class="process-meta">标准 ${p[1]} 分钟${p[2]?` · 平均 ${fmt.format(p[2])} 分钟`:''}</div></div><div class="process-time">${done?`<strong>${fmt.format(p[2]||p[1])}m</strong>已完成`:current?`<strong>待填报</strong>当前工序`:`<strong>—</strong>未开始`}</div><span class="process-chevron">${icons.chevron}</span></div>`;
  }

  function mobileProcessForm() {
    const p = processTemplates['Ⅳ-3.6'][state.selectedProcess];
    const totalInterrupt = state.interruptions.reduce((s,x)=>s+(+x.minutes||0),0);
    const totalImpact = state.crosses.reduce((s,x)=>s+(+x.impact||0),0);
    return `${phoneHeader('工序写实填报',state.selectedCycle.id,true)}<div class="mobile-content">
      <div class="info-strip"><strong>页面依据：</strong>金山多维表格“工序循环单—表单视图”。循环编号、工序、开始/结束时间、中断原因及附加工序字段均来源于原页面。</div>
      <section class="form-card"><div class="form-section-head"><h3>主工序信息</h3><small>单工序记录</small></div><div class="form-body">
        ${field('循环编号',state.selectedCycle.id,'text',true,'自动带出')}
        ${field('当前工序',`Ⅳ-3.6-05.${p[0]}`,'text',true,'模板带出')}
        <div class="two-col">${field('标准用时',`${p[1]} 分钟`,'text',true)}${field('查询数据编号','20260806125100001','text',true,'系统生成')}</div>
        <div class="two-col">${field('开始时间','2026-08-06T05:59','datetime-local')}${field('结束时间','2026-08-06T12:03','datetime-local')}</div>
      </div></section>
      <section class="form-card"><div class="form-section-head"><h3>施工中断</h3><small>原页面：原因1—3</small></div><div class="form-body">
        <div class="form-field"><label>是否存在施工中断</label><div class="segmented"><button data-toggle-interruption="false" class="${!state.interruptionEnabled?'active':''}">否</button><button data-toggle-interruption="true" class="${state.interruptionEnabled?'active':''}">是</button></div></div>
        ${state.interruptionEnabled?`<div class="form-field"><label>中断原因事项</label><textarea class="form-control">8:45—8:55装载机转运二衬钢筋堵路；测量二衬保温板及定位筋占用运输通道。</textarea></div>
          ${state.interruptions.map((x,i)=>interruptRecord(x,i)).join('')}<button class="add-row-btn" data-action="add-interruption">＋ 新增中断记录</button>`:''}
      </div></section>
      <section class="form-card"><div class="form-section-head"><h3>附加/交叉施工</h3><small>原页面：施工工序1—2</small></div><div class="form-body">
        <div class="form-field"><label>是否存在附加工序</label><div class="segmented"><button data-toggle-cross="false" class="${!state.crossEnabled?'active':''}">否</button><button data-toggle-cross="true" class="${state.crossEnabled?'active':''}">是</button></div></div>
        ${state.crossEnabled?`${state.crosses.map((x,i)=>crossRecord(x,i)).join('')}<button class="add-row-btn" data-action="add-cross">＋ 新增交叉施工记录</button>`:''}
      </div></section>
      <div class="form-summary"><div class="form-summary-row"><span>工序实际用时</span><strong>364 分钟</strong></div><div class="form-summary-row"><span>累计中断时长</span><strong>${totalInterrupt} 分钟</strong></div><div class="form-summary-row"><span>交叉施工影响时长</span><strong>${totalImpact} 分钟</strong></div><div class="form-summary-row"><span>较标准偏差</span><strong>+64 分钟</strong></div></div>
    </div><div class="sticky-submit"><button class="secondary" data-action="save-draft">保存草稿</button><button class="primary" data-action="submit-process">提交工序记录</button></div>`;
  }

  function interruptRecord(x,i) {
    return `<div class="sub-record"><div class="sub-record-title"><span>中断记录 ${i+1}</span><button data-remove-interruption="${i}">删除</button></div><div class="form-field"><label>施工中断原因</label><select class="form-control">${causes.map(c=>`<option ${x.cause.includes(c[1])?'selected':''}>${c[0]}.${c[1]}</option>`).join('')}</select></div><div class="two-col">${field('中断时长',x.minutes,'number')}${field('单位','分钟','text',true)}</div><div class="form-field"><label>具体说明</label><input class="form-control" value="${x.detail||''}"></div></div>`;
  }

  function crossRecord(x,i) {
    return `<div class="sub-record"><div class="sub-record-title"><span>交叉施工记录 ${i+1}</span><button data-remove-cross="${i}">删除</button></div>${selectField('施工工序',x.process,['仰拱施工','中心水沟施工','二衬施工','材料运输','设备转场','其他'])}<div class="two-col">${field('开始时间',x.start,'datetime-local')}${field('结束时间',x.end,'datetime-local')}</div><div class="two-col">${field('实际影响时长',x.impact,'number')}${field('单位','分钟','text',true)}</div></div>`;
  }

  function mobileFinishCycle() {
    return `${phoneHeader('完成施工循环',state.selectedCycle.id,true)}<div class="mobile-content">
      <section class="form-card"><div class="form-section-head"><h3>完成情况</h3><small>9道工序已填报</small></div><div class="form-body">
        ${field('开始里程','DK186+675','text',true)}
        ${field('结束里程','DK186+678.6')}
        ${field('实际进尺','3.6 m','text',true,'按里程自动计算')}
        <div class="two-col">${field('循环开始时间','2026-08-05T04:43','datetime-local')}${field('循环结束时间','2026-08-06T06:31','datetime-local')}</div>
        ${selectField('地质情况','正常',['正常','围岩破碎','涌水','欠挖','其他'])}
        <div class="form-field"><label>循环总结</label><textarea class="form-control">本循环通风出渣受运输通道占用影响，累计中断35分钟，其余工序正常完成。</textarea></div>
      </div></section>
      <div class="form-summary"><div class="form-summary-row"><span>循环标准时间</span><strong>20小时40分钟</strong></div><div class="form-summary-row"><span>循环实际时间</span><strong>25小时48分钟</strong></div><div class="form-summary-row"><span>累计中断</span><strong>5小时06分钟</strong></div><div class="form-summary-row"><span>超时率</span><strong>24.8%</strong></div></div>
    </div><div class="sticky-submit"><button class="secondary" data-mobile-page="cycle-detail">返回检查</button><button class="primary" data-action="finish-cycle">确认完成循环</button></div>`;
  }

  function mobileAnalytics() {
    const top = causes.slice().sort((a,b)=>b[2]-a[2]).slice(0,5);
    return `${phoneHeader('数据分析','科什特伯隧道进口')}
      <div class="mobile-content"><div class="mobile-kpis" style="padding-top:12px">${mobileKpi('累计循环','36','个','324条工序记录',icons.cycle)}${mobileKpi('累计进尺','124.8','m','开累完成675m',icons.chart)}${mobileKpi('实际用时','954.6','h','标准754.7h',icons.clock)}${mobileKpi('中断时长','215.2','h','占实际用时22.5%',icons.warning)}</div>
      <div class="chart-card-mobile"><h4>工序平均用时</h4><div class="chart-sub">标准时间与实际平均时间对比</div><div class="mini-bar-list">${processTemplates['Ⅳ-3.6'].slice(0,6).map(p=>miniBar(p[0],p[2],500)).join('')}</div></div>
      <div class="chart-card-mobile"><h4>中断原因排行</h4><div class="chart-sub">累计中断时间占比</div><div class="mini-bar-list">${top.map(c=>miniBar(c[1],c[3],40,'%')).join('')}</div></div>
      </div>${bottomNav()}`;
  }

  function miniBar(name,value,max,suffix='m') {
    return `<div class="mini-bar-row"><span title="${name}">${name.length>7?name.slice(0,7)+'…':name}</span><div class="mini-bar-track"><div class="mini-bar-fill" style="width:${Math.min(100,value/max*100)}%"></div></div><strong>${fmt.format(value)}${suffix}</strong></div>`;
  }

  function mobileProfile() {
    return `${phoneHeader('我的','现场填报人员')}
      <div class="mobile-content"><div class="profile-card"><div class="avatar">张</div><div><div class="profile-name">张工</div><div class="profile-role">科什特伯隧道进口 · 工序写实填报员</div></div></div>
      <div class="menu-list">
        ${menuItem(icons.file,'我的填报','本月已提交 42 条')}${menuItem(icons.edit,'草稿箱','待提交 1 条')}${menuItem(icons.warning,'待修正记录','需补充 2 条')}${menuItem(icons.resource,'当前掌子面','进口左线掌子面')}${menuItem(icons.settings,'系统设置','弱网缓存、消息提醒')}
      </div><div class="menu-list" style="margin-top:12px">${menuItem(icons.logout,'退出登录','')}</div></div>${bottomNav()}`;
  }

  function menuItem(icon,name,desc) { return `<div class="menu-item"><span class="menu-icon">${icon}</span><span>${name}</span><small style="color:var(--muted)">${desc}</small><span style="width:15px">${icons.chevron}</span></div>`; }

  function desktopLayout(mode) {
    const isGroup = mode==='group';
    const pageKey = isGroup ? state.groupPage : state.adminPage;
    const nav = navConfig[mode];
    return `<div class="desktop-system"><aside class="side-nav"><div class="side-brand"><strong>${isGroup?'集团工序效率分析':'项目工序写实管理'}</strong><small>${isGroup?'多项目穿透与横向对比':'科什特伯隧道进口'}</small></div><div class="side-menu">${renderSideMenu(nav,pageKey,isGroup)}</div><div class="side-foot"><div class="side-avatar">${isGroup?'集':'孙'}</div><div class="side-user"><strong>${isGroup?'集团管理员':'孙磊'}</strong><small>${isGroup?'生产管理中心':'项目管理人员'}</small></div></div></aside><main class="desktop-main">${desktopTop(isGroup,pageKey)}<div class="desktop-body">${isGroup?renderGroupPage():renderAdminPage()}</div></main>${detailPanel()}</div>`;
  }

  function navIconFor(key) {
    const map = {overview:icons.home,workface:icons.tunnel,templates:icons.list,grouptemplates:icons.list,standards:icons.clock,monthly:icons.clock,reasons:icons.warning,resources:icons.resource,personnel:icons.user,equipment:icons.resource,cycles:icons.cycle,analysis:icons.chart,correction:icons.edit,logs:icons.file,'org-structure':icons.users,'project-info':icons.database,system:icons.settings};
    return map[key] || icons.list;
  }

  function getAdminTitle(key, isGroup) {
    const nav = isGroup ? navConfig.group : navConfig.admin;
    for (const item of nav) {
      if (Array.isArray(item)) { if (item[0]===key) return item[1]; }
      else { for (const [k,n] of item.items) if (k===key) return n; }
    }
    return key;
  }

  function renderSideMenu(nav, pageKey, isGroup) {
    let html = '';
    let first = true;
    nav.forEach(item => {
      if (Array.isArray(item)) {
        const [key,name] = item;
        if (first) { html += '<div class="side-section">核心功能</div>'; first = false; }
        html += sideMenuItem(key, name, pageKey, isGroup, navIconFor(key), false);
      } else {
        const containsActive = item.items.some(([k]) => k===pageKey);
        const isOpen = !!state.openGroups[item.id] || containsActive;
        html += `<div class="side-group ${isOpen?'open':''}">
          <button class="side-group-head" data-admin-group="${item.id}">${navIconFor(item.id)}<span>${item.label}</span><span class="group-caret">${icons.chevron}</span></button>
          <div class="side-group-body">${item.items.map(([k,n]) => sideMenuItem(k, n, pageKey, isGroup, navIconFor(k), true)).join('')}</div>
        </div>`;
      }
    });
    return html;
  }

  function sideMenuItem(key, name, pageKey, isGroup, icon, child) {
    const attr = isGroup ? 'data-group-page' : 'data-admin-page';
    return `<button ${attr}="${key}" class="${pageKey===key?'active':''} ${child?'child':''}">${icon}<span>${name}</span></button>`;
  }

  function desktopIcon(i) { return [icons.home,icons.tunnel,icons.list,icons.clock,icons.warning,icons.resource,icons.database,icons.chart,icons.edit,icons.file][i%10]; }

  function desktopTop(isGroup,pageKey) {
    const title = getAdminTitle(pageKey, isGroup);
    return `<header class="desktop-top"><div><h1>${title}</h1><div class="breadcrumb">隧道工序写实分系统 / ${title}</div></div><div class="desktop-top-actions"><button class="icon-btn">${icons.bell}</button></div></header>`;
  }

  function renderAdminPage() {
    if(state.cycleDetailId) return cycleDetailPage();
    if(state.corrDetailId) return corrDetailPage();
    const pages={overview:adminOverview,workface:adminWorkface,templates:adminTemplates,standards:adminStandards,monthly:adminMonthly,reasons:adminReasons,personnel:adminPersonnel,equipment:adminEquipment,cycles:adminCycles,analysis:adminAnalysis,correction:adminCorrection,logs:adminLogs,'org-structure':adminOrgStructure,'project-info':adminProjectInfo};
    return (pages[state.adminPage]||adminOverview)();
  }

  function adminOverview() {
    const period = state.ovPeriod;
    return `<div class="page-toolbar"><div class="page-toolbar-left"><h2>项目总览</h2><p>汇总当前项目施工进尺、循环执行、中断及工序效率情况，快速掌握项目整体施工状态。</p></div></div>
      <div class="ov-period-bar"><span class="ov-period-label">统计周期</span><div class="ov-seg">
        <button class="seg-btn ${period==='本周'?'active':''}" data-action="ov-period" data-period="本周">本周</button>
        <button class="seg-btn ${period==='本月'?'active':''}" data-action="ov-period" data-period="本月">本月</button>
        <button class="seg-btn ${period==='累计'?'active':''}" data-action="ov-period" data-period="累计">累计</button>
      </div></div>
      <div class="ov-kpis">${ovKpisHtml(period)}</div>
      <div class="desktop-grid">${ovFaceProgressCard(period)}${ovRunningCard()}</div>
      ${ovTrendCard(period)}
      <div class="desktop-grid equal">${ovIntCard(period)}${ovLowCard(period)}</div>
      ${ovCmpTable(period)}
      ${ovMonthCard()}
      ${ovProjCard()}`;
  }

  function pcKpi(label,value,unit,foot,trend='') { return `<div class="pc-kpi"><div class="pc-kpi-label">${label}</div><div class="pc-kpi-value">${value}<small>${unit}</small></div><div class="pc-kpi-foot ${trend}">${foot}</div></div>`; }

  function lineChart() {
    const actual=[24.2,22.5,24.4,28.8,24.1,31.8,33.5,26.6,25.2,29.8,23.7,25.8], standard=[20,20,20,20,20,20,20,20,20,22,22,20.7];
    const pts=(arr)=>arr.map((v,i)=>`${30+i*47},${190-(v-18)*9}`).join(' ');
    return `<svg class="svg-chart" viewBox="0 0 600 220" role="img"><g stroke="#edf1f3" stroke-width="1"><path d="M30 30H575M30 70H575M30 110H575M30 150H575M30 190H575"/></g><polyline points="${pts(standard)}" fill="none" stroke="#8ea0ad" stroke-width="2" stroke-dasharray="6 5"/><polyline points="${pts(actual)}" fill="none" stroke="#1268c4" stroke-width="3"/><g fill="#1268c4">${actual.map((v,i)=>`<circle cx="${30+i*47}" cy="${190-(v-18)*9}" r="3.2"/>`).join('')}</g><g fill="#8896a0" font-size="9">${['6/26','6/27','6/28','6/29','7/1','7/2','7/3','7/5','7/7','7/10','8/4','8/5'].map((x,i)=>`<text x="${22+i*47}" y="210">${x}</text>`).join('')}</g></svg><div class="chart-legend"><span><i class="legend-dot" style="background:#1268c4"></i>实际循环时间</span><span><i class="legend-dot" style="background:#8ea0ad"></i>标准时间</span></div>`;
  }

  function pareto(data) {
    const max=Math.max(...data.map(x=>x[2]));
    return `<div class="pareto-list">${data.map(x=>`<div class="pareto-row"><span>${x[0]}.${x[1]}</span><div class="pareto-track"><div class="pareto-fill" style="width:${x[2]/max*100}%"></div></div><strong>${x[2]}</strong></div>`).join('')}</div>`;
  }

  function horizontalProcessChart() {
    const data=processTemplates['Ⅳ-3.6']; const max=500;
    return `<div class="pareto-list">${data.slice(0,7).map((p,i)=>`<div class="pareto-row" style="grid-template-columns:148px 1fr 80px"><span>${String(i+1).padStart(2,'0')} ${p[0]}</span><div class="pareto-track"><div style="height:100%;width:${p[1]/max*100}%;background:#b7c3cc"></div><div class="pareto-fill" style="width:${p[2]/max*100}%;margin-top:-9px;opacity:.85"></div></div><strong>${fmt.format(p[2])}/${p[1]}</strong></div>`).join('')}</div><div class="chart-legend"><span><i class="legend-dot" style="background:#1268c4"></i>实际平均</span><span><i class="legend-dot" style="background:#b7c3cc"></i>标准时间</span></div>`;
  }

  function resourceSummary() {
    return `<div class="data-quality-grid" style="grid-template-columns:repeat(2,1fr)">${[['设备总数','13台',85],['劳务人员','42人',92],['出渣车辆','5台',72],['机械班','10人',78]].map(x=>`<div class="quality-card"><div class="quality-top"><span>${x[0]}</span><span>当前</span></div><div class="quality-score">${x[1]}</div><div class="quality-bar"><span style="width:${x[2]}%"></span></div></div>`).join('')}</div>`;
  }

  function statusTag(s){ return ({施工中:'blue',未开工:'gray',已完成:'green'}[s] || 'gray'); }

  /* ==================== 项目总览 ==================== */
  function fmt1(n){ return (Math.round((n||0)*10)/10).toFixed(1); }
  function ovNow(){ let m=null; projectCycles.forEach(c=>{ if(c.status==='已完成' && (!m || c.createdAt>m)) m=c.createdAt; }); return m || '2026-08-25'; }
  function ovWeekRange(d){
    const dt=new Date(d+'T00:00:00'); const dow=(dt.getDay()+6)%7;
    const mon=new Date(dt); mon.setDate(dt.getDate()-dow);
    const sun=new Date(dt); sun.setDate(dt.getDate()+(6-dow));
    const f=x=>{ const p=n=>String(n).padStart(2,'0'); return x.getFullYear()+'-'+p(x.getMonth()+1)+'-'+p(x.getDate()); };
    return {start:f(mon), end:f(sun)};
  }
  function ovPeriodCycles(period){
    const completed=projectCycles.filter(c=>c.status==='已完成');
    if(period==='累计') return completed;
    const now=ovNow();
    if(period==='本月'){ const m=now.slice(0,7); return completed.filter(c=>datePart(c).slice(0,7)===m); }
    const wk=ovWeekRange(now);
    return completed.filter(c=>{ const dp=datePart(c); return dp>=wk.start && dp<=wk.end; });
  }
  function ovInterruptSum(cs){ let s=0; cs.forEach(c=>{ const ex=cycleExec(c); if(!ex)return; ex.mains.forEach(m=>m.subs.forEach(sub=>s+=sub.interrupt)); }); return Math.round(s*10)/10; }
  function ovLowEffCount(cs){ let n=0; cs.forEach(c=>{ const ex=cycleExec(c); if(!ex)return; ex.mains.forEach(m=>m.subs.forEach(sub=>{ if(sub.status==='done' && sub.effective>(sub.hours||0)+0.5) n++; })); }); return n; }
  function ovInterruptStats(cs){
    const map={};
    cs.forEach(c=>{ const ex=cycleExec(c); if(!ex)return; ex.mains.forEach(m=>m.subs.forEach(sub=>sub.interrupts.forEach(it=>{
      const k=it.code||(it.cat+'/'+it.reason);
      if(!map[k]) map[k]={code:k,cat:it.cat,reason:it.reason,count:0,minutes:0,cycles:{}};
      const o=map[k]; o.count++; o.minutes+=it.minutes; o.cycles[c.id]=1;
    }))); });
    return Object.values(map).map(o=>({...o,cycleCount:Object.keys(o.cycles).length})).sort((a,b)=>b.minutes-a.minutes);
  }
  function ovLowEffStats(cs){
    const map={};
    cs.forEach(c=>{ const ex=cycleExec(c); if(!ex)return; ex.mains.forEach(m=>m.subs.forEach(sub=>{
      if(sub.status!=='done') return; const std=sub.hours||0;
      if(sub.effective>std+0.5){ const k=m.name+'|'+sub.name;
        if(!map[k]) map[k]={main:m.name,sub:sub.name,count:0,h:0,cycles:{}};
        const o=map[k]; o.count++; o.h+=Math.max(0,sub.effective-std); o.cycles[c.id]=1;
      }
    })); });
    return Object.values(map).map(o=>({...o,cycleCount:Object.keys(o.cycles).length,h:Math.round(o.h*10)/10})).sort((a,b)=>b.h-a.h);
  }
  function ovKpi(k){ return `<div class="ov-kpi"><div class="ov-kpi-label">${k.label}</div><div class="ov-kpi-value">${k.value}<small>${k.unit}</small></div><div class="ov-kpi-foot ${k.trend}">${k.foot}</div></div>`; }
  function ovKpisHtml(period){
    const cs=ovPeriodCycles(period); const month=ovNow().slice(0,7);
    if(period==='本月'){
      const inProg=faces.filter(f=>f.projectId===state.currentProjectId && f.status==='施工中').length;
      const plan=monthlyPlans.filter(x=>x.month===month && faces.find(f=>f.id===x.faceId && f.projectId===state.currentProjectId && f.status==='施工中')).reduce((a,x)=>a+(x.plan||0),0);
      const actual=cs.reduce((a,c)=>a+(c.actualAdvance||0),0);
      const rate= plan? Math.round(actual/plan*1000)/10 : 0;
      return [
        {label:'在建掌子面',value:inProg,unit:'个',foot:'当前正在施工',trend:'up'},
        {label:'月计划进尺',value:fmt1(plan),unit:'m',foot:'来自月度计划',trend:''},
        {label:'本月实际进尺',value:fmt1(actual),unit:'m',foot:'已完成循环累计',trend:''},
        {label:'计划完成率',value:rate,unit:'%',foot:'实际 ÷ 计划',trend:rate>=100?'up':'down'},
        {label:'本月完成循环',value:cs.length,unit:'个',foot:'仅已完成循环',trend:'up'}
      ].map(ovKpi).join('');
    }
    if(period==='本周'){
      const avgDur= cs.length? cs.reduce((a,c)=>a+(c.actualDuration||0),0)/cs.length : 0;
      return [
        {label:'本周实际进尺',value:fmt1(cs.reduce((a,c)=>a+(c.actualAdvance||0),0)),unit:'m',foot:'已完成循环累计',trend:''},
        {label:'本周完成循环',value:cs.length,unit:'个',foot:'仅已完成循环',trend:'up'},
        {label:'平均循环时长',value:avgDur.toFixed(1),unit:'h',foot:'已完成循环均值',trend:''},
        {label:'本周累计中断时长',value:ovInterruptSum(cs).toFixed(1),unit:'h',foot:'损失施工时间',trend:'down'},
        {label:'本周低效率工序次数',value:ovLowEffCount(cs),unit:'次',foot:'有效施工超标准',trend:'down'}
      ].map(ovKpi).join('');
    }
    const contract=faces.filter(f=>f.projectId===state.currentProjectId).reduce((a,f)=>a+(f.contractLength||0),0);
    const cum=faces.filter(f=>f.projectId===state.currentProjectId).reduce((a,f)=>a+(f.advance||0),0);
    const remain=Math.round((contract-cum)*10)/10;
    const avgDur= cs.length? cs.reduce((a,c)=>a+(c.actualDuration||0),0)/cs.length : 0;
    return [
      {label:'掌子面数量',value:faces.filter(f=>f.projectId===state.currentProjectId).length,unit:'个',foot:'当前项目',trend:'up'},
      {label:'累计实际进尺',value:fmt1(cum),unit:'m',foot:'已完成循环汇总',trend:'up'},
      {label:'剩余进尺',value:fmt1(remain),unit:'m',foot:'承揽总长 − 累计完成',trend:''},
      {label:'累计完成循环',value:cs.length,unit:'个',foot:'仅已完成循环',trend:'up'},
      {label:'平均循环时长',value:avgDur.toFixed(1),unit:'h',foot:'全部已完成循环',trend:''}
    ].map(ovKpi).join('');
  }
  function ovFaceProgressCard(period){
    const month=ovNow().slice(0,7);
    const fw=faces.filter(f=>f.projectId===state.currentProjectId && f.status==='施工中');
    const maxPlan=Math.max(1,...fw.map(f=>{ const mp=monthlyPlans.find(x=>x.faceId===f.id&&x.month===month); return period==='累计'?(f.contractLength||0):(mp?mp.plan:0); }));
    const rows=fw.map(f=>{
      const mp=monthlyPlans.find(x=>x.faceId===f.id&&x.month===month);
      let plan,act,rate,noPlan=false;
      if(period==='累计'){ plan=f.contractLength||0; act=f.advance||0; rate= plan? Math.round(act/plan*1000)/10 : 0; }
      else { plan=mp?mp.plan:0; noPlan=!mp; act=ovPeriodCycles(period).filter(c=>c.faceId===f.id).reduce((a,c)=>a+(c.actualAdvance||0),0); rate= plan? Math.round(act/plan*1000)/10 : null; }
      return {id:f.id,name:f.name,plan,act,rate,rateStr: rate==null?'--':rate+'%',noPlan,planPct:Math.min(100,plan/maxPlan*100),actPct:Math.min(100,act/maxPlan*100)};
    });
    return `<div class="ov-card"><div class="ov-card-head"><div><div class="ov-card-title">掌子面进尺完成情况</div><div class="ov-card-sub">${period==='累计'?'累计实际进尺 vs 承揽长度':'本月实际进尺 vs 月计划'}</div></div></div>
      <div class="ov-face-list">${rows.map(r=>`<div class="ov-face-row">
        <div class="ov-face-top"><button class="ov-face-name" data-action="ov-drill-face" data-face="${r.id}">${r.name}</button><span class="ov-face-rate ${r.rate!=null&&r.rate>=100?'over100':''}">${r.rateStr}</span></div>
        <div class="ov-bars">
          <div class="ov-bar-line"><span class="ov-bar-label">计划</span><div class="ov-bar-track"><div class="ov-bar plan" style="width:${r.planPct}%"></div></div><span class="ov-bar-val">${fmt1(r.plan)}m</span></div>
          <div class="ov-bar-line"><span class="ov-bar-label">实际</span><div class="ov-bar-track"><div class="ov-bar act ${r.noPlan?'noplan':''}" style="width:${r.actPct}%"></div></div><span class="ov-bar-val">${fmt1(r.act)}m</span></div>
        </div>
        ${r.noPlan?'<div class="ov-tip">本月未配置月度计划</div>':''}
      </div>`).join('')}</div></div>`;
  }
  function ovRunningCard(){
    const running=projectCycles.filter(c=>c.status==='写实中');
    return `<div class="ov-card"><div class="ov-card-head"><div><div class="ov-card-title">当前循环</div><div class="ov-card-sub">写实中循环 · 仅展示现场正在施工</div></div></div>
      ${running.length?`<table class="ov-table"><thead><tr><th>掌子面</th><th>当前循环</th><th>当前主工序 / 子工序</th><th>已执行</th><th>状态</th></tr></thead><tbody>
        ${running.map(c=>{ const ex=cycleExec(c); const f=faces.find(x=>x.id===c.faceId); const cur=ex&&ex.totals.active?ex.totals.active.name:'—'; const el=c.startTime?Math.max(0,diffH(c.startTime,nowStr())):0;
          return `<tr><td>${f?f.name:'—'}</td><td><button class="loop-link" data-action="ov-drill-cycle" data-cid="${c.id}"><span class="loop-main">${c.loopNo}</span></button></td><td>${cur}</td><td>${fmtH(el)}</td><td><span class="tag blue">写实中</span></td></tr>`; }).join('')}
      </tbody></table>`:`<div class="ov-empty">当前暂无写实中的施工循环</div>`}</div>`;
  }
  function ovTrend(period, faceFilter){
    let list=ovPeriodCycles(period);
    if(faceFilter!=='全部') list=list.filter(c=>c.faceId===faceFilter);
    list=list.slice().sort((a,b)=>datePart(a).localeCompare(datePart(b))||loopNum(a)-loopNum(b)).slice(-15);
    return {labels:list.map(c=>c.loopNo), std:list.map(c=>c.standardDuration||0), act:list.map(c=>(c.actualDuration||0))};
  }
  function ovLineChart(p){
    if(!p.labels||p.labels.length<2) return `<div class="ov-empty">暂无足够已完成施工循环数据</div>`;
    const W=620,H=240,padL=34,padR=12,padT=14,padB=30;
    const all=p.std.concat(p.act); let mn=Math.min(...all), mx=Math.max(...all);
    mn=Math.floor(mn-2); mx=Math.ceil(mx+2); if(mx<=mn) mx=mn+1;
    const n=p.labels.length;
    const X=i=> padL+(W-padL-padR)*(n===1?0.5:i/(n-1));
    const Y=v=> padT+(H-padT-padB)*(1-(v-mn)/(mx-mn));
    const pl=arr=>arr.map((v,i)=>`${X(i).toFixed(1)},${Y(v).toFixed(1)}`).join(' ');
    const grid=[]; for(let g=0;g<=4;g++){ const v=mn+(mx-mn)*g/4; const y=Y(v); grid.push(`<line x1="${padL}" y1="${y}" x2="${W-padR}" y2="${y}" stroke="#eef2f5"/><text x="${padL-5}" y="${y+3}" text-anchor="end" fill="#9aa6b1" font-size="9">${v.toFixed(0)}</text>`); }
    const xlab=p.labels.map((l,i)=>`<text x="${X(i)}" y="${H-9}" text-anchor="middle" fill="#9aa6b1" font-size="8.5">${l.replace('循环','')}</text>`).join('');
    const dots=p.act.map((v,i)=>`<circle cx="${X(i)}" cy="${Y(v)}" r="2.6" fill="#1268c4"/>`).join('');
    return `<svg class="svg-chart" viewBox="0 0 ${W} ${H}">${grid.join('')}<polyline points="${pl(p.std)}" fill="none" stroke="#8ea0ad" stroke-width="2" stroke-dasharray="6 5"/><polyline points="${pl(p.act)}" fill="none" stroke="#1268c4" stroke-width="2.5"/>${dots}<g>${xlab}</g></svg><div class="chart-legend"><span><i class="legend-dot" style="background:#1268c4"></i>实际循环时长</span><span><i class="legend-dot" style="background:#8ea0ad"></i>标准循环时长</span></div>`;
  }
  function ovTrendCard(period){
    const t=ovTrend(period, state.ovTrendFace);
    const faceOpts=faces.filter(f=>f.projectId===state.currentProjectId);
    return `<div class="ov-card ov-card-wide"><div class="ov-card-head"><div><div class="ov-card-title">循环效率趋势</div><div class="ov-card-sub">标准循环时长 VS 实际循环时长（${state.ovTrendFace==='全部'?'项目范围':(faces.find(x=>x.id===state.ovTrendFace)||{name:''}).name}）</div></div>
      <div class="ov-trend-tools"><label>掌子面</label><select class="small-control" id="ov-trend-face">${['全部'].concat(faceOpts.map(f=>f.id)).map(id=>`<option value="${id}" ${state.ovTrendFace===id?'selected':''}>${id==='全部'?'全部掌子面':faceOpts.find(x=>x.id===id).name}</option>`).join('')}</select></div></div>
      ${ovLineChart(t)}</div>`;
  }
  function ovIntCard(period){
    const list=ovInterruptStats(ovPeriodCycles(period));
    const mode=state.ovIntRank;
    const sorted=list.slice().sort((a,b)=> mode==='duration'? b.minutes-a.minutes : b.count-a.count).slice(0,5);
    const maxV=Math.max(1,...sorted.map(x=> mode==='duration'? x.minutes : x.count));
    return `<div class="ov-card"><div class="ov-card-head"><div><div class="ov-card-title">中断原因 TOP5</div><div class="ov-card-sub">${mode==='duration'?'按累计中断时长':'按中断次数'}排序</div></div>
      <div class="ov-rank-switch"><button class="${mode==='duration'?'active':''}" data-action="ov-int-rank" data-mode="duration">按时长</button><button class="${mode==='count'?'active':''}" data-action="ov-int-rank" data-mode="count">按次数</button></div>
      <button class="table-link ov-more" data-action="ov-more-int">查看更多</button></div>
      ${sorted.length?`<div class="ov-top-list">${sorted.map((x,i)=>`<div class="ov-top-row"><span class="ov-rank-no">${i+1}</span><button class="ov-top-name" data-action="ov-drill-int" data-code="${x.code}">${x.reason}</button><span class="ov-top-meta">${x.count}次 / ${x.minutes.toFixed(1)}h</span><div class="ov-top-track"><div class="ov-top-fill" style="width:${Math.min(100,(mode==='duration'?x.minutes:x.count)/maxV*100)}%"></div></div></div>`).join('')}</div>`:`<div class="ov-empty">暂无中断数据</div>`}</div>`;
  }
  function ovLowCard(period){
    const list=ovLowEffStats(ovPeriodCycles(period));
    const mode=state.ovLowRank;
    const sorted=list.slice().sort((a,b)=> mode==='count'? b.count-a.count : b.h-a.h).slice(0,5);
    const maxV=Math.max(1,...sorted.map(x=> mode==='count'? x.count : x.h));
    return `<div class="ov-card"><div class="ov-card-head"><div><div class="ov-card-title">低效率工序 TOP5</div><div class="ov-card-sub">扣除中断后仍超标准 · ${mode==='count'?'按低效率次数':'按累计超标准时长'}</div></div>
      <div class="ov-rank-switch"><button class="${mode==='count'?'active':''}" data-action="ov-low-rank" data-mode="count">按次数</button><button class="${mode==='h'?'active':''}" data-action="ov-low-rank" data-mode="h">按时长</button></div>
      <button class="table-link ov-more" data-action="ov-more-low">查看更多</button></div>
      ${sorted.length?`<div class="ov-top-list">${sorted.map((x,i)=>`<div class="ov-top-row"><span class="ov-rank-no">${i+1}</span><button class="ov-top-name" data-action="ov-drill-low" data-main="${x.main}" data-sub="${x.sub}">${x.sub}</button><span class="ov-top-meta">${x.count}次 / ${x.h.toFixed(1)}h</span><div class="ov-top-track"><div class="ov-top-fill low" style="width:${Math.min(100,(mode==='count'?x.count:x.h)/maxV*100)}%"></div></div></div>`).join('')}</div>`:`<div class="ov-empty">暂无低效率工序</div>`}</div>`;
  }
  function ovCmpTable(period){
    const cs=ovPeriodCycles(period);
    const rows=faces.filter(f=>f.projectId===state.currentProjectId).map(f=>{
      const fcs=cs.filter(c=>c.faceId===f.id); const n=fcs.length;
      const avgDur=n?fcs.reduce((a,c)=>a+(c.actualDuration||0),0)/n:0;
      const avgAdv=n?fcs.reduce((a,c)=>a+(c.actualAdvance||0),0)/n:0;
      const over=n?fcs.filter(c=>c.actualDuration!=null&&c.actualDuration>c.standardDuration+0.5).length:0;
      let intSum=0,low=0; fcs.forEach(c=>{ const ex=cycleExec(c); if(!ex)return; ex.mains.forEach(m=>m.subs.forEach(s=>{ intSum+=s.interrupt; if(s.status==='done'&&s.effective>(s.hours||0)+0.5) low++; })); });
      const mp=monthlyPlans.find(x=>x.faceId===f.id&&x.month===ovNow().slice(0,7));
      const actP= period==='累计'? (f.advance||0) : fcs.reduce((a,c)=>a+(c.actualAdvance||0),0);
      const rate= mp&&mp.plan? Math.round(actP/mp.plan*1000)/10+'%' : '—';
      return {f,n,avgDur,avgAdv:Math.round(avgAdv*100)/100,over,intSum:Math.round(intSum*10)/10,low,rate};
    }).filter(x=>x.n>0);
    return `<div class="ov-card ov-card-wide"><div class="ov-card-head"><div><div class="ov-card-title">掌子面效率对比</div><div class="ov-card-sub">已完成循环客观指标（${period}）· 仅展示客观指标，不作责任判定</div></div></div>
      ${rows.length?`<table class="ov-table"><thead><tr><th>掌子面</th><th>完成循环</th><th>平均循环时长</th><th>平均实际进尺</th><th>超时循环</th><th>累计中断</th><th>低效率次数</th><th>月计划完成率</th><th>操作</th></tr></thead><tbody>
        ${rows.map(r=>`<tr><td>${r.f.name}</td><td>${r.n}个</td><td>${r.avgDur.toFixed(1)}h</td><td>${r.avgAdv.toFixed(2)}m</td><td>${r.over}个</td><td>${r.intSum.toFixed(1)}h</td><td>${r.low}次</td><td>${r.rate}</td><td><button class="table-link" data-action="ov-drill-face" data-face="${r.f.id}">查看循环</button></td></tr>`).join('')}
      </tbody></table>`:`<div class="ov-empty">当前周期暂无已完成施工循环</div>`}</div>`;
  }
  function ovMonthlyTrend(){
    const cur=ovNow().slice(0,7);
    const months=[...new Set(monthlyPlans.map(x=>x.month))].filter(m=>m<=cur).sort().slice(-6);
    return months.map(m=>{
      const ps=monthlyPlans.filter(x=>x.month===m);
      const plan=ps.reduce((a,x)=>a+(x.plan||0),0);
      const act= m===cur? ovPeriodCycles('本月').reduce((a,c)=>a+(c.actualAdvance||0),0) : ps.reduce((a,x)=>a+(x.actual||0),0);
      return {month:m, label:m.slice(5)+'月', plan, act:Math.round(act*10)/10};
    });
  }
  function ovBarChart(rows){
    if(!rows.length) return `<div class="ov-empty">暂无月度计划数据</div>`;
    const W=620,H=240,padL=30,padR=12,padT=14,padB=32;
    const max=Math.max(1,...rows.map(r=>Math.max(r.plan,r.act)));
    const n=rows.length; const gw=(W-padL-padR)/n; const bw=Math.min(20,gw*0.30);
    const Y=v=> padT+(H-padT-padB)*(1-v/max);
    const bars=rows.map((r,i)=>{ const cx=padL+gw*i+gw/2; const x1=cx-bw-2, x2=cx+2;
      return `<rect x="${x1.toFixed(1)}" y="${Y(r.plan).toFixed(1)}" width="${bw}" height="${(H-padB-Y(r.plan)).toFixed(1)}" fill="#b9c6d2"/><rect x="${x2.toFixed(1)}" y="${Y(r.act).toFixed(1)}" width="${bw}" height="${(H-padB-Y(r.act)).toFixed(1)}" fill="#1268c4"/><text x="${(x1+bw/2).toFixed(1)}" y="${(Y(r.plan)-3).toFixed(1)}" text-anchor="middle" fill="#9aa6b1" font-size="8">${(r.plan).toFixed(0)}</text><text x="${(x2+bw/2).toFixed(1)}" y="${(Y(r.act)-3).toFixed(1)}" text-anchor="middle" fill="#1268c4" font-size="8">${(r.act).toFixed(0)}</text><text x="${cx.toFixed(1)}" y="${H-12}" text-anchor="middle" fill="#7c8a98" font-size="9">${r.label}</text>`;
    }).join('');
    const grid=[]; for(let g=0;g<=4;g++){ const v=max*g/4; const y=Y(v); grid.push(`<line x1="${padL}" y1="${y}" x2="${W-padR}" y2="${y}" stroke="#eef2f5"/><text x="${padL-5}" y="${y+3}" text-anchor="end" fill="#9aa6b1" font-size="9">${v.toFixed(0)}</text>`); }
    return `<svg class="svg-chart" viewBox="0 0 ${W} ${H}">${grid.join('')}${bars}</svg><div class="chart-legend"><span><i class="legend-dot" style="background:#1268c4"></i>实际进尺</span><span><i class="legend-dot" style="background:#b9c6d2"></i>计划进尺</span></div>`;
  }
  function ovMonthCard(){ const m=ovMonthlyTrend(); return `<div class="ov-card ov-card-wide"><div class="ov-card-head"><div><div class="ov-card-title">月度进尺趋势</div><div class="ov-card-sub">最近 ${m.length} 个月 · 计划进尺 VS 实际进尺</div></div></div>${ovBarChart(m)}</div>`; }
  function ovInfoCard(l,v){ return `<div class="ov-info-card"><div class="ov-info-label">${l}</div><div class="ov-info-value">${v}</div></div>`; }
  function ovProjCard(){ const p=ovProjectSummary(); return `<div class="ov-card ov-card-wide"><div class="ov-card-head"><div><div class="ov-card-title">项目施工概况</div><div class="ov-card-sub">当前项目承揽与累计完成情况</div></div></div>
    <div class="ov-proj-grid">${ovInfoCard('隧道数量',p.tunnels+'座')}${ovInfoCard('掌子面数量',p.faces+'个')}${ovInfoCard('承揽总长度',fmt1(p.contract)+'m')}${ovInfoCard('累计完成进尺',fmt1(p.cum)+'m')}${ovInfoCard('剩余进尺',fmt1(p.remain)+'m')}${ovInfoCard('总体完成率',p.rate+'%')}</div></div>`; }
  function ovProjectSummary(){
    const pid=state.currentProjectId;
    const fs=faces.filter(f=>f.projectId===pid);
    const ts=tunnels.filter(t=>t.projectId===pid);
    const contract=fs.reduce((a,f)=>a+(f.contractLength||0),0);
    const cum=fs.reduce((a,f)=>a+(f.advance||0),0);
    const remain=Math.round((contract-cum)*10)/10;
    const rate= contract? Math.round(cum/contract*1000)/10 : 0;
    return {tunnels:ts.length, faces:fs.length, contract, cum, remain, rate};
  }

  function adminWorkface() {
    const curProj = projects.find(p=>p.id===state.currentProjectId);
    const kw = (state.tunnelSearch||'').trim();
    const list = tunnels.filter(t=>t.projectId===state.currentProjectId && (!kw || t.name.indexOf(kw)>=0));
    let sel = tunnels.find(t=>t.id===state.selectedTunnelId && t.projectId===state.currentProjectId);
    if (!sel) sel = list[0] || null;
    const infoRow=(l,v,ro=false)=>`<div class="info-row ${ro?'readonly':''}"><label>${l}</label><div class="info-value">${v||'—'}</div></div>`;
    return `<div class="page-toolbar"><div class="page-toolbar-left"><h2>隧道与掌子面</h2><p>维护当前工程项目下的隧道及掌子面基础资料，掌子面为工序写实最小业务单元</p></div></div>
      <div class="tw-layout">
        <div class="tw-list-panel">
          <div class="tw-list-head"><span>隧道列表</span><button class="primary-btn sm" data-action="add-tunnel">＋ 新增隧道</button></div>
          <div class="tw-search"><span class="tw-search-ic">${icons.search}</span><input class="form-control" id="tunnel-search" placeholder="搜索隧道名称" value="${state.tunnelSearch}"></div>
          <div class="tw-list">${list.length?list.map(t=>twItem(t, sel?sel.id:null)).join(''):'<div class="empty-hint">当前项目下暂无隧道</div>'}</div>
        </div>
        <div class="tw-detail-panel">${sel?renderTunnelDetail(sel,infoRow):'<div class="tw-empty"><div class="tw-empty-ic">'+icons.tunnel+'</div><p>请选择左侧隧道查看详情，或点击“新增隧道”创建</p></div>'}</div>
      </div>`;
  }

  function twItem(t, selId) {
    const count = faces.filter(f=>f.tunnelId===t.id).length;
    return `<div class="tw-item ${selId===t.id?'active':''}" data-tunnel="${t.id}">
      <div class="tw-item-top"><span class="tw-item-name">${t.name}</span><span class="tag ${statusTag(t.status)}">${t.status}</span></div>
      <div class="tw-item-sub">${count} 个掌子面</div>
    </div>`;
  }

  function renderTunnelDetail(sel, infoRow) {
    const curProj = projects.find(p=>p.id===state.currentProjectId);
    const count = faces.filter(f=>f.tunnelId===sel.id).length;
    const fl = faces.filter(f=>f.tunnelId===sel.id);
    return `<div class="tw-detail-head">
        <div class="tw-detail-titlewrap"><div class="tw-detail-title">${sel.name}</div><div class="tw-detail-sub">${sel.shortName} · 隧道基础资料</div></div>
        <div class="tw-detail-actions">
          <button class="ghost-btn" data-action="add-face">＋ 新增掌子面</button>
          <button class="ghost-btn" data-action="edit-tunnel" data-tunnel-id="${sel.id}">编辑</button>
          <button class="ghost-btn danger" data-action="delete-tunnel" data-tunnel-id="${sel.id}">删除</button>
        </div>
      </div>
      <div class="tw-info-grid">
        ${infoRow('隧道名称',sel.name)}
        ${infoRow('隧道简称',sel.shortName)}
        ${infoRow('所属项目',curProj?curProj.name:'—',true)}
        ${infoRow('隧道状态',sel.status)}
        ${infoRow('隧道长度',sel.length?sel.length+' m':'—')}
        ${infoRow('起始里程',sel.startMileage)}
        ${infoRow('终止里程',sel.endMileage)}
        ${infoRow('备注',sel.remark)}
      </div>
      <div class="tw-face-section">
        <div class="tw-face-head"><h3>掌子面（${count}）</h3><button class="ghost-btn" data-action="add-face">＋ 新增掌子面</button></div>
        ${fl.length?faceTable(fl):'<div class="empty-hint">该隧道下暂无掌子面，点击“新增掌子面”维护基础资料</div>'}
      </div>`;
  }

  function faceTable(fl) {
    const headers=['掌子面名称','施工班组','施工方式','承揽长度','开累进尺','剩余长度','当前循环','状态','操作'];
    const rows=fl.map(f=>{
      const remaining = f.contractLength - f.advance;
      return [
        `<strong>${f.name}</strong><span class="cell-sub">${f.shortName}</span>`,
        `<span>${f.team||'—'}</span><span class="cell-sub">${f.company||''}</span>`,
        f.method,
        f.contractLength+' m',
        f.advance+' m',
        remaining+' m',
        f.startLoop,
        `<span class="tag ${statusTag(f.status)}">${f.status}</span>`,
        `<div class="row-actions"><button class="table-link" data-action="view-face" data-face-id="${f.id}">查看</button><button class="table-link" data-action="edit-face" data-face-id="${f.id}">编辑</button><button class="table-link danger-link" data-action="delete-face" data-face-id="${f.id}">删除</button></div>`
      ];
    });
    return table(headers, rows);
  }

  function progressStat(l,v){ return `<div class="progress-stat"><label>${l}</label><strong>${v}</strong></div>`; }
  function configItem(name,desc,page){ return `<div class="config-item"><div class="config-item-info"><span class="config-name">${name}</span><span class="config-desc">${desc}</span></div><button class="table-link" data-admin-page="${page}">查看</button></div>`; }

  function faceDetailPanel() {
    const f = faces.find(x=>x.id===state.faceDetailId); if (!f) return '';
    const tunnel = tunnels.find(t=>t.id===f.tunnelId);
    const proj = projects.find(p=>p.id===f.projectId);
    const remaining = f.contractLength - f.advance;
    const ratio = f.contractLength ? Math.round(f.advance/f.contractLength*100) : 0;
    const kv=(l,v)=>`<div>${l}<strong>${v||'—'}</strong></div>`;
    return `<aside class="detail-panel ${state.faceDetailId?'open':''}">
      <div class="panel-head"><h3>掌子面详情</h3><button class="icon-btn" data-action="close-face-detail">×</button></div>
      <div class="panel-body">
        <div class="panel-section"><h4>${f.name}</h4><div class="detail-kv">
          ${kv('所属项目',proj?proj.name:'—')}
          ${kv('所属隧道',tunnel?tunnel.name:'—')}
          ${kv('掌子面名称',f.name)}
          ${kv('施工班组',f.team)}
          ${kv('施工公司',f.company)}
          ${kv('承揽长度',f.contractLength+' m')}
          ${kv('计划开工',f.planStart)}
          ${kv('计划结束',f.planEnd)}
          ${kv('施工方式',f.method)}
          ${kv('隧道特点',f.features&&f.features.length?f.features.join('、'):'—')}
          ${kv('当前状态',f.status)}
        </div></div>
        <div class="panel-section"><h4>施工进度</h4><div class="progress-stats">
          ${progressStat('承揽长度',f.contractLength+' m')}
          ${progressStat('开累进尺',f.advance+' m')}
          ${progressStat('完成率',ratio+'%')}
          ${progressStat('剩余长度',remaining+' m')}
        </div></div>
        <div class="panel-section"><h4>当前施工状态</h4><div class="detail-kv">
          ${kv('当前围岩级别',f.currentRock)}
          ${kv('当前循环',f.startLoop)}
          ${kv('当前循环状态',f.loopStatus)}
          ${kv('当前工序',f.currentProcess)}
        </div></div>
        <div class="panel-section"><h4>配置状态</h4><div class="config-list">
          ${configItem('工序模板','已配置：Ⅳ-3.6 工序模板','templates')}
          ${configItem('标准用时','已配置：II / III / IV / V 级','standards')}
          ${configItem('本月计划','100 m','cycles')}
          ${configItem('资源配置','人员 42 人 / 设备 11 台套','resources')}
        </div></div>
      </div>
    </aside>`;
  }

  function tunnelModal() {
    if (!state.tunnelModalOpen) return '';
    const isEdit = state.tunnelModalMode==='edit';
    const f = state.tunnelForm;
    const proj = projects.find(p=>p.id===state.currentProjectId);
    return `<section class="modal ${state.tunnelModalOpen?'open':''}" aria-modal="true">
      <div class="modal-head"><h3>${isEdit?'编辑隧道':'新增隧道'}</h3><button class="icon-btn" data-action="close-tunnel-modal">×</button></div>
      <div class="modal-body">
        <div class="form-field"><label>所属项目</label><input class="form-control" value="${proj?proj.name:'—'}" readonly></div>
        <div class="form-field"><label>隧道名称 <span class="required">*</span></label><input class="form-control" id="t-name" value="${f.name||''}" placeholder="如：红寨隧道"></div>
        <div class="form-field"><label>隧道简称 <span class="required">*</span></label><input class="form-control" id="t-short" value="${f.shortName||''}" placeholder="用于后续业务编号，如 HZ"></div>
        <div class="two-col">
          <div class="form-field"><label>隧道状态</label><select class="form-control" id="t-status">${tunnelStatusOptions.map(s=>`<option value="${s}" ${f.status===s?'selected':''}>${s}</option>`).join('')}</select></div>
          <div class="form-field"><label>隧道长度 (m)</label><input class="form-control" id="t-length" type="number" value="${f.length||''}"></div>
        </div>
        <div class="two-col">
          <div class="form-field"><label>起始里程</label><input class="form-control" id="t-start" value="${f.startMileage||''}" placeholder="如 DK180+000"></div>
          <div class="form-field"><label>终止里程</label><input class="form-control" id="t-end" value="${f.endMileage||''}" placeholder="如 DK184+900"></div>
        </div>
        <div class="form-field"><label>备注</label><textarea class="form-control" id="t-remark">${f.remark||''}</textarea></div>
      </div>
      <div class="modal-foot"><button class="secondary-btn" data-action="close-tunnel-modal">取消</button><button class="primary-btn" data-action="save-tunnel">${isEdit?'保存':'确定新增'}</button></div>
    </section>`;
  }

  function faceModal() {
    if (!state.faceModalOpen) return '';
    const isEdit = state.faceModalMode==='edit';
    const f = state.faceForm;
    const proj = projects.find(p=>p.id===state.currentProjectId);
    const tunnel = tunnels.find(t=>t.id===f.tunnelId) || tunnels.find(t=>t.id===state.selectedTunnelId);
    return `<section class="modal ${state.faceModalOpen?'open':''}" aria-modal="true">
      <div class="modal-head"><h3>${isEdit?'编辑掌子面':'新增掌子面'}</h3><button class="icon-btn" data-action="close-face-modal">×</button></div>
      <div class="modal-body">
        <div class="form-section-title">基本信息</div>
        <div class="form-field"><label>所属项目</label><input class="form-control" value="${proj?proj.name:'—'}" readonly></div>
        <div class="form-field"><label>所属隧道</label><input class="form-control" value="${tunnel?tunnel.name:'—'}" readonly></div>
        <div class="two-col">
          <div class="form-field"><label>掌子面名称 <span class="required">*</span></label><input class="form-control" id="f-name" value="${f.name||''}" placeholder="如：红寨隧道进口"></div>
          <div class="form-field"><label>掌子面简称 <span class="required">*</span></label><input class="form-control" id="f-short" value="${f.shortName||''}" placeholder="如 HZ-JK"></div>
        </div>
        <div class="two-col">
          <div class="form-field"><label>施工班组</label><input class="form-control" id="f-team" value="${f.team||''}" placeholder="选择或录入施工班组"></div>
          <div class="form-field"><label>施工公司</label><input class="form-control" id="f-company" value="${f.company||''}"></div>
        </div>
        <div class="two-col">
          <div class="form-field"><label>承揽长度 (m) <span class="required">*</span></label><input class="form-control" id="f-length" type="number" value="${f.contractLength||''}"></div>
          <div class="form-field"><label>施工状态</label><select class="form-control" id="f-status">${tunnelStatusOptions.map(s=>`<option value="${s}" ${f.status===s?'selected':''}>${s}</option>`).join('')}</select></div>
        </div>
        <div class="two-col">
          <div class="form-field"><label>计划开工日期</label><input class="form-control" id="f-pstart" type="date" value="${f.planStart||''}"></div>
          <div class="form-field"><label>计划结束日期</label><input class="form-control" id="f-pend" type="date" value="${f.planEnd||''}"></div>
        </div>
        <div class="form-section-title">施工属性</div>
        <div class="form-field"><label>施工方式</label><div class="choice-row">${faceMethodOptions.map(m=>`<button type="button" class="choice-chip ${f.method===m?'active':''}" data-action="set-method" data-method="${m}">${m}</button>`).join('')}</div></div>
        <div class="form-field"><label>隧道特点（多选）</label><div class="check-grid">${tunnelFeatureOptions.map(o=>`<button type="button" class="check-chip ${f.features&&f.features.indexOf(o)>=0?'active':''}" data-action="toggle-feature" data-feature="${o}">${o}</button>`).join('')}</div></div>
        <div class="info-strip">开累进尺、剩余长度与完成比例由循环记录自动统计，无需在此录入。</div>
      </div>
      <div class="modal-foot"><button class="secondary-btn" data-action="close-face-modal">取消</button><button class="primary-btn" data-action="save-face">${isEdit?'保存':'确定新增'}</button></div>
    </section>`;
  }

  function syncTunnelForm() {
    const f=state.tunnelForm;
    const n=$('#t-name'); if(n)f.name=n.value;
    const s=$('#t-short'); if(s)f.shortName=s.value;
    const st=$('#t-status'); if(st)f.status=st.value;
    const len=$('#t-length'); if(len)f.length=len.value?+len.value:0;
    const a=$('#t-start'); if(a)f.startMileage=a.value;
    const b=$('#t-end'); if(b)f.endMileage=b.value;
    const r=$('#t-remark'); if(r)f.remark=r.value;
  }
  function saveTunnel() {
    syncTunnelForm();
    const f=state.tunnelForm;
    if(!f.name||!f.name.trim()){showToast('请输入隧道名称');return;}
    if(!f.shortName||!f.shortName.trim()){showToast('请输入隧道简称');return;}
    if(state.tunnelModalMode==='edit'&&state.tunnelEditId){
      const o=tunnels.find(t=>t.id===state.tunnelEditId);
      if(o)Object.assign(o,{name:f.name,shortName:f.shortName,status:f.status,length:f.length,startMileage:f.startMileage,endMileage:f.endMileage,remark:f.remark||''});
      showToast('隧道已更新');
    } else {
      const id='t'+Date.now();
      tunnels.push({id,projectId:state.currentProjectId,name:f.name,shortName:f.shortName,status:f.status||'未开工',length:f.length||0,startMileage:f.startMileage||'',endMileage:f.endMileage||'',remark:f.remark||''});
      state.selectedTunnelId=id;
      showToast('隧道已新增');
    }
    state.tunnelModalOpen=false; state.tunnelForm={}; render();
  }
  function openTunnelModal(mode,id) {
    if(mode==='edit'){const o=tunnels.find(t=>t.id===id);if(!o)return;state.tunnelModalMode='edit';state.tunnelEditId=id;state.tunnelForm={name:o.name,shortName:o.shortName,status:o.status,length:o.length,startMileage:o.startMileage,endMileage:o.endMileage,remark:o.remark||''};}
    else{state.tunnelModalMode='add';state.tunnelEditId=null;state.tunnelForm={name:'',shortName:'',status:'未开工',length:0,startMileage:'',endMileage:'',remark:''};}
    state.tunnelModalOpen=true; render();
  }
  function deleteTunnel(id) {
    const t=tunnels.find(x=>x.id===id); if(!t)return;
    if(faces.some(f=>f.tunnelId===id)){showToast('当前隧道下存在掌子面，请先处理相关掌子面后再删除。');return;}
    tunnels=tunnels.filter(x=>x.id!==id);
    if(state.selectedTunnelId===id) state.selectedTunnelId=null;
    render(); showToast('隧道已删除');
  }

  function syncFaceForm() {
    const f=state.faceForm;
    const n=$('#f-name'); if(n)f.name=n.value;
    const s=$('#f-short'); if(s)f.shortName=s.value;
    const tm=$('#f-team'); if(tm)f.team=tm.value;
    const co=$('#f-company'); if(co)f.company=co.value;
    const len=$('#f-length'); if(len)f.contractLength=len.value?+len.value:0;
    const st=$('#f-status'); if(st)f.status=st.value;
    const ps=$('#f-pstart'); if(ps)f.planStart=ps.value;
    const pe=$('#f-pend'); if(pe)f.planEnd=pe.value;
  }
  function saveFace() {
    syncFaceForm();
    const f=state.faceForm;
    if(!f.name||!f.name.trim()){showToast('请输入掌子面名称');return;}
    if(!f.shortName||!f.shortName.trim()){showToast('请输入掌子面简称');return;}
    if(!f.contractLength){showToast('请输入承揽长度');return;}
    if(state.faceModalMode==='edit'&&state.faceEditId){
      const o=faces.find(x=>x.id===state.faceEditId);
      if(o)Object.assign(o,{name:f.name,shortName:f.shortName,team:f.team,company:f.company,contractLength:f.contractLength,status:f.status,planStart:f.planStart,planEnd:f.planEnd,method:f.method,features:f.features});
      showToast('掌子面已更新');
    } else {
      const id='f'+Date.now();
      faces.push({id,tunnelId:f.tunnelId,projectId:state.currentProjectId,name:f.name,shortName:f.shortName,team:f.team,company:f.company,contractLength:f.contractLength,advance:0,method:f.method,features:f.features||[],status:f.status||'未开工',startLoop:'—',loopStatus:'未开始',currentRock:'—',currentProcess:'—',planStart:f.planStart,planEnd:f.planEnd,hasBusinessData:false});
      showToast('掌子面已新增');
    }
    state.faceModalOpen=false; state.faceForm={}; render();
  }
  function openFaceModal(mode,id) {
    const tunnelId=state.selectedTunnelId;
    if(mode==='edit'){const o=faces.find(x=>x.id===id);if(!o)return;state.faceModalMode='edit';state.faceEditId=id;state.faceForm={tunnelId:o.tunnelId,name:o.name,shortName:o.shortName,team:o.team,company:o.company,contractLength:o.contractLength,status:o.status,planStart:o.planStart,planEnd:o.planEnd,method:o.method,features:o.features?o.features.slice():[]};}
    else{state.faceModalMode='add';state.faceEditId=null;state.faceForm={tunnelId,name:'',shortName:'',team:'',company:'',contractLength:0,status:'未开工',planStart:'',planEnd:'',method:'大机施工',features:[]};}
    state.faceModalOpen=true; render();
  }
  function deleteFace(id) {
    const f=faces.find(x=>x.id===id); if(!f)return;
    if(f.hasBusinessData){showToast('该掌子面已存在施工循环、工序写实等业务数据，不可删除，请调整为“已完成”或“停用”状态保留历史数据。');return;}
    faces=faces.filter(x=>x.id!==id);
    render(); showToast('掌子面已删除');
  }

  function adminTemplates() {
    const infoRow=(l,v,ro=false)=>`<div class="info-row ${ro?'readonly':''}"><label>${l}</label><div class="info-value">${v||'—'}</div></div>`;
    const list = workTemplates.filter(t=>(!state.templateSearch || t.name.indexOf(state.templateSearch)>=0) && (state.templateStatus==='全部' || t.status===state.templateStatus));
    const cur = workTemplates.find(t=>t.id===state.selectedTemplateId) || workTemplates[0];
    if(!cur) return `<div class="page-toolbar"><div class="page-toolbar-left"><h2>工序模板</h2><p>维护当前项目施工循环使用的工序模板，可引用集团标准模板后结合项目实际进行调整</p></div><div class="page-actions"><button class="secondary-btn" data-action="open-refer">引用集团模板</button><button class="primary-btn" data-action="add-template">＋ 新增模板</button></div></div><div class="tw-empty"><div class="tw-empty-ic">${icons.list}</div><p>暂无工序模板，点击“新增模板”或“引用集团模板”创建</p></div>`;
    return `<div class="page-toolbar"><div class="page-toolbar-left"><h2>工序模板</h2><p>维护当前项目施工循环使用的工序模板，可引用集团标准模板后结合项目实际进行调整</p></div><div class="page-actions"><button class="secondary-btn" data-action="open-refer">引用集团模板</button><button class="primary-btn" data-action="add-template">＋ 新增模板</button></div></div>
      <div class="template-layout">
        <div class="template-list">
          <div class="template-list-title">本项目模板</div>
          <div class="tunnel-search"><input class="form-control" id="template-search" placeholder="搜索模板名称"></div>
          <div class="table-filters" style="margin:8px 2px 6px"><select class="small-control" id="template-status"><option ${state.templateStatus==='全部'?'selected':''}>全部</option><option ${state.templateStatus==='启用'?'selected':''}>启用</option><option ${state.templateStatus==='停用'?'selected':''}>停用</option></select></div>
          ${list.map(t=>`<div class="tw-item ${t.id===cur.id?'active':''}" data-template="${t.id}">
              <div class="tw-item-top"><span class="tw-item-name">${t.name}</span><span class="tpl-status ${t.status==='启用'?'on':'off'}">${t.status}</span></div>
              <div class="tw-item-sub">${t.code} · ${t.mains.length}个主工序</div>
              <div class="tw-item-sub" style="margin-top:2px"><span class="src-tag ${(t.source||'项目自建')==='集团引用'?'ref':'own'}">${t.source||'项目自建'}</span></div>
            </div>`).join('')}
        </div>
        <div class="tw-detail-panel">
          <div class="tw-detail-head">
            <div class="tw-detail-titlewrap"><div class="tw-detail-title">${cur.name} <span class="src-tag ${(cur.source||'项目自建')==='集团引用'?'ref':'own'}">${cur.source||'项目自建'}</span> <span class="tpl-status ${cur.status==='启用'?'on':'off'}">${cur.status}</span></div><div class="tw-detail-sub">模板编码 ${cur.code} · 项目独立模板，仅在本项目管理</div></div>
            <div class="tw-detail-actions">
              <button class="secondary-btn" data-action="add-main">＋ 新增主工序</button>
              <button class="ghost-btn" data-action="edit-template">编辑</button>
              <button class="ghost-btn" data-action="toggle-template-status">${cur.status==='启用'?'停用':'启用'}</button>
              <button class="ghost-btn danger" data-action="delete-template" data-template-id="${cur.id}">删除</button>
            </div>
          </div>
          <div class="tw-info-grid">
            ${infoRow('模板名称',cur.name)}
            ${infoRow('模板编码',cur.code)}
            ${infoRow('模板来源',cur.source||'项目自建')}
            ${infoRow('来源集团模板',(cur.source||'')==='集团引用'&&cur.srcTemplateName?`<button class="table-link src-link" data-action="preview-src" data-src-id="${cur.srcTemplateId}">${cur.srcTemplateName}</button>`:'—')}
            ${infoRow('适用说明',cur.applicable)}
            ${infoRow('模板状态',cur.status)}
            ${infoRow('创建时间',cur.createdAt||'—')}
            ${infoRow('最近更新时间',cur.updatedAt||'—')}
            ${infoRow('备注',cur.remark,true)}
          </div>
          <div class="tw-face-section">
            <div class="tw-face-head"><h3>工序配置（${cur.mains.length}）</h3></div>
            ${cur.mains.length?cur.mains.map((m,i)=>mainProcessCard(m,i,cur.mains.length)).join(''):'<div class="tw-empty"><div class="tw-empty-ic">'+icons.list+'</div><p>暂无主工序，点击“＋ 新增主工序”开始配置</p></div>'}
          </div>
          ${templateUsage(cur)}
          ${templateNote()}
        </div>
      </div>`;
  }

  function mainProcessCard(m,i,total) {
    return `<div class="mp-card">
      <div class="mp-head"><span class="mp-index">${String(i+1).padStart(2,'0')}</span><span class="mp-name">${m.name}</span>
        <div class="mp-tools">
          <button class="table-link" data-action="edit-main" data-mp="${m.id}">编辑</button>
          <button class="table-link" data-action="move-main" data-dir="up" data-mp="${m.id}" ${i===0?'disabled':''}>上移</button>
          <button class="table-link" data-action="move-main" data-dir="down" data-mp="${m.id}" ${i===total-1?'disabled':''}>下移</button>
          <button class="table-link danger-link" data-action="delete-main" data-mp="${m.id}">删除</button>
        </div>
      </div>
      <div class="mp-subs">
        ${m.subs.map((s,j)=>`<div class="sub-line"><span class="sub-index">${String(j+1).padStart(2,'0')}</span><span class="sub-tag">${s.name}</span>${s.custom?'<span class="sub-custom">自定义</span>':''}
          <span class="sub-move"><button class="icon-btn sm" data-action="move-sub" data-dir="up" data-mp="${m.id}" data-sub="${s.name}" ${j===0?'disabled':''}>↑</button><button class="icon-btn sm" data-action="move-sub" data-dir="down" data-mp="${m.id}" data-sub="${s.name}" ${j===m.subs.length-1?'disabled':''}>↓</button></span></div>`).join('')}
      </div>
    </div>`;
  }

  function templateUsage(t) {
    const plans=standardPlans.filter(p=>p.templateId===t.id);
    const pendingPlans=plans.filter(p=>planEffStatus(p)==='待完善');
    const faces=(t.usedBy&&t.usedBy.length)?t.usedBy:[];
    const faceHtml=faces.length?`<div class="tpl-usage-list">${faces.map(n=>`<span class="usage-chip">${n}</span>`).join('')}<button class="table-link" style="margin-left:auto" data-action="noop">查看全部</button></div>`:'<div class="tpl-usage-empty">暂无掌子面关联此模板</div>';
    return `<div class="tpl-usage">
      <div class="tpl-usage-title">模板使用情况</div>
      <div class="tpl-usage-block"><div class="tpl-usage-subtitle">关联掌子面 · ${faces.length}个</div>${faceHtml}</div>
      <div class="tpl-usage-block"><div class="tpl-usage-subtitle">标准用时方案 · ${plans.length}套${pendingPlans.length?` <span class="std-warn">其中待完善 ${pendingPlans.length}套</span>`:''}</div>
        ${plans.length?`<div class="tpl-usage-list">${plans.map(p=>`<span class="usage-chip">${p.rock}/${p.advance}m <i style="font-style:normal;color:#9aa3ad">${planEffStatus(p)}</i></span>`).join('')}</div>`:'<div class="tpl-usage-empty">暂无标准用时方案</div>'}
      </div>
    </div>`;
  }

  function templateNote() {
    return `<div class="tpl-help"><div class="tpl-help-title">工序模板说明</div><ul>
      <li>本页面维护当前项目自己的工序模板。</li>
      <li>项目可自行新增模板，也可引用集团标准模板。</li>
      <li>集团模板引用后生成项目独立副本，可根据项目实际自由调整。</li>
      <li>工序结构发生新增或删除后，关联标准用时可能进入「待完善」状态。</li>
      <li>标准用时完善前，不允许新的施工循环使用最新模板。</li>
      <li>正在执行和已经完成的施工循环均使用自身快照，不受模板后续修改影响。</li>
    </ul></div>`;
  }
  function toggleTemplateStatus() {
    const cur=workTemplates.find(t=>t.id===state.selectedTemplateId); if(!cur)return;
    const stopping = cur.status==='启用';
    cur.status = stopping?'停用':'启用';
    render(); showToast(stopping?'已停用。仅限制后续新循环使用，不影响正在执行的循环与已完成历史数据。':'已启用');
  }

  function templateModal() {
    if(!state.templateModalOpen) return '';
    const f=state.templateForm; const isEdit=state.templateModalMode==='edit';
    const opts=['启用','停用'].map(s=>`<option value="${s}" ${f.status===s?'selected':''}>${s}</option>`).join('');
    return `<section class="modal ${state.templateModalOpen?'open':''}" aria-modal="true">
      <div class="modal-head"><h3>${isEdit?'编辑模板':'新增模板'}</h3><button class="icon-btn" data-action="close-template-modal">×</button></div>
      <div class="modal-body">
        <div class="form-field"><label>模板名称 <span class="required">*</span></label><input class="form-control" id="tpl-name" value="${f.name||''}" placeholder="如：IV级标准钻爆模板"></div>
        <div class="two-col">
          <div class="form-field"><label>模板编码 <span class="required">*</span></label><input class="form-control" id="tpl-code" value="${f.code||''}" placeholder="如 MB-IV-DB"></div>
          <div class="form-field"><label>模板状态</label><select class="form-control" id="tpl-status">${opts}</select></div>
        </div>
        <div class="form-field"><label>适用说明</label><input class="form-control" id="tpl-applicable" value="${f.applicable||''}" placeholder="如：适用于IV级围岩钻爆法常规循环"></div>
        <div class="form-field"><label>备注</label><input class="form-control" id="tpl-remark" value="${f.remark||''}"></div>
        <div class="info-strip">模板创建后再在右侧配置主工序与子工序；同一模板可被多个掌子面复用。</div>
      </div>
      <div class="modal-foot"><button class="secondary-btn" data-action="close-template-modal">取消</button><button class="primary-btn" data-action="save-template">${isEdit?'保存':'确定新增'}</button></div>
    </section>`;
  }

  function mainProcessModal() {
    if(!state.mainProcessModalOpen) return '';
    const form=state.mpForm;
    const cur=workTemplates.find(t=>t.id===state.selectedTemplateId);
    const addedKeys = cur.mains.filter(m=>m.id!==state.mpEditId).map(m=>m.name);
    const subs = STD_SUBS[form.mainKey]||[];
    return `<section class="modal ${state.mainProcessModalOpen?'open':''}" aria-modal="true">
      <div class="modal-head"><h3>${state.mpEditId?'编辑主工序':'新增主工序'}</h3><button class="icon-btn" data-action="close-main-modal">×</button></div>
      <div class="modal-body">
        <div class="form-section-title">选择主工序</div>
        <div class="choice-row">${STD_MAIN.map(k=>`<button type="button" class="choice-chip ${form.mainKey===k?'active':''}" ${addedKeys.indexOf(k)>=0&&form.mainKey!==k?'disabled':''} data-action="set-mp-key" data-key="${k}">${k}${addedKeys.indexOf(k)>=0&&form.mainKey!==k?'（已添加）':''}</button>`).join('')}</div>
        ${form.mainKey?`
        <div class="form-section-title">${form.mainKey==='其他'?'选择 / 新增辅助工序':'选择子工序'}</div>
        <div class="check-grid">${subs.map(s=>`<button type="button" class="check-chip ${form.subs.indexOf(s)>=0?'active':''}" data-action="toggle-sub" data-sub="${s}">${s}</button>`).join('')}</div>
        <div class="form-section-title">自定义子工序</div>
        <div class="custom-sub-add">
          <input class="form-control" id="custom-sub-name" placeholder="子工序名称">
          <input class="form-control" id="custom-sub-remark" placeholder="备注（选填）">
          <button class="secondary-btn" data-action="add-custom-sub">＋ 添加</button>
        </div>
        ${form.customSubs.length?`<div class="check-grid" style="margin-top:8px">${form.customSubs.map((c,ci)=>`<span class="check-chip active">${c.name}<button type="button" class="chip-x" data-action="remove-custom-sub" data-ci="${ci}">×</button></span>`).join('')}</div>`:''}
        <div class="info-strip">同一主工序下标准子工序按实际模板勾选，不要求全部启用；自定义子工序同样支持排序。</div>
        `:''}
      </div>
      <div class="modal-foot"><button class="secondary-btn" data-action="close-main-modal">取消</button><button class="primary-btn" data-action="save-main">确定</button></div>
    </section>`;
  }

  function syncTemplateForm() {
    const f=state.templateForm;
    const n=$('#tpl-name'); if(n)f.name=n.value;
    const c=$('#tpl-code'); if(c)f.code=c.value;
    const a=$('#tpl-applicable'); if(a)f.applicable=a.value;
    const s=$('#tpl-status'); if(s)f.status=s.value;
    const r=$('#tpl-remark'); if(r)f.remark=r.value;
  }
  function openTemplateModal(mode,id) {
    if(mode==='edit'){const o=workTemplates.find(t=>t.id===id);if(!o)return;state.templateModalMode='edit';state.templateEditId=id;state.templateForm={name:o.name,code:o.code,applicable:o.applicable,status:o.status,remark:o.remark||''};if(o.usedBy&&o.usedBy.length)setTimeout(()=>showToast('当前模板已被'+o.usedBy.length+'个掌子面引用，本次修改仅影响后续新建循环，不修改已生成的历史循环工序。'),60);}
    else{state.templateModalMode='add';state.templateEditId=null;state.templateForm={name:'',code:'',applicable:'',status:'启用',remark:''};}
    state.templateModalOpen=true; render();
  }
  function saveTemplate() {
    syncTemplateForm();
    const f=state.templateForm;
    if(!f.name||!f.name.trim()){showToast('请输入模板名称');return;}
    if(!f.code||!f.code.trim()){showToast('请输入模板编码');return;}
    if(state.templateModalMode==='edit'&&state.templateEditId){
      const o=workTemplates.find(t=>t.id===state.templateEditId);
      if(o)Object.assign(o,{name:f.name,code:f.code,applicable:f.applicable,status:f.status,remark:f.remark||''});
      showToast(o&&o.usedBy&&o.usedBy.length?'模板已更新（已引用模板仅影响后续循环）':'模板已更新');
    } else {
      const id='tp'+Date.now();
      workTemplates.push({id,name:f.name,code:f.code,source:'项目自建',srcTemplateId:null,srcTemplateName:'',createdAt:new Date().toISOString().slice(0,10),applicable:f.applicable||'',status:f.status||'启用',remark:f.remark||'',usedBy:[],mains:[]});
      state.selectedTemplateId=id;
      showToast('模板已新增，请在右侧配置主工序与子工序');
    }
    state.templateModalOpen=false; state.templateForm={}; render();
  }
  function deleteTemplate(id) {
    const t=workTemplates.find(x=>x.id===id); if(!t)return;
    const reasons=[];
    if(t.usedBy&&t.usedBy.length) reasons.push('掌子面使用');
    if(standardPlans.some(p=>p.templateId===id)) reasons.push('标准用时配置');
    if(t.hasCycles) reasons.push('历史施工循环');
    if(t.hasRunningCycles) reasons.push('正在执行的施工循环');
    if(reasons.length){showToast('当前模板已产生业务引用，无法删除，可将模板设置为停用。');return;}
    workTemplates=workTemplates.filter(x=>x.id!==id);
    if(state.selectedTemplateId===id) state.selectedTemplateId = workTemplates[0]?workTemplates[0].id:null;
    render(); showToast('模板已删除');
  }
  function openMainProcessModal(mode,mpId) {
    if(mode==='edit'){const cur=workTemplates.find(t=>t.id===state.selectedTemplateId);const m=cur.mains.find(x=>x.id===mpId);if(!m)return;state.mpEditId=mpId;state.mpForm={mainKey:m.name,subs:m.subs.filter(s=>!s.custom).map(s=>s.name),customSubs:m.subs.filter(s=>s.custom).map(s=>({name:s.name,remark:s.remark||''}))};}
    else{state.mpEditId=null;state.mpForm={mainKey:'',subs:[],customSubs:[]};}
    state.mainProcessModalOpen=true; render();
  }
  function saveMainProcess() {
    const form=state.mpForm;
    if(!form.mainKey){showToast('请选择主工序');return;}
    if(!form.subs.length && !form.customSubs.length){showToast('请至少选择一个子工序');return;}
    const affected=standardPlans.filter(p=>p.templateId===state.selectedTemplateId);
    if(affected.length){
      const list=affected.map(p=>`<div style="background:#fff6e8;color:#b06a00;border-radius:6px;padding:5px 9px;margin-bottom:4px;font-size:11px;font-weight:700">${p.rock} / ${p.advance}m</div>`).join('');
      askConfirm('工序模板变更确认','当前模板已关联 <strong>'+affected.length+'</strong> 套标准用时方案。本次工序结构调整后，相关标准用时方案将自动标记为「待完善」，需完成标准用时配置后才能供新的施工循环使用。正在执行及已完成的施工循环不受影响。<div style="margin:12px 0 6px;font-size:11px;font-weight:900;color:#173b67">关联标准用时方案：'+affected.length+'套</div>'+list,()=>doSaveMain(form));
    }
    else doSaveMain(form);
  }
  function doSaveMain(form) {
    const subs = form.subs.map(n=>({name:n})).concat(form.customSubs.map(c=>({name:c.name,custom:true,remark:c.remark||''})));
    const cur=workTemplates.find(t=>t.id===state.selectedTemplateId);
    if(state.mpEditId){
      const m=cur.mains.find(x=>x.id===state.mpEditId);
      if(m){m.name=form.mainKey;m.subs=subs;}
      showToast('主工序已更新');
    } else {
      cur.mains.push({id:'m'+Date.now(),name:form.mainKey,subs});
      showToast('主工序已新增');
    }
    state.mainProcessModalOpen=false; state.mpForm={mainKey:'',subs:[],customSubs:[]}; render();
  }
  function deleteMainProcess(mpId) {
    const affected=standardPlans.filter(p=>p.templateId===state.selectedTemplateId);
    if(affected.length){
      const list=affected.map(p=>`<div style="background:#fff6e8;color:#b06a00;border-radius:6px;padding:5px 9px;margin-bottom:4px;font-size:11px;font-weight:700">${p.rock} / ${p.advance}m</div>`).join('');
      askConfirm('工序模板变更确认','当前模板已关联 <strong>'+affected.length+'</strong> 套标准用时方案。本次工序结构调整后，相关标准用时方案将自动标记为「待完善」，需完成标准用时配置后才能供新的施工循环使用。正在执行及已完成的施工循环不受影响。<div style="margin:12px 0 6px;font-size:11px;font-weight:900;color:#173b67">关联标准用时方案：'+affected.length+'套</div>'+list,()=>doDeleteMain(mpId));
    }
    else doDeleteMain(mpId);
  }
  function doDeleteMain(mpId) {
    const cur=workTemplates.find(t=>t.id===state.selectedTemplateId);
    if(!cur)return;
    cur.mains=cur.mains.filter(m=>m.id!==mpId);
    render(); showToast('主工序已删除');
  }
  function moveMain(dir,mpId) {
    const cur=workTemplates.find(t=>t.id===state.selectedTemplateId); if(!cur)return;
    const i=cur.mains.findIndex(m=>m.id===mpId); if(i<0)return;
    const j=dir==='up'?i-1:i+1;
    if(j<0||j>=cur.mains.length)return;
    const arr=cur.mains; const [x]=arr.splice(i,1); arr.splice(j,0,x);
    render();
  }
  function moveSub(dir,mpId,subName) {
    const cur=workTemplates.find(t=>t.id===state.selectedTemplateId); if(!cur)return;
    const m=cur.mains.find(x=>x.id===mpId); if(!m)return;
    const i=m.subs.findIndex(s=>s.name===subName); if(i<0)return;
    const j=dir==='up'?i-1:i+1;
    if(j<0||j>=m.subs.length)return;
    const arr=m.subs; const [x]=arr.splice(i,1); arr.splice(j,0,x);
    render();
  }

  function referGroupModal() {
    if(!state.referGroupModalOpen) return '';
    const list = groupTemplates.filter(g=>(!state.referGroupSearch || g.name.indexOf(state.referGroupSearch)>=0) && (state.referGroupStatus==='全部' || g.status===state.referGroupStatus));
    return `<section class="modal ${state.referGroupModalOpen?'open':''}" aria-modal="true">
      <div class="modal-head"><h3>引用集团工序模板</h3><button class="icon-btn" data-action="close-refer">×</button></div>
      <div class="modal-body">
        <div class="refer-toolbar">
          <input class="form-control" id="refer-search" placeholder="搜索集团模板名称">
          <select class="small-control" id="refer-status"><option ${state.referGroupStatus==='全部'?'selected':''}>全部</option><option ${state.referGroupStatus==='启用'?'selected':''}>启用</option><option ${state.referGroupStatus==='停用'?'selected':''}>停用</option></select>
        </div>
        <div class="refer-list">
          ${list.length?list.map(g=>`<div class="refer-card ${state.referSelectedId===g.id?'active':''}" data-action="select-refer-group" data-refer-id="${g.id}">
            <div class="refer-card-top"><span class="refer-radio">${state.referSelectedId===g.id?'◉':'○'}</span><span class="refer-name">${g.name}</span><span class="tpl-status ${g.status==='启用'?'on':'off'}">${g.status}</span></div>
            <div class="refer-sub">编码：${g.code} · ${g.mains.length}个主工序</div>
            <div class="refer-structure">${g.mains.map(m=>m.name).join(' → ')}</div>
            <div class="refer-card-foot"><button class="table-link" data-action="preview-group" data-refer-id="${g.id}">查看详情</button></div>
          </div>`).join(''):'<div class="tw-empty"><p>无匹配的集团模板</p></div>'}
        </div>
        <div class="info-strip">仅允许单选一个集团模板。引用后将复制生成当前项目独立模板，可自行调整，不影响集团原模板。</div>
      </div>
      <div class="modal-foot"><button class="secondary-btn" data-action="close-refer">取消</button><button class="primary-btn" data-action="open-refer-confirm">确认引用</button></div>
    </section>`;
  }

  function previewGroupStructure(g) {
    return g.mains.map((m,mi)=>`<div class="gpreview-main"><span class="mp-index">${String(mi+1).padStart(2,'0')}</span><span class="gpreview-name">${m.name}</span><div class="gpreview-subs">${m.subs.map((s,si)=>`<div class="gpreview-sub"><span class="gpreview-no">${si+1}</span><span>${s.name}${s.custom?'（自定义）':''}</span></div>`).join('')}</div></div>`).join('');
  }

  function groupPreviewModal() {
    if(!state.groupPreviewOpen) return '';
    const g=groupTemplates.find(x=>x.id===state.referSelectedId); if(!g) return '';
    return `<section class="modal ${state.groupPreviewOpen?'open':''}" aria-modal="true">
      <div class="modal-head"><h3>${g.name}（只读预览）</h3><button class="icon-btn" data-action="close-group-preview">×</button></div>
      <div class="modal-body">
        <div class="gpreview-meta">编码 ${g.code} · ${g.mains.length}个主工序 · ${g.status} · 仅查看，不允许在项目管理端修改集团模板</div>
        <div class="gpreview-structure">${previewGroupStructure(g)}</div>
      </div>
      <div class="modal-foot"><button class="secondary-btn" data-action="close-group-preview">返回</button><button class="primary-btn" data-action="preview-refer-this">引用此模板</button></div>
    </section>`;
  }

  function referConfirmModal() {
    if(!state.referConfirmOpen) return '';
    const g=groupTemplates.find(x=>x.id===state.referSelectedId); if(!g) return '';
    const proj=projects.find(p=>p.id===state.currentProjectId);
    const defaultName=(proj?proj.name:'当前项目')+'标准钻爆模板';
    return `<section class="modal ${state.referConfirmOpen?'open':''}" aria-modal="true">
      <div class="modal-head"><h3>确认引用</h3><button class="icon-btn" data-action="close-refer-confirm">×</button></div>
      <div class="modal-body">
        <div class="form-field"><label>来源模板</label><input class="form-control" value="${g.name}" readonly></div>
        <div class="form-field"><label>项目模板名称 <span class="required">*</span></label><input class="form-control" id="refer-proj-name" value="${state.referProjectName||defaultName}"></div>
        <div class="info-strip">引用后将在当前项目生成一份独立模板，项目可自行调整工序结构，后续修改不会影响集团原模板。</div>
      </div>
      <div class="modal-foot"><button class="secondary-btn" data-action="close-refer-confirm">取消</button><button class="primary-btn" data-action="confirm-refer-copy">确认引用</button></div>
    </section>`;
  }

  function confirmReferCopy() {
    const g=groupTemplates.find(x=>x.id===state.referSelectedId); if(!g)return;
    const proj=projects.find(p=>p.id===state.currentProjectId);
    const projName=proj?proj.name:'当前项目';
    const refName=($('#refer-proj-name')&&$('#refer-proj-name').value.trim())||(projName+'标准钻爆模板');
    const copy=JSON.parse(JSON.stringify({name:refName,code:(proj?proj.id.toUpperCase():'PJ')+'-'+g.code,source:'集团引用',srcTemplateId:g.id,srcTemplateName:g.name,refTime:new Date().toISOString().slice(0,10),createdAt:new Date().toISOString().slice(0,10),applicable:g.applicable,status:'启用',remark:'引用自集团模板「'+g.name+'」，项目独立副本',usedBy:[],mains:g.mains}));
    workTemplates.push(Object.assign({id:'tp'+Date.now()},copy));
    state.selectedTemplateId=workTemplates[workTemplates.length-1].id;
    state.referConfirmOpen=false; state.referGroupModalOpen=false; state.groupPreviewOpen=false; state.referSelectedId=null;
    render();
    setTimeout(()=>showToast('已引用集团模板并生成项目独立模板「'+refName+'」，可在此基础上自由调整工序'),60);
  }

  let pendingConfirm = null;
  function askConfirm(title, msg, cb) { state.confirmOpen=true; state.confirmTitle=title; state.confirmMsg=msg; pendingConfirm=cb; render(); }
  function confirmModal() {
    if(!state.confirmOpen) return '';
    return `<section class="modal ${state.confirmOpen?'open':''}" aria-modal="true">
      <div class="modal-head"><h3>${state.confirmTitle||'提示'}</h3><button class="icon-btn" data-action="confirm-cancel">×</button></div>
      <div class="modal-body"><div class="confirm-msg">${state.confirmMsg||''}</div></div>
      <div class="modal-foot"><button class="secondary-btn" data-action="confirm-cancel">取消</button><button class="primary-btn" data-action="confirm-ok">确认修改</button></div>
    </section>`;
  }
  function stdStructureDiff(p) {
    const tpl=workTemplates.find(t=>t.id===p.templateId);
    const added=[], removed=[];
    if(tpl){
      const d=p.durations||{};
      tpl.mains.forEach(m=>{
        const om=d[m.id]||{};
        m.subs.forEach(s=>{ if(om[s.name]==null) added.push({main:m.name,name:s.name}); });
        Object.keys(om).forEach(name=>{ if(!m.subs.some(s=>s.name===name)) removed.push({main:m.name,name}); });
      });
      Object.keys(d).forEach(mid=>{ if(!tpl.mains.some(m=>m.id===mid)){ Object.keys(d[mid]).forEach(name=>removed.push({main:mid,name})); } });
    }
    return {added,removed};
  }
  function syncStdModal() {
    if(!state.syncStdModalOpen) return '';
    const p=standardPlans.find(x=>x.id===state.selectedPlanId); if(!p) return '';
    const diff=stdStructureDiff(p);
    const none=!diff.added.length&&!diff.removed.length;
    return `<section class="modal ${state.syncStdModalOpen?'open':''}" aria-modal="true">
      <div class="modal-head"><h3>同步工序结构</h3><button class="icon-btn" data-action="close-sync-std">×</button></div>
      <div class="modal-body">
        <div class="info-strip">对比当前标准用时与项目最新工序模板的差异；确认同步后，已有工序标准时长自动保留，新增工序显示「未配置」。</div>
        ${none?`<div class="std-sync-none">当前工序结构与模板一致，无需同步。</div>`:`
        ${diff.added.length?`<div class="std-sync-group"><div class="std-sync-group-title">新增工序</div>${diff.added.map(x=>`<div class="std-sync-row add">＋ ${x.main} / ${x.name}</div>`).join('')}</div>`:''}
        ${diff.removed.length?`<div class="std-sync-group"><div class="std-sync-group-title">删除工序</div>${diff.removed.map(x=>`<div class="std-sync-row del">－ ${x.main} / ${x.name}</div>`).join('')}</div>`:''}
        `}
      </div>
      <div class="modal-foot"><button class="secondary-btn" data-action="close-sync-std">取消</button><button class="primary-btn" data-action="confirm-sync-std">确认同步</button></div>
    </section>`;
  }
  function confirmSyncStd() {
    const p=standardPlans.find(x=>x.id===state.selectedPlanId); if(!p)return;
    const tpl=workTemplates.find(t=>t.id===p.templateId); if(!tpl){showToast('工序模板不存在');return;}
    const old=p.durations||{};
    const nd={};
    tpl.mains.forEach(m=>{
      nd[m.id]={};
      const om=old[m.id]||{};
      m.subs.forEach((s,si)=>{
        let h=om[s.name];
        if(h==null){ const keys=Object.keys(om); if(keys.length===m.subs.length&&keys[si]) h=om[keys[si]]; }
        nd[m.id][s.name]=(h!=null)?h:null;
      });
    });
    p.durations=nd;
    p.updatedAt=new Date().toISOString().slice(0,10);
    if(p.status!=='停用') p.status = planSummary(p).missing>0?'待完善':'启用';
    state.syncStdModalOpen=false;
    render();
    showToast(planSummary(p).missing>0?'已同步工序结构，请补充新增工序标准时长':'已同步工序结构，标准用时保持有效');
  }
  function openStdEdit() {
    const p=standardPlans.find(x=>x.id===state.selectedPlanId); if(!p)return;
    state.stdEditDurations=JSON.parse(JSON.stringify(p.durations));
    state.stdEditMode=true;
    render();
  }
  function cancelStdEdit() { state.stdEditMode=false; state.stdEditDurations={}; render(); }
  function saveStdInline() {
    const p=standardPlans.find(x=>x.id===state.selectedPlanId); if(!p)return;
    const nd={};
    $$('.std-sub-input').forEach(inp=>{const m=inp.dataset.main;const v=inp.value;const num=parseFloat(v);(nd[m]=nd[m]||{})[inp.dataset.sub]=(v===''||isNaN(num))?null:num;});
    p.durations=nd;
    p.updatedAt=new Date().toISOString().slice(0,10);
    const s=planSummary(p);
    if(p.status!=='停用'){ p.status = (s.missing===0&&planRemovedCount(p)===0)?'启用':'待完善'; }
    state.stdEditMode=false; state.stdEditDurations={};
    render();
    showToast(s.missing===0?'标准用时已配置完整，保存后将恢复为启用状态':'已保存，仍有 '+s.missing+' 项标准时长待配置');
  }
  function cycleBlockModal() {
    if(!state.cycleBlockModalOpen) return '';
    return `<section class="modal ${state.cycleBlockModalOpen?'open':''}" aria-modal="true">
      <div class="modal-head"><h3>无法开始循环</h3><button class="icon-btn" data-action="close-cycle-block">×</button></div>
      <div class="modal-body"><div class="confirm-msg">${state.cycleBlockMsg||''}</div></div>
      <div class="modal-foot"><button class="secondary-btn" data-action="close-cycle-block">取消</button><button class="primary-btn" data-action="go-standard">前往标准用时</button></div>
    </section>`;
  }
  function startCycleBlock() {
    const plan=standardPlans.find(p=>p.templateId==='tp-iv-std'&&p.rock==='IV级'&&p.advance===3.6);
    if(!plan) return '当前围岩等级与标准进尺下未配置标准用时。';
    const tpl=workTemplates.find(t=>t.id===plan.templateId);
    if(!tpl||tpl.status!=='启用') return '项目工序模板未启用或不存在。';
    if(planEffStatus(plan)!=='启用') return '当前工序模板对应的 '+plan.rock+' / '+plan.advance+'m 标准用时尚未完善，请先完成标准用时配置。';
    return null;
  }

  function planSummary(p) {
    const tpl=workTemplates.find(t=>t.id===p.templateId);
    let circle=0, missing=0;
    const mains=(tpl?tpl.mains:[]).map(m=>{
      let total=0;
      const subs=(m.subs||[]).map(s=>{
        const h=p.durations&&p.durations[m.id]&&p.durations[m.id][s.name];
        if(h==null||isNaN(h)||h<0){missing++;return {name:s.name,hours:null,custom:s.custom};}
        total+=h; return {name:s.name,hours:h,custom:s.custom};
      });
      circle+=total;
      return {id:m.id,name:m.name,subs,total};
    });
    return {mains,circle,missing};
  }
  function planRemovedCount(p) {
    const tpl=workTemplates.find(t=>t.id===p.templateId); if(!tpl) return 0;
    let n=0;
    tpl.mains.forEach(m=>{
      const d=(p.durations&&p.durations[m.id])||{};
      Object.keys(d).forEach(name=>{ if(!m.subs.some(s=>s.name===name)) n++; });
    });
    Object.keys(p.durations||{}).forEach(mid=>{ if(!tpl.mains.some(m=>m.id===mid)) n+=Object.keys(p.durations[mid]).length; });
    return n;
  }
  function planEffStatus(p) {
    if(p.status==='停用') return '停用';
    if(planRemovedCount(p)>0) return '待完善';
    return planSummary(p).missing>0?'待完善':'启用';
  }
  function stdStatusTag(s) { return s==='启用'?'green':s==='待完善'?'orange':'gray'; }

  function stdPlanCard(p,cur) {
    const tpl=workTemplates.find(t=>t.id===p.templateId);
    const eff=planEffStatus(p);
    const s=planSummary(p);
    const pending=eff==='待完善';
    const remain=(pending?s.missing+planRemovedCount(p):0);
    return `<div class="tw-item ${p.id===cur?'active':''}" data-std-plan="${p.id}">
      <div class="tw-item-top"><span class="tw-item-name">${p.rock} / ${p.advance}m</span><span class="tag ${stdStatusTag(eff)}">${eff}</span></div>
      <div class="tw-item-sub">${tpl?tpl.name:'—'}</div>
      <div class="tw-item-sub" style="margin-top:2px">标准循环：${pending?'--':s.circle.toFixed(1)+'h'}</div>
      ${pending?`<div class="tw-item-sub std-warn">存在${remain}项标准时长待配置</div>`:''}
    </div>`;
  }

  function stdDetail(p) {
    const infoRow=(l,v,ro=false)=>`<div class="info-row ${ro?'readonly':''}"><label>${l}</label><div class="info-value">${v||'—'}</div></div>`;
    const tpl=workTemplates.find(t=>t.id===p.templateId);
    const eff=planEffStatus(p);
    const s=planSummary(p);
    const pending=eff==='待完善';
    const remain=s.missing+planRemovedCount(p);
    const editing=state.stdEditMode;
    return `<div class="tw-detail-head">
        <div class="tw-detail-titlewrap"><div class="tw-detail-title">${p.rock} / ${p.advance}m <span class="tag ${stdStatusTag(eff)}">${eff}</span></div><div class="tw-detail-sub">${tpl?tpl.name:'—'} · 标准用时方案</div></div>
        <div class="tw-detail-actions">
          ${editing?`<button class="ghost-btn" data-action="cancel-std-edit">取消</button><button class="primary-btn" data-action="save-std-inline">保存</button>`:`<button class="ghost-btn" data-action="edit-standard">编辑</button><button class="ghost-btn" data-action="toggle-standard">${p.status==='停用'?'启用':'停用'}</button><button class="ghost-btn danger" data-action="delete-standard" data-plan-id="${p.id}">删除</button>`}
        </div>
      </div>
      ${pending&&!editing?`<div class="std-sync-banner"><span class="std-sync-ic">⚠</span><div class="std-sync-txt">工序模板已发生变化，请同步最新工序结构并完善标准用时。完成前，该标准用时不可供新的施工循环使用。</div><button class="secondary-btn" data-action="open-sync-std">同步工序结构</button></div>`:''}
      ${pending&&!editing?`<div class="std-total-strip std-total-pending"><div class="std-total-main"><label>标准循环时长</label><strong>--</strong><span class="tag orange">待完善</span></div><div class="std-total-note">存在${remain}项标准时长未配置</div></div>`:`<div class="std-total-strip"><div class="std-total-main"><label>标准循环时长</label><strong${editing?' id="std-circle-total-inline"':''}>${s.circle.toFixed(1)}h</strong></div><div class="std-total-note">由主工序标准时长自动汇总，不允许人工修改</div></div>`}
      <div class="tw-info-grid">
        ${infoRow('工序模板',tpl?tpl.name:'—')}
        ${infoRow('围岩等级',p.rock)}
        ${infoRow('标准进尺',p.advance+' m')}
        ${infoRow('状态',eff)}
        ${infoRow('更新时间',p.updatedAt)}
        ${infoRow('备注',p.remark,true)}
      </div>
      <div class="tw-face-section">
        <div class="tw-face-head"><h3>工序标准用时${editing?' · 行内编辑中':''}</h3></div>
        ${editing?stdInlineMains(s):s.mains.map((m,mi)=>`<div class="mp-card">
          <div class="mp-head"><span class="mp-index">${String(mi+1).padStart(2,'0')}</span><span class="mp-name">${m.name}</span><span class="std-main-summary">合计：<strong>${m.subs.some(x=>x.hours==null)?'暂不可用':m.total.toFixed(1)+'h'}</strong></span></div>
          <div class="mp-subs">${m.subs.map((sub,j)=>`<div class="sub-line"><span class="sub-index">${String(j+1).padStart(2,'0')}</span><span class="sub-tag">${sub.name}</span><span class="std-dur ${sub.hours==null?'missing':''}">${sub.hours==null?'未配置':sub.hours.toFixed(1)+' h'}</span></div>`).join('')}</div>
        </div>`).join('')}
        ${!editing&&s.missing?`<div class="info-strip" style="border-left:3px solid #f59e0b;margin-top:10px">存在 ${s.missing} 道工序未配置标准时长，方案为「待完善」，新建循环时需补充并提交校验。</div>`:''}
        ${editing?`<div class="info-strip">行内编辑仅调整子工序标准时长；修改后主工序合计与标准循环时长实时更新。新增工序请填写时长，全部配置完成后保存将恢复为「启用」。</div>`:''}
      </div>`;
  }
  function stdInlineMains(s) {
    const durs=state.stdEditDurations||{};
    return s.mains.map((m,mi)=>`<div class="std-main-block">
      <div class="std-main-head"><span class="mp-index">${String(mi+1).padStart(2,'0')}</span><span class="mp-name">${m.name}</span><span class="std-main-total">主工序合计：<strong id="std-main-total-${m.id}">0.0h</strong></span></div>
      ${m.subs.map((sub,si)=>`<div class="std-sub-row"><span class="sub-index">${String(si+1).padStart(2,'0')}</span><span class="std-sub-name">${sub.name}${sub.custom?'（自定义）':''}</span><input type="number" class="form-control std-sub-input" data-main="${m.id}" data-sub="${sub.name}" value="${(durs[m.id]&&durs[m.id][sub.name]!=null)?durs[m.id][sub.name]:''}" min="0.1" step="0.1" placeholder="未配置"><span class="std-sub-unit">h</span></div>`).join('')}
    </div>`).join('');
  }

  function stdHelpNote() {
    return `<div class="tpl-help"><div class="tpl-help-title">标准用时说明</div><ul>
      <li>标准用时由“项目工序模板 + 围岩等级 + 标准进尺”共同确定。</li>
      <li>项目工序模板结构发生变化后，相关标准用时可能进入「待完善」状态。</li>
      <li>同步工序结构时，已有工序标准时长自动保留，新增工序需补充标准时长。</li>
      <li>标准用时完善并启用后，新的施工循环才能使用最新模板及标准时间。</li>
      <li>正在执行和已经完成的施工循环均使用自身快照，不受后续模板和标准用时修改影响。</li>
    </ul></div>`;
  }

  function adminStandards() {
    const cur=standardPlans.find(p=>p.id===state.selectedPlanId)||standardPlans[0];
    if(!cur) return `<div class="page-toolbar"><div class="page-toolbar-left"><h2>标准用时</h2><p>配置当前项目不同工序模板在不同围岩等级、标准进尺条件下的工序标准时长，为施工循环写实及工效分析提供基准。</p></div><button class="primary-btn" data-action="add-standard">＋ 新增标准用时</button></div><div class="tw-empty"><div class="tw-empty-ic">${icons.clock}</div><p>暂无标准用时方案，点击“＋ 新增标准用时”创建</p></div>`;
    const list = standardPlans.filter(p=>{
      const tpl=workTemplates.find(t=>t.id===p.templateId);
      if(state.stdTplFilter!=='全部' && tpl && tpl.name!==state.stdTplFilter) return false;
      if(state.stdRockFilter!=='全部' && p.rock!==state.stdRockFilter) return false;
      if(state.stdStatusFilter!=='全部' && planEffStatus(p)!==state.stdStatusFilter) return false;
      if(state.stdSearch && tpl && tpl.name.indexOf(state.stdSearch)<0 && (p.rock+'/'+p.advance).indexOf(state.stdSearch)<0) return false;
      return true;
    });
    const stdEn=standardPlans.filter(p=>planEffStatus(p)==='启用').length;
    const stdPd=standardPlans.filter(p=>planEffStatus(p)==='待完善').length;
    return `<div class="page-toolbar"><div class="page-toolbar-left"><h2>标准用时</h2><p>配置当前项目不同工序模板在不同围岩等级、标准进尺条件下的工序标准时长，为施工循环写实及工效分析提供基准。</p></div><div class="page-actions"><div class="std-top-stats"><span>方案：${standardPlans.length}</span><span class="ok">启用 ${stdEn}</span><span class="warn">待完善 ${stdPd}</span></div><button class="primary-btn" data-action="add-standard">＋ 新增标准用时</button></div></div>
      <div class="template-layout">
        <div class="template-list">
          <div class="template-list-title">标准用时方案</div>
          <div class="tunnel-search"><input class="form-control" id="std-search" placeholder="搜索模板名称 / 围岩 / 进尺"></div>
          <div class="std-filters">
            <select class="small-control" id="std-tpl"><option>全部</option>${workTemplates.map(t=>`<option ${state.stdTplFilter===t.name?'selected':''}>${t.name}</option>`).join('')}</select>
            <select class="small-control" id="std-rock"><option>全部</option>${STD_ROCKS.map(r=>`<option ${state.stdRockFilter===r?'selected':''}>${r}</option>`).join('')}</select>
            <select class="small-control" id="std-status"><option>全部</option><option ${state.stdStatusFilter==='启用'?'selected':''}>启用</option><option ${state.stdStatusFilter==='待完善'?'selected':''}>待完善</option><option ${state.stdStatusFilter==='停用'?'selected':''}>停用</option></select>
          </div>
          ${list.map(p=>stdPlanCard(p,cur.id)).join('')}
        </div>
        <div class="tw-detail-panel">${stdDetail(cur)}${stdHelpNote()}</div>
      </div>`;
  }

  function standardModal() {
    if(!state.standardModalOpen) return '';
    const f=state.standardForm; const isEdit=state.standardModalMode==='edit';
    const tpls=workTemplates.filter(t=>t.status==='启用');
    const tpl=tpls.find(t=>t.id===f.templateId);
    const rockOpts=STD_ROCKS.map(r=>`<option value="${r}" ${f.rock===r?'selected':''}>${r}</option>`).join('');
    const statusOpts=['启用','停用'].map(s=>`<option value="${s}" ${f.status===s?'selected':''}>${s}</option>`).join('');
    return `<section class="modal ${state.standardModalOpen?'open':''}" aria-modal="true">
      <div class="modal-head"><h3>${isEdit?'编辑标准用时':'新增标准用时'}</h3><button class="icon-btn" data-action="close-standard-modal">×</button></div>
      <div class="modal-body">
        <div class="form-section-title">基础条件</div>
        <div class="two-col">
          <div class="form-field"><label>工序模板 <span class="required">*</span></label><select class="form-control" id="std-template">${tpls.map(t=>`<option value="${t.id}" ${f.templateId===t.id?'selected':''}>${t.name}</option>`).join('')}</select></div>
          <div class="form-field"><label>围岩等级 <span class="required">*</span></label><select class="form-control" id="std-form-rock">${rockOpts}</select></div>
        </div>
        <div class="two-col">
          <div class="form-field"><label>标准进尺（m） <span class="required">*</span></label><input class="form-control" id="std-advance" type="number" min="0.1" step="0.1" value="${f.advance||''}" placeholder="如 3.6"></div>
          <div class="form-field"><label>状态</label><select class="form-control" id="std-form-status">${statusOpts}</select></div>
        </div>
        <div class="form-field"><label>备注</label><input class="form-control" id="std-remark" value="${f.remark||''}"></div>
        ${tpl?`<div class="form-section-title">工序标准时长（单位：小时 h）</div>
        ${tpl.mains.map((m,mi)=>{ const durs=f.durations[m.id]||{}; return `<div class="std-main-block">
          <div class="std-main-head"><span class="mp-index">${String(mi+1).padStart(2,'0')}</span><span class="mp-name">${m.name}</span><span class="std-main-total">主工序合计：<strong id="std-main-total-${m.id}">0.0h</strong></span></div>
          ${m.subs.map((s,si)=>`<div class="std-sub-row"><span class="sub-index">${String(si+1).padStart(2,'0')}</span><span class="std-sub-name">${s.name}${s.custom?'（自定义）':''}</span><input type="number" class="form-control std-sub-input" data-main="${m.id}" data-sub="${s.name}" value="${durs[s.name]!=null?durs[s.name]:''}" min="0.1" step="0.1" placeholder="未配置"><span class="std-sub-unit">h</span></div>`).join('')}
        </div>`;}).join('')}
        <div class="std-circle-total">标准循环时长：<strong id="std-circle-total">0.0h</strong></div>
        <div class="info-strip">子工序标准时长必须大于 0；主工序与标准循环时长由系统自动汇总。某道工序不适用时请在工序模板中移除，不要填 0。</div>`:`<div class="info-strip">请先选择工序模板，系统将自动加载其主工序与子工序结构。</div>`}
      </div>
      <div class="modal-foot"><button class="secondary-btn" data-action="close-standard-modal">取消</button><button class="primary-btn" data-action="save-standard">${isEdit?'保存':'确定新增'}</button></div>
    </section>`;
  }

  function openStandardModal(mode,id) {
    if(mode==='edit'){const p=standardPlans.find(x=>x.id===id);if(!p)return;state.standardModalMode='edit';state.standardEditId=id;state.standardForm={templateId:p.templateId,rock:p.rock,advance:p.advance,status:p.status,remark:p.remark||'',durations:JSON.parse(JSON.stringify(p.durations))};}
    else{let tpl=workTemplates.find(t=>t.id===state.selectedTemplateId&&t.status==='启用')||workTemplates.find(t=>t.status==='启用');state.standardModalMode='add';state.standardEditId=null;state.standardForm={templateId:tpl?tpl.id:'',rock:'IV级',advance:'',status:'启用',remark:'',durations:tpl?buildDurations(tpl,{}):{}};}
    state.standardModalOpen=true; render();
  }
  function saveStandard() {
    const f=state.standardForm;
    const tplSel=$('#std-template'); if(tplSel)f.templateId=tplSel.value;
    const rockSel=$('#std-form-rock'); if(rockSel)f.rock=rockSel.value;
    const adv=$('#std-advance'); f.advance=adv?parseFloat(adv.value):null;
    const st=$('#std-form-status'); if(st)f.status=st.value;
    const rm=$('#std-remark'); if(rm)f.remark=rm.value;
    const durations={};
    $$('.std-sub-input').forEach(inp=>{const m=inp.dataset.main;const v=inp.value;const num=parseFloat(v);(durations[m]=durations[m]||{})[inp.dataset.sub]=(v===''||isNaN(num))?null:num;});
    f.durations=durations;
    if(!f.templateId){showToast('请选择工序模板');return;}
    if(!f.rock){showToast('请选择围岩等级');return;}
    if(!f.advance||f.advance<=0){showToast('请输入标准进尺');return;}
    if(!(state.standardModalMode==='edit'&&state.standardEditId)){
      const dup=standardPlans.find(p=>p.templateId===f.templateId&&p.rock===f.rock&&p.advance===f.advance);
      if(dup){showToast('当前工序模板下已存在"'+f.rock+'围岩 / '+f.advance+'m标准进尺"的标准用时，请直接编辑已有配置。');return;}
    }
    if(state.standardModalMode==='edit'&&state.standardEditId){
      const o=standardPlans.find(p=>p.id===state.standardEditId);
      if(o)Object.assign(o,{templateId:f.templateId,rock:f.rock,advance:f.advance,status:f.status,remark:f.remark||'',durations:f.durations,updatedAt:new Date().toISOString().slice(0,10)});
      showToast('标准用时已更新');
    } else {
      standardPlans.push({id:'sp'+Date.now(),templateId:f.templateId,rock:f.rock,advance:f.advance,status:f.status||'启用',remark:f.remark||'',updatedAt:new Date().toISOString().slice(0,10),usedByCycles:false,durations:f.durations});
      state.selectedPlanId=standardPlans[standardPlans.length-1].id;
      showToast('标准用时已新增');
    }
    state.standardModalOpen=false; state.standardForm={templateId:'',rock:'IV级',advance:'',status:'启用',remark:'',durations:{}}; render();
  }
  function deleteStandard(id) {
    const p=standardPlans.find(x=>x.id===id); if(!p)return;
    if(p.usedByCycles){showToast('当前标准用时已被施工循环使用，无法删除，可将其设置为停用。');return;}
    standardPlans=standardPlans.filter(x=>x.id!==id);
    if(state.selectedPlanId===id) state.selectedPlanId = standardPlans[0]?standardPlans[0].id:null;
    render(); showToast('标准用时已删除');
  }
  function toggleStandard() {
    const p=standardPlans.find(x=>x.id===state.selectedPlanId); if(!p)return;
    p.status = p.status==='停用'?'启用':'停用';
    p.updatedAt=new Date().toISOString().slice(0,10);
    render(); showToast(p.status==='停用'?'已停用，历史数据保留，后续新循环不允许使用':'已启用');
  }
  function recalcStd() {
    const mains={}; let circle=0;
    $$('.std-sub-input').forEach(inp=>{
      const m=inp.dataset.main; const v=parseFloat(inp.value);
      mains[m]=(mains[m]||0)+(isNaN(v)||v<0?0:v);
    });
    Object.keys(mains).forEach(k=>{const el=$('#std-main-total-'+k);if(el)el.textContent=mains[k].toFixed(1)+'h';circle+=mains[k];});
    const c=$('#std-circle-total'); if(c)c.textContent=circle.toFixed(1)+'h';
    const c2=$('#std-circle-total-card'); if(c2)c2.textContent=circle.toFixed(1)+'h';
    const c3=$('#std-circle-total-inline'); if(c3)c3.textContent=circle.toFixed(1)+'h';
  }

  function stdGroupReasons(){ return groupReasons.map(r=>({id:'gs-'+r.id, catCode:r.catCode, code:r.code, name:r.name, source:'集团标准', status:r.status, sort:r.sort, remark:r.remark, used:true})); }
  function allProjectReasons(){ return stdGroupReasons().concat(reasons); }
  function reasonCatCount(catCode){ return allProjectReasons().filter(r=>r.catCode===catCode).length; }
  function reasonCatCard(c,cur){
    return `<div class="tw-item ${c.code===cur?'active':''}" data-reason-cat="${c.code}">
      <div class="tw-item-top"><span class="tw-item-name">${c.name}</span></div>
      <div class="tw-item-sub">编码 ${c.code} · ${reasonCatCount(c.code)} 个原因</div>
    </div>`;
  }
  function reasonSourceTag(s){ return s==='集团标准'?'gray':'blue'; }

  function adminReasons() {
    const cur=reasonCategories.find(c=>c.code===state.selectedReasonCat)||reasonCategories[0];
    const stdCount=stdGroupReasons().filter(r=>r.catCode===cur.code).length;
    const customCount=reasons.filter(r=>r.catCode===cur.code).length;
    const catReasons=allProjectReasons().filter(r=>r.catCode===cur.code);
    const list=catReasons.filter(r=>
      (!state.reasonSearch || r.name.indexOf(state.reasonSearch)>=0 || r.code.indexOf(state.reasonSearch)>=0) &&
      (state.reasonSourceFilter==='全部' || r.source===state.reasonSourceFilter) &&
      (state.reasonStatusFilter==='全部' || r.status===state.reasonStatusFilter)
    ).sort((a,b)=>a.sort-b.sort);
    const en=catReasons.filter(r=>r.status==='启用').length;
    return `<div class="page-toolbar"><div class="page-toolbar-left"><h2>中断原因</h2><p>统一使用集团标准中断原因，并结合项目现场实际补充项目自定义原因，为循环写实及中断分析提供统一原因口径。</p></div></div>
      <div class="template-layout">
        <div class="template-list">
          <div class="template-list-title">原因分类</div>
          ${reasonCategories.map(c=>reasonCatCard(c,cur.code)).join('')}
        </div>
        <div class="tw-detail-panel">
          <div class="tw-detail-head">
            <div class="tw-detail-titlewrap"><div class="tw-detail-title">${cur.name}（${cur.code}）</div><div class="tw-detail-sub">集团标准 ${stdCount} ｜ 项目自定义 ${customCount} ｜ 共 ${catReasons.length} 项 · 启用 ${en}</div></div>
            <div class="tw-detail-actions"><button class="primary-btn" data-action="add-reason">＋ 新增项目原因</button></div>
          </div>
          <div class="reason-filters">
            <input class="form-control" id="reason-search" placeholder="搜索原因名称 / 编码">
            <select class="small-control" id="reason-source"><option>全部</option><option ${state.reasonSourceFilter==='集团标准'?'selected':''}>集团标准</option><option ${state.reasonSourceFilter==='项目自定义'?'selected':''}>项目自定义</option></select>
            <select class="small-control" id="reason-status"><option>全部</option><option ${state.reasonStatusFilter==='启用'?'selected':''}>启用</option><option ${state.reasonStatusFilter==='停用'?'selected':''}>停用</option></select>
          </div>
          ${table(['原因编码','原因名称','来源','状态','排序','备注','操作'],list.map(r=>[
            `<strong>${r.code}</strong>`,
            r.name,
            `<span class="tag ${reasonSourceTag(r.source)}">${r.source}</span>`,
            `<span class="tag ${r.status==='启用'?'green':'gray'}">${r.status}</span>`,
            r.sort,
            r.remark||'—',
            `<div class="row-actions">${r.source==='集团标准'?`<button class="table-link" data-action="view-reason" data-reason-id="${r.id}">查看</button>`:`<button class="table-link" data-action="edit-reason" data-reason-id="${r.id}">编辑</button><button class="table-link danger-link" data-action="delete-reason" data-reason-id="${r.id}">删除</button>`}</div>`
          ]))}
          ${reasonHelpNote()}
        </div>
      </div>`;
  }
  function reasonHelpNote() {
    return `<div class="tpl-help"><div class="tpl-help-title">中断原因说明</div><ul>
      <li>中断原因一级分类采用集团统一的8类标准分类。</li>
      <li>集团标准原因由集团统一维护，项目无需引用即可直接使用。</li>
      <li>项目端不可修改或删除集团标准原因。</li>
      <li>如现场存在集团标准库中未包含的特殊原因，可在对应分类下新增项目自定义原因。</li>
      <li>项目自定义原因仅当前项目使用，不影响集团标准原因库和其他项目。</li>
      <li>已产生施工记录的项目自定义原因不能删除，可停用。</li>
      <li>集团或项目原因停用后，仅限制后续新增中断选择，不影响历史循环数据。</li>
      <li>具体中断开始时间、结束时间、中断事项等在循环写实过程中记录。</li>
    </ul></div>`;
  }

  function reasonModal() {
    if(!state.reasonModalOpen) return '';
    const f=state.reasonForm; const isEdit=state.reasonModalMode==='edit'; const viewOnly=state.reasonViewOnly;
    const cat=reasonCategories.find(c=>c.code===f.catCode)||reasonCategories[0];
    const statusOpts=['启用','停用'].map(s=>`<option value="${s}" ${f.status===s?'selected':''}>${s}</option>`).join('');
    return `<section class="modal ${state.reasonModalOpen?'open':''}" aria-modal="true">
      <div class="modal-head"><h3>${viewOnly?'查看中断原因':isEdit?'编辑项目中断原因':'新增项目中断原因'}</h3><button class="icon-btn" data-action="close-reason-modal">×</button></div>
      <div class="modal-body">
        <div class="form-field"><label>所属原因分类</label><input class="form-control" value="${cat.name}（${cat.code}）" readonly></div>
        <div class="form-field"><label>原因名称 <span class="required">*</span></label><input class="form-control" id="r-name" value="${f.name||''}" ${viewOnly?'readonly':''} placeholder="如：空压机故障"></div>
        <div class="two-col">
          <div class="form-field"><label>原因编码</label><input class="form-control" id="r-code" value="${f.code||''}" readonly></div>
          <div class="form-field"><label>状态</label><select class="form-control" id="r-status" ${viewOnly?'disabled':''}>${statusOpts}</select></div>
        </div>
        <div class="two-col">
          <div class="form-field"><label>排序</label><input class="form-control" id="r-sort" type="number" min="1" value="${f.sort||''}" ${viewOnly?'readonly':''}></div>
          <div class="form-field"><label>来源</label><input class="form-control" value="${f.source||''}" readonly></div>
        </div>
        <div class="form-field"><label>备注</label><input class="form-control" id="r-remark" value="${f.remark||''}" ${viewOnly?'readonly':''}></div>
        ${viewOnly&&f.source==='集团标准'?`<div class="info-strip">该原因为集团标准中断原因，由集团统一维护，项目端不可修改。</div>`:''}
        ${!viewOnly&&!isEdit?`<div class="info-strip">项目自定义原因编码采用 P-分类-序号 规则自动生成（如 P-GZ-001），与集团标准编码互不冲突；新增原因仅当前项目使用，不影响集团标准库。</div>`:''}
      </div>
      <div class="modal-foot">${viewOnly?`<button class="secondary-btn" data-action="close-reason-modal">关闭</button>`:`<button class="secondary-btn" data-action="close-reason-modal">取消</button><button class="primary-btn" data-action="save-reason">${isEdit?'保存':'确定新增'}</button>`}</div>
    </section>`;
  }

  function nextReasonCode(catCode){
    let max=0;
    reasons.filter(r=>r.catCode===catCode).forEach(r=>{const m=r.code.match(/^P-'+catCode+'-(\d+)$/); if(m)max=Math.max(max,parseInt(m[1],10));});
    return 'P-'+catCode+'-'+String(max+1).padStart(3,'0');
  }
  function openReasonModal(mode,id){
    if(mode==='edit'){const r=reasons.find(x=>x.id===id);if(!r)return;state.reasonModalMode='edit';state.reasonEditId=id;state.reasonViewOnly=false;state.reasonForm={catCode:r.catCode,code:r.code,name:r.name,status:r.status,sort:r.sort,remark:r.remark||'',source:r.source};}
    else if(mode==='view'){const r=allProjectReasons().find(x=>x.id===id);if(!r)return;state.reasonModalMode='view';state.reasonEditId=id;state.reasonViewOnly=true;state.reasonForm={catCode:r.catCode,code:r.code,name:r.name,status:r.status,sort:r.sort,remark:r.remark||'',source:r.source};}
    else{state.reasonModalMode='add';state.reasonEditId=null;state.reasonViewOnly=false;state.reasonForm={catCode:state.selectedReasonCat,code:nextReasonCode(state.selectedReasonCat),name:'',status:'启用',sort:reasons.filter(r=>r.catCode===state.selectedReasonCat).length+1,remark:'',source:'项目自定义'};}
    state.reasonModalOpen=true; render();
  }
  function saveReason(){
    const f=state.reasonForm;
    const n=$('#r-name'); if(n)f.name=n.value;
    const st=$('#r-status'); if(st)f.status=st.value;
    const s=$('#r-sort'); if(s)f.sort=s.value?parseInt(s.value,10):0;
    const rm=$('#r-remark'); if(rm)f.remark=rm.value;
    if(!f.name||!f.name.trim()){showToast('请输入原因名称');return;}
    let simMsg='';
    if(state.reasonModalMode==='add'){
      const stdDup=groupReasons.find(r=>r.catCode===f.catCode&&r.name===f.name);
      if(stdDup){showToast('当前集团标准原因中已存在"'+stdDup.name+'"，无需重复新增。');return;}
      const dup=reasons.find(r=>r.catCode===f.catCode&&r.name===f.name);
      if(dup){showToast('当前项目自定义原因中已存在"'+dup.name+'"，禁止重复新增。');return;}
      const sim=allProjectReasons().find(r=>r.catCode===f.catCode&&r.name!==f.name&&(r.name.indexOf(f.name)>=0||f.name.indexOf(r.name)>=0));
      if(sim) simMsg='存在相似中断原因"'+sim.code+' '+sim.name+'"，请确认是否仍需新增。';
    }
    if(state.reasonModalMode==='edit'&&state.reasonEditId){
      const o=reasons.find(r=>r.id===state.reasonEditId);
      if(o)Object.assign(o,{name:f.name,status:f.status,sort:f.sort,remark:f.remark||''});
      state.reasonModalOpen=false; state.reasonForm={}; render(); showToast('项目中断原因已更新');
    } else {
      reasons.push({id:'r'+Date.now(),catCode:f.catCode,code:f.code,name:f.name,source:'项目自定义',status:f.status||'启用',sort:f.sort||1,remark:f.remark||'',used:false});
      state.reasonModalOpen=false; state.reasonForm={}; render();
      showToast(simMsg||'项目中断原因已新增');
    }
  }
  function deleteReason(id){
    const r=reasons.find(x=>x.id===id); if(!r)return;
    if(r.source==='集团标准'){showToast('集团标准原因，项目端不得删除。');return;}
    if(r.used){showToast('当前中断原因已被施工记录使用，无法删除，可将其设置为停用。');return;}
    reasons=reasons.filter(x=>x.id!==id);
    render(); showToast('项目中断原因已删除');
  }

  /* ===================== 项目管理端 · 月度计划 ===================== */
  function currentMonthKey(){ const d=new Date(); return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0'); }
  function monthStatus(p){
    if(!p.actual||p.actual<=0) return '未开始';
    const rate=p.plan>0?p.actual/p.plan:0;
    if(rate>=1) return '已完成';
    if(p.month<currentMonthKey()) return '未达计划';
    return '进行中';
  }
  function monthRate(p){ return p.plan>0 ? (p.actual/p.plan*100) : null; }
  function rateClass(r){ if(r>=100) return 'ok'; if(r<80) return 'warn'; return ''; }
  function monthStatusTag(s){ return {未开始:'gray',进行中:'blue',已完成:'green',未达计划:'orange'}[s]||'gray'; }
  function monthlyFaceAux(faceId){
    const f=faces.find(x=>x.id===faceId); if(!f) return '';
    return `<div class="info-strip" style="font-size:11px;line-height:1.8">掌子面：${f.name}<br>承揽长度：${f.contractLength}m ｜ 开累进尺：${f.advance}m ｜ 剩余进尺：${(f.contractLength-f.advance).toFixed(1)}m<span style="color:#8492a6">（辅助信息，仅用于参考，不可修改）</span></div>`;
  }

  function adminMonthly() {
    const curMonth=state.monthlyMonth;
    let plans=monthlyPlans.filter(p=>p.month===curMonth);
    if(state.monthlyTunnel!=='全部') plans=plans.filter(p=>p.tunnelId===state.monthlyTunnel);
    if(state.monthlyFace!=='全部') plans=plans.filter(p=>p.faceId===state.monthlyFace);
    plans=plans.slice().sort((a,b)=>(a.tunnelId.localeCompare(b.tunnelId))||(a.faceId.localeCompare(b.faceId)));
    const tplPlan=plans.reduce((s,p)=>s+(p.plan||0),0);
    const tplAct=plans.reduce((s,p)=>s+(p.actual||0),0);
    const rateAll=tplPlan>0?tplAct/tplPlan*100:null;
    const faceOpts=state.monthlyTunnel==='全部'?faces:faces.filter(f=>f.tunnelId===state.monthlyTunnel);
    return `<div class="page-toolbar"><div class="page-toolbar-left"><h2>月度计划</h2><p>维护各掌子面月度计划进尺，并根据已确认施工循环自动统计实际进尺及计划完成情况。</p></div><button class="primary-btn" data-action="add-monthly">＋ 新增月度计划</button></div>
      <div class="monthly-filters">
        <div class="mf-item"><label>月份</label><select class="small-control" id="monthly-month">${MONTH_OPTIONS.map(m=>`<option value="${m}" ${state.monthlyMonth===m?'selected':''}>${m}</option>`).join('')}</select></div>
        <div class="mf-item"><label>隧道</label><select class="small-control" id="monthly-tunnel"><option>全部</option>${tunnels.map(t=>`<option value="${t.id}" ${state.monthlyTunnel===t.id?'selected':''}>${t.name}</option>`).join('')}</select></div>
        <div class="mf-item"><label>掌子面</label><select class="small-control" id="monthly-face"><option>全部</option>${faceOpts.map(f=>`<option value="${f.id}" ${state.monthlyFace===f.id?'selected':''}>${f.name}</option>`).join('')}</select></div>
      </div>
      <div class="monthly-stats">
        <div class="ms-item"><label>计划掌子面</label><strong>${plans.length}</strong></div>
        <div class="ms-item"><label>月计划总进尺</label><strong>${tplPlan.toFixed(1)}m</strong></div>
        <div class="ms-item"><label>当月实际进尺</label><strong>${tplAct.toFixed(1)}m</strong></div>
        <div class="ms-item"><label>综合完成率</label><strong class="${rateAll==null?'':rateClass(rateAll)}">${rateAll==null?'--':rateAll.toFixed(1)+'%'}</strong></div>
      </div>
      ${plans.length?table(['月份','隧道','掌子面','月计划进尺','实际进尺','完成率','状态','最近更新时间','操作'],plans.map(p=>[
        p.month,
        (tunnels.find(t=>t.id===p.tunnelId)||{}).name||'—',
        (faces.find(f=>f.id===p.faceId)||{}).name||'—',
        (p.plan||0).toFixed(1)+'m',
        (p.actual||0).toFixed(1)+'m',
        monthRate(p)==null?`<span class="tag gray">--</span>`:`<span class="rate ${rateClass(monthRate(p))}">${monthRate(p).toFixed(1)}%</span>`,
        `<span class="tag ${monthStatusTag(monthStatus(p))}">${monthStatus(p)}</span>`,
        p.updatedAt,
        `<div class="row-actions"><button class="table-link" data-action="edit-monthly" data-mp-id="${p.id}">编辑</button>${(p.actual||0)<=0?`<button class="table-link danger-link" data-action="delete-monthly" data-mp-id="${p.id}">删除</button>`:''}</div>`
      ])):`<div class="tw-empty"><div class="tw-empty-ic">${icons.clock}</div><p>当前月份暂无月度计划</p><p style="font-size:11px;color:#9aa3ad;margin-top:4px">可为当前项目各掌子面制定本月计划进尺。</p></div>`}
      ${monthlyHelpNote()}
      `;
  }
  function monthlyHelpNote() {
    return `<div class="tpl-help"><div class="tpl-help-title">月度计划说明</div><ul>
      <li>月度计划以「掌子面 + 月份」为最小管理单元。</li>
      <li>同一个掌子面每个月仅允许维护一条月度计划。</li>
      <li>月计划进尺由项目人员维护。</li>
      <li>当月实际进尺根据已确认施工循环实际进尺自动累计，不允许人工填写。</li>
      <li>计划完成率由系统自动计算。</li>
      <li>未制定月度计划不影响现场施工循环正常写实。</li>
      <li>历史月份计划调整会影响历史计划完成率，应记录操作日志。</li>
    </ul></div>`;
  }

  function monthlyModal() {
    if(!state.monthlyModalOpen) return '';
    const f=state.monthlyForm; const isEdit=state.monthlyModalMode==='edit';
    const lock = isEdit && (f.actual||0)>0;
    const faceOpts=faces.filter(x=>x.tunnelId===f.tunnelId);
    const monthOpts=MONTH_OPTIONS.map(m=>`<option value="${m}" ${f.month===m?'selected':''}>${m}</option>`).join('');
    return `<section class="modal ${state.monthlyModalOpen?'open':''}" aria-modal="true">
      <div class="modal-head"><h3>${isEdit?'编辑月度计划':'新增月度计划'}</h3><button class="icon-btn" data-action="close-monthly-modal">×</button></div>
      <div class="modal-body">
        <div class="two-col">
          <div class="form-field"><label>月份 <span class="required">*</span></label><select class="form-control" id="mp-month" ${lock?'disabled':''}>${monthOpts}</select></div>
          <div class="form-field"><label>隧道 <span class="required">*</span></label><select class="form-control" id="mp-tunnel" ${lock?'disabled':''}>${tunnels.map(t=>`<option value="${t.id}" ${f.tunnelId===t.id?'selected':''}>${t.name}</option>`).join('')}</select></div>
        </div>
        <div class="form-field"><label>掌子面 <span class="required">*</span></label><select class="form-control" id="mp-face" ${lock?'disabled':''}>${faceOpts.map(x=>`<option value="${x.id}" ${f.faceId===x.id?'selected':''}>${x.name}</option>`).join('')}</select></div>
        ${monthlyFaceAux(f.faceId)}
        <div class="two-col">
          <div class="form-field"><label>月计划进尺（m） <span class="required">*</span></label><input class="form-control" id="mp-plan" type="number" min="0.1" step="0.1" value="${f.plan||''}" placeholder="如 120"></div>
          <div class="form-field"><label>当月实际进尺</label><input class="form-control" value="${(f.actual||0).toFixed(1)}m" readonly><small style="color:#8492a6;font-size:10px">由施工循环自动统计，不可人工填写</small></div>
        </div>
        <div class="form-field"><label>备注</label><input class="form-control" id="mp-remark" value="${f.remark||''}"></div>
        ${lock?`<div class="info-strip">该计划已产生实际进尺，月份/隧道/掌子面已锁定，仅可调整月计划进尺与备注。</div>`:''}
      </div>
      <div class="modal-foot"><button class="secondary-btn" data-action="close-monthly-modal">取消</button><button class="primary-btn" data-action="save-monthly">${isEdit?'保存':'确定新增'}</button></div>
    </section>`;
  }

  function openMonthlyModal(mode,id){
    if(mode==='edit'){const p=monthlyPlans.find(x=>x.id===id);if(!p)return;state.monthlyModalMode='edit';state.monthlyEditId=id;state.monthlyForm={month:p.month,tunnelId:p.tunnelId,faceId:p.faceId,plan:p.plan,actual:p.actual||0,remark:p.remark||''};}
    else{state.monthlyModalMode='add';state.monthlyEditId=null;const firstFace=faces[0];state.monthlyForm={month:state.monthlyMonth,tunnelId:firstFace?firstFace.tunnelId:'',faceId:firstFace?firstFace.id:'',plan:'',actual:0,remark:''};}
    state.monthlyModalOpen=true; render();
  }
  function saveMonthly(){
    const f=state.monthlyForm;
    const oldPlan=f.plan;
    const m=$('#mp-month'); if(m)f.month=m.value;
    const t=$('#mp-tunnel'); if(t)f.tunnelId=t.value;
    const fc=$('#mp-face'); if(fc)f.faceId=fc.value;
    const p=$('#mp-plan'); if(p)f.plan=p.value?parseFloat(p.value):null;
    const rm=$('#mp-remark'); if(rm)f.remark=rm.value;
    if(!f.month||!f.tunnelId||!f.faceId){showToast('请选择月份、隧道与掌子面');return;}
    if(!f.plan||f.plan<=0){showToast('请输入月计划进尺');return;}
    const doSave=()=>{
      if(state.monthlyModalMode==='edit'&&state.monthlyEditId){
        const o=monthlyPlans.find(x=>x.id===state.monthlyEditId);
        if(o)Object.assign(o,{month:f.month,tunnelId:f.tunnelId,faceId:f.faceId,plan:f.plan,remark:f.remark||'',updatedAt:new Date().toISOString().slice(0,10)});
        state.monthlyModalOpen=false; state.monthlyForm={}; render(); showToast('月度计划已更新');
      } else {
        const dup=monthlyPlans.find(x=>x.month===f.month&&x.faceId===f.faceId);
        if(dup){showToast('当前掌子面已存在'+f.month+'月度计划，请直接编辑已有计划。');return;}
        monthlyPlans.push({id:'mp'+Date.now(),month:f.month,tunnelId:f.tunnelId,faceId:f.faceId,plan:f.plan,actual:0,remark:f.remark||'',updatedAt:new Date().toISOString().slice(0,10)});
        state.monthlyModalOpen=false; state.monthlyForm={}; render(); showToast('月度计划已新增');
      }
    };
    if(state.monthlyModalMode==='edit'&&f.month<currentMonthKey()&&(f.actual||0)>0&&f.plan!==oldPlan){
      askConfirm('历史月份确认','当前为历史月份，修改月计划进尺将影响历史计划完成率统计，请确认是否继续。',doSave);
    } else doSave();
  }
  function deleteMonthly(id){
    const p=monthlyPlans.find(x=>x.id===id); if(!p)return;
    if((p.actual||0)>0){showToast('当前月度计划已产生实际施工进尺，无法删除，请修改计划数据或联系管理员进行数据修正。');return;}
    monthlyPlans=monthlyPlans.filter(x=>x.id!==id);
    render(); showToast('月度计划已删除');
  }

  /* ===================== 集团端 · 中断原因库 ===================== */
  function groupReasonCatCount(catCode){ return groupReasons.filter(r=>r.catCode===catCode).length; }
  function groupReasonCatCard(c,cur){
    return `<div class="tw-item ${c.code===cur?'active':''}" data-group-reason-cat="${c.code}">
      <div class="tw-item-top"><span class="tw-item-name">${c.name}</span></div>
      <div class="tw-item-sub">编码 ${c.code} · ${groupReasonCatCount(c.code)} 个标准原因</div>
    </div>`;
  }
  function logGroupReasonOp(type, content){
    const now=new Date();
    const pad=(n)=>String(n).padStart(2,'0');
    const time=now.getFullYear()+'-'+pad(now.getMonth()+1)+'-'+pad(now.getDate())+' '+pad(now.getHours())+':'+pad(now.getMinutes());
    groupReasonLogs.unshift({time, user:'集团管理员', type, content});
    if(groupReasonLogs.length>10) groupReasonLogs.pop();
  }
  function groupReasonHelpNote(){
    return `<div class="tpl-help"><div class="tpl-help-title">中断原因库说明</div><ul>
      <li>集团统一维护施工中断标准分类和标准原因。</li>
      <li>一级原因分类固定为8类，项目统一使用集团统计口径。</li>
      <li>集团标准原因启用后，各项目无需引用即可直接使用。</li>
      <li>项目可在集团标准原因基础上补充本项目自定义原因。</li>
      <li>已产生施工数据的集团标准原因不得删除，可停用。</li>
      <li>集团标准原因停用后只限制后续选择，不影响历史施工记录和统计。</li>
      <li>项目自定义原因不会自动进入集团标准库。</li>
    </ul></div>`;
  }
  function groupReasonLogSection(){
    if(!groupReasonLogs.length) return '';
    return `<div class="tpl-usage" style="margin-top:14px"><div class="tpl-usage-title">最近操作记录</div><div class="gr-log-list">${groupReasonLogs.slice(0,5).map(l=>`<div class="gr-log-row"><span class="tag ${l.type==='新增'?'green':l.type==='删除'?'orange':'gray'}">${l.type}</span><span class="gr-log-content">${l.content}</span><span class="gr-log-meta">${l.user} · ${l.time}</span></div>`).join('')}</div></div>`;
  }

  function groupReasonLib() {
    const cur=reasonCategories.find(c=>c.code===state.groupReasonCat)||reasonCategories[0];
    const catReasons=groupReasons.filter(r=>r.catCode===cur.code);
    const list=catReasons.filter(r=>
      (!state.groupReasonSearch || r.name.indexOf(state.groupReasonSearch)>=0 || r.code.indexOf(state.groupReasonSearch)>=0) &&
      (state.groupReasonStatusFilter==='全部' || r.status===state.groupReasonStatusFilter)
    ).sort((a,b)=>a.sort-b.sort);
    const en=catReasons.filter(r=>r.status==='启用').length;
    const dis=catReasons.length-en;
    return `<div class="page-toolbar"><div class="page-toolbar-left"><h2>中断原因库</h2><p>统一维护集团施工中断原因标准，为各项目工序写实和集团中断分析提供一致的分类及编码口径。</p></div><button class="primary-btn" data-action="gr-add-reason">＋ 新增标准原因</button></div>
      <div class="template-layout">
        <div class="template-list">
          <div class="template-list-title">原因分类</div>
          ${reasonCategories.map(c=>groupReasonCatCard(c,cur.code)).join('')}
        </div>
        <div class="tw-detail-panel">
          <div class="tw-detail-head">
            <div class="tw-detail-titlewrap"><div class="tw-detail-title">${cur.name}（${cur.code}）</div><div class="tw-detail-sub">集团标准原因 ${catReasons.length} · 启用 ${en} · 停用 ${dis}</div></div>
          </div>
          <div class="reason-filters">
            <input class="form-control" id="gr-reason-search" placeholder="搜索原因名称 / 编码">
            <select class="small-control" id="gr-reason-status"><option>全部</option><option ${state.groupReasonStatusFilter==='启用'?'selected':''}>启用</option><option ${state.groupReasonStatusFilter==='停用'?'selected':''}>停用</option></select>
          </div>
          ${table(['原因编码','原因名称','状态','排序','使用项目数','中断记录数','备注','操作'],list.map(r=>[
            `<strong>${r.code}</strong>`,
            r.name,
            `<span class="tag ${r.status==='启用'?'green':'gray'}">${r.status}</span>`,
            r.sort,
            r.projectCount+' 个',
            r.recordCount+' 条',
            r.remark||'—',
            `<div class="row-actions"><button class="table-link" data-action="gr-edit-reason" data-gr-id="${r.id}">编辑</button><button class="table-link" data-action="gr-toggle-reason" data-gr-id="${r.id}">${r.status==='启用'?'停用':'启用'}</button>${(r.projectCount||r.recordCount)?'':`<button class="table-link danger-link" data-action="gr-delete-reason" data-gr-id="${r.id}">删除</button>`}</div>`
          ]))}
          ${groupReasonLogSection()}
          ${groupReasonHelpNote()}
        </div>
      </div>`;
  }

  function groupReasonModal() {
    if(!state.groupReasonModalOpen) return '';
    const f=state.groupReasonForm; const isEdit=state.groupReasonModalMode==='edit';
    const cat=reasonCategories.find(c=>c.code===f.catCode)||reasonCategories[0];
    const statusOpts=['启用','停用'].map(s=>`<option value="${s}" ${f.status===s?'selected':''}>${s}</option>`).join('');
    return `<section class="modal ${state.groupReasonModalOpen?'open':''}" aria-modal="true">
      <div class="modal-head"><h3>${isEdit?'编辑标准原因':'新增标准原因'}</h3><button class="icon-btn" data-action="gr-close-reason">×</button></div>
      <div class="modal-body">
        <div class="form-field"><label>所属原因分类 <span class="required">*</span></label><input class="form-control" value="${cat.name}（${cat.code}）" readonly></div>
        <div class="form-field"><label>原因名称 <span class="required">*</span></label><input class="form-control" id="gr-r-name" value="${f.name||''}" placeholder="如：空压机故障"></div>
        <div class="two-col">
          <div class="form-field"><label>原因编码</label><input class="form-control" id="gr-r-code" value="${f.code||''}" readonly><small style="color:#8492a6;font-size:10px">系统自动生成，发布后不可修改</small></div>
          <div class="form-field"><label>状态</label><select class="form-control" id="gr-r-status">${statusOpts}</select></div>
        </div>
        <div class="two-col">
          <div class="form-field"><label>排序</label><input class="form-control" id="gr-r-sort" type="number" min="1" value="${f.sort||''}"></div>
          <div class="form-field"><label>来源</label><input class="form-control" value="集团标准" readonly></div>
        </div>
        <div class="form-field"><label>备注</label><input class="form-control" id="gr-r-remark" value="${f.remark||''}"></div>
        ${!isEdit?`<div class="info-strip">集团标准原因启用后所有项目无需引用即可直接使用；编码自动按分类连续生成，不复用已删除编号。</div>`:''}
      </div>
      <div class="modal-foot"><button class="secondary-btn" data-action="gr-close-reason">取消</button><button class="primary-btn" data-action="gr-save-reason">${isEdit?'保存':'确定新增'}</button></div>
    </section>`;
  }

  function groupNextReasonCode(catCode){
    let max=0;
    groupReasons.filter(r=>r.catCode===catCode).forEach(r=>{const n=parseInt((r.code.split('-')[1]||'0'),10); if(n>max)max=n;});
    return catCode+'-'+String(max+1).padStart(2,'0');
  }
  function openGroupReasonModal(mode,id){
    if(mode==='edit'){const r=groupReasons.find(x=>x.id===id);if(!r)return;state.groupReasonModalMode='edit';state.groupReasonEditId=id;state.groupReasonForm={catCode:r.catCode,code:r.code,name:r.name,status:r.status,sort:r.sort,remark:r.remark||''};}
    else{state.groupReasonModalMode='add';state.groupReasonEditId=null;state.groupReasonForm={catCode:state.groupReasonCat,code:groupNextReasonCode(state.groupReasonCat),name:'',status:'启用',sort:groupReasons.filter(r=>r.catCode===state.groupReasonCat).length+1,remark:''};}
    state.groupReasonModalOpen=true; render();
  }
  function saveGroupReason(){
    const f=state.groupReasonForm;
    const n=$('#gr-r-name'); if(n)f.name=n.value;
    const st=$('#gr-r-status'); if(st)f.status=st.value;
    const s=$('#gr-r-sort'); if(s)f.sort=s.value?parseInt(s.value,10):0;
    const rm=$('#gr-r-remark'); if(rm)f.remark=rm.value;
    if(!f.name||!f.name.trim()){showToast('请输入原因名称');return;}
    let note='';
    if(state.groupReasonModalMode==='add'){
      const dup=groupReasons.find(r=>r.catCode===f.catCode&&r.name===f.name);
      if(dup){showToast('系统中已存在完全同名标准原因「'+dup.code+' '+dup.name+'」，禁止重复新增。');return;}
      const sim=groupReasons.find(r=>r.catCode===f.catCode&&r.name!==f.name&&(r.name.indexOf(f.name)>=0||f.name.indexOf(r.name)>=0));
      if(sim) note='；提示：系统中存在相似标准原因「'+sim.code+' '+sim.name+'」，请确认是否仍需新增';
    }
    if(state.groupReasonModalMode==='edit'&&state.groupReasonEditId){
      const o=groupReasons.find(r=>r.id===state.groupReasonEditId);
      if(o){const before=o.code+' '+o.name;Object.assign(o,{name:f.name,status:f.status,sort:f.sort,remark:f.remark||''});logGroupReasonOp('编辑','修改标准原因 '+before+' → '+o.code+' '+o.name);}
      state.groupReasonModalOpen=false; state.groupReasonForm={}; render(); showToast('标准原因已更新');
    } else {
      groupReasons.push({id:'gr'+Date.now(),catCode:f.catCode,code:f.code,name:f.name,status:f.status||'启用',sort:f.sort||1,remark:f.remark||'',projectCount:0,recordCount:0});
      logGroupReasonOp('新增','新增标准原因 '+f.code+' '+f.name);
      state.groupReasonModalOpen=false; state.groupReasonForm={}; render();
      showToast('标准原因已新增，启用后所有项目自动可用'+note);
    }
  }
  function deleteGroupReason(id){
    const r=groupReasons.find(x=>x.id===id); if(!r)return;
    if(r.projectCount>0||r.recordCount>0){showToast('当前集团标准原因已产生业务数据，无法删除，可将其设置为停用。');return;}
    groupReasons=groupReasons.filter(x=>x.id!==id);
    logGroupReasonOp('删除','删除标准原因 '+r.code+' '+r.name);
    render(); showToast('标准原因已删除');
  }
  function toggleGroupReason(id){
    const r=groupReasons.find(x=>x.id===id); if(!r)return;
    if(r.status==='启用'){
      if(r.projectCount>0||r.recordCount>0){state.groupReasonStopId=id;state.groupReasonStopOpen=true;render();return;}
      r.status='停用'; logGroupReasonOp('停用','停用标准原因 '+r.code+' '+r.name);
      render(); showToast('已停用，新中断记录不再可选');
    } else {
      r.status='启用'; logGroupReasonOp('启用','启用标准原因 '+r.code+' '+r.name);
      render(); showToast('已启用，所有项目自动可用');
    }
  }
  function groupReasonStopModal(){
    if(!state.groupReasonStopOpen) return '';
    const r=groupReasons.find(x=>x.id===state.groupReasonStopId);
    return `<section class="modal ${state.groupReasonStopOpen?'open':''}" aria-modal="true">
      <div class="modal-head"><h3>确认停用集团标准原因？</h3><button class="icon-btn" data-action="gr-stop-cancel">×</button></div>
      <div class="modal-body">
        <div class="confirm-msg">当前原因已被 <strong>${r?r.projectCount:0}</strong> 个项目使用，并存在 <strong>${r?r.recordCount:0}</strong> 条历史中断记录。<br><br>停用后：<br>· 已有历史记录不受影响<br>· 后续新的中断记录不能再选择该原因</div>
      </div>
      <div class="modal-foot"><button class="secondary-btn" data-action="gr-stop-cancel">取消</button><button class="primary-btn" data-action="gr-stop-confirm">确认停用</button></div>
    </section>`;
  }

  function resConfig(){ return resourceConfigs.find(c=>c.month===state.resMonth&&c.faceId===state.resFace); }
  function resPersonTotal(cfg){ return cfg?cfg.personnel.reduce((s,p)=>s+(p.count||0),0):0; }
  function resEquipTotal(cfg){ return cfg?cfg.equipment.reduce((s,p)=>s+(p.count||0),0):0; }
  function prevMonthKey(m){ const i=MONTH_OPTIONS.indexOf(m); return i>0?MONTH_OPTIONS[i-1]:null; }

  function adminResources() {
    const cfg=resConfig();
    const face=faces.find(f=>f.id===state.resFace);
    const faceOpts=faces.filter(f=>f.tunnelId===state.resTunnel);
    const perTotal=resPersonTotal(cfg);
    const equTotal=resEquipTotal(cfg);
    const isPersonnel=state.resTab==='personnel';
    const empty=!cfg||(!cfg.personnel.length&&!cfg.equipment.length);
    return `<div class="page-toolbar"><div class="page-toolbar-left"><h2>资源配置</h2><p>按月维护各掌子面施工人员及机械设备投入情况，为施工循环工效分析提供资源基础数据。</p></div><button class="ghost-btn" data-action="res-copy">复制上月配置</button></div>
      <div class="monthly-filters">
        <div class="mf-item"><label>月份</label><select class="small-control" id="res-month">${MONTH_OPTIONS.map(m=>`<option value="${m}" ${state.resMonth===m?'selected':''}>${m}</option>`).join('')}</select></div>
        <div class="mf-item"><label>隧道</label><select class="small-control" id="res-tunnel">${tunnels.map(t=>`<option value="${t.id}" ${state.resTunnel===t.id?'selected':''}>${t.name}</option>`).join('')}</select></div>
        <div class="mf-item"><label>掌子面</label><select class="small-control" id="res-face">${faceOpts.map(f=>`<option value="${f.id}" ${state.resFace===f.id?'selected':''}>${f.name}</option>`).join('')}</select></div>
      </div>
      <div class="resource-tabs res-tabs"><button class="${isPersonnel?'active':''}" data-res-tab="personnel">人员配置</button><button class="${!isPersonnel?'active':''}" data-res-tab="equipment">设备配置</button></div>
      <div class="res-stats">
        <div class="rs-item"><label>人员总数</label><strong>${perTotal}人</strong></div>
        <div class="rs-item"><label>设备总数</label><strong>${equTotal}台</strong></div>
      </div>
      ${empty?`<div class="tw-empty"><div class="tw-empty-ic">${icons.resource}</div><p>当前掌子面本月尚未维护资源配置</p><p style="font-size:11px;color:#9aa3ad;margin-top:4px">资源配置缺失不阻止施工循环正常开始和执行。</p><div class="res-empty-actions"><button class="ghost-btn" data-action="res-copy">复制上月配置</button><button class="secondary-btn" data-action="res-add" data-kind="personnel">＋ 新增人员</button><button class="secondary-btn" data-action="res-add" data-kind="equipment">＋ 新增设备</button></div></div>`
        :(isPersonnel?`
        <div class="res-head-actions"><span>${state.resMonth} · ${face?face.name:''} · 人员配置</span><button class="primary-btn" data-action="res-add" data-kind="personnel">＋ 新增人员</button></div>
        ${table(['人员类别','数量','进场时间','备注','操作'],cfg.personnel.map(p=>[
          p.cat,
          p.count+' 人',
          p.date,
          p.remark||'—',
          `<div class="row-actions"><button class="table-link" data-action="res-edit" data-kind="personnel" data-res-id="${p.id}">编辑</button><button class="table-link danger-link" data-action="res-del" data-kind="personnel" data-res-id="${p.id}">删除</button></div>`
        ]))}`
        :`
        <div class="res-head-actions"><span>${state.resMonth} · ${face?face.name:''} · 设备配置</span><button class="primary-btn" data-action="res-add" data-kind="equipment">＋ 新增设备</button></div>
        ${table(['设备名称','设备类型','数量','进场时间','备注','操作'],cfg.equipment.map(e=>[
          e.name,
          e.type||'—',
          e.count+' 台',
          e.date,
          e.remark||'—',
          `<div class="row-actions"><button class="table-link" data-action="res-edit" data-kind="equipment" data-res-id="${e.id}">编辑</button><button class="table-link danger-link" data-action="res-del" data-kind="equipment" data-res-id="${e.id}">删除</button></div>`
        ]))}`)
      }
      ${resHelpNote()}`;
  }
  function resHelpNote() {
    return `<div class="tpl-help"><div class="tpl-help-title">资源配置说明</div><ul>
      <li>资源配置按「月份 + 掌子面」维护。</li>
      <li>人员配置记录人员类别、数量及进场时间。</li>
      <li>设备配置记录设备名称、数量及进场时间。</li>
      <li>资源配置主要用于后续施工工效分析，不作为施工循环开始的强制条件。</li>
      <li>可复制上月资源配置生成本月独立配置，并根据现场实际情况调整。</li>
      <li>历史月份资源配置修改后应记录操作日志。</li>
    </ul></div>`;
  }

  function resModal() {
    if(!state.resModalOpen) return '';
    const f=state.resForm; const isEdit=state.resModalMode==='edit'; const isPersonnel=state.resModalKind==='personnel';
    const typeOpts=RES_EQUIP_TYPES.map(t=>`<option value="${t}" ${f.type===t?'selected':''}>${t}</option>`).join('');
    const title=isPersonnel?(isEdit?'编辑人员配置':'新增人员配置'):(isEdit?'编辑设备配置':'新增设备配置');
    return `<section class="modal ${state.resModalOpen?'open':''}" aria-modal="true">
      <div class="modal-head"><h3>${title}</h3><button class="icon-btn" data-action="close-res-modal">×</button></div>
      <div class="modal-body">
        ${isPersonnel?`
        <div class="form-field"><label>人员类别 <span class="required">*</span></label><input class="form-control" id="res-cat" list="res-cat-list" value="${f.cat||''}" placeholder="如：开挖班组"><datalist id="res-cat-list">${RES_PERSONNEL_CATS.map(c=>`<option value="${c}">`).join('')}</datalist></div>
        <div class="two-col"><div class="form-field"><label>人员数量 <span class="required">*</span></label><input class="form-control" id="res-count" type="number" min="1" value="${f.count||''}"><small style="color:#8492a6;font-size:10px">单位：人</small></div><div class="form-field"><label>进场时间 <span class="required">*</span></label><input class="form-control" id="res-date" type="date" value="${f.date||''}"></div></div>`
        :`
        <div class="form-field"><label>设备名称 <span class="required">*</span></label><input class="form-control" id="res-name" value="${f.name||''}" placeholder="如：出渣车"></div>
        <div class="form-field"><label>设备类型</label><select class="form-control" id="res-type">${typeOpts}</select></div>
        <div class="two-col"><div class="form-field"><label>数量 <span class="required">*</span></label><input class="form-control" id="res-count" type="number" min="1" value="${f.count||''}"><small style="color:#8492a6;font-size:10px">单位：台</small></div><div class="form-field"><label>进场时间 <span class="required">*</span></label><input class="form-control" id="res-date" type="date" value="${f.date||''}"></div></div>`
        }
        <div class="form-field"><label>备注</label><input class="form-control" id="res-remark" value="${f.remark||''}"></div>
        <div class="info-strip">资源配置按「月份 + 掌子面」维护，仅用于工效分析，不作为施工循环开始的前置条件。</div>
      </div>
      <div class="modal-foot"><button class="secondary-btn" data-action="close-res-modal">取消</button><button class="primary-btn" data-action="save-res">${isEdit?'保存':'确定新增'}</button></div>
    </section>`;
  }
  function openResModal(kind, mode, id) {
    const cfg=resConfig();
    if(mode==='edit'){
      const arr=cfg&&(kind==='personnel'?cfg.personnel:cfg.equipment);
      const item=arr?arr.find(x=>x.id===id):null; if(!item)return;
      state.resModalKind=kind; state.resModalMode='edit'; state.resEditId=id;
      if(kind==='personnel') state.resForm={cat:item.cat,count:item.count,date:item.date,remark:item.remark||''};
      else state.resForm={name:item.name,type:item.type||'',count:item.count,date:item.date,remark:item.remark||''};
    } else {
      state.resModalKind=kind; state.resModalMode='add'; state.resEditId=null;
      const defDate=state.resMonth+'-01';
      if(kind==='personnel') state.resForm={cat:'',count:'',date:defDate,remark:''};
      else state.resForm={name:'',type:'开挖设备',count:'',date:defDate,remark:''};
    }
    state.resModalOpen=true; render();
  }
  function saveRes(){
    const f=state.resForm; const isPersonnel=state.resModalKind==='personnel';
    const c=$('#res-count'); f.count=c?parseInt(c.value,10):null;
    const d=$('#res-date'); if(d)f.date=d.value;
    const r=$('#res-remark'); if(r)f.remark=r.value;
    if(isPersonnel){const cc=$('#res-cat'); if(cc)f.cat=cc.value;}
    else {const n=$('#res-name'); if(n)f.name=n.value; const t=$('#res-type'); if(t)f.type=t.value;}
    if(isPersonnel&&(!f.cat||!f.cat.trim())){showToast('请输入人员类别');return;}
    if(!isPersonnel&&(!f.name||!f.name.trim())){showToast('请输入设备名称');return;}
    if(!f.count||f.count<=0){showToast('请输入数量');return;}
    if(!f.date){showToast('请选择进场时间');return;}
    let cfg=resConfig();
    if(!cfg){ cfg={id:'rc'+Date.now(),month:state.resMonth,tunnelId:state.resTunnel,faceId:state.resFace,personnel:[],equipment:[]}; resourceConfigs.push(cfg); }
    const arr=isPersonnel?cfg.personnel:cfg.equipment;
    const isHistory=state.resMonth<currentMonthKey();
    const doSave=()=>{
      if(state.resModalMode==='edit'&&state.resEditId){
        const o=arr.find(x=>x.id===state.resEditId);
        if(o){ if(isPersonnel)Object.assign(o,{cat:f.cat,count:f.count,date:f.date,remark:f.remark||''}); else Object.assign(o,{name:f.name,type:f.type,count:f.count,date:f.date,remark:f.remark||''}); }
        state.resModalOpen=false; state.resForm={}; render(); showToast((isPersonnel?'人员':'设备')+'配置已更新');
      } else {
        const id=(isPersonnel?'p':'e')+Date.now();
        arr.push(isPersonnel?{id,cat:f.cat,count:f.count,date:f.date,remark:f.remark||''}:{id,name:f.name,type:f.type,count:f.count,date:f.date,remark:f.remark||''});
        state.resModalOpen=false; state.resForm={}; render(); showToast((isPersonnel?'人员':'设备')+'配置已新增');
      }
    };
    if(isHistory&&state.resModalMode==='edit'){ askConfirm('历史月份确认','当前为历史月份，修改资源配置可能影响历史工效分析结果，请确认是否继续。',doSave); }
    else doSave();
  }
  function deleteRes(kind,id){
    const cfg=resConfig(); if(!cfg)return;
    const arr=kind==='personnel'?cfg.personnel:cfg.equipment;
    const item=arr.find(x=>x.id===id); if(!item)return;
    const isHistory=state.resMonth<currentMonthKey();
    const doDel=()=>{ arr.splice(arr.indexOf(item),1); render(); showToast((kind==='personnel'?'人员':'设备')+'配置已删除'); };
    if(isHistory){ askConfirm('历史月份确认','当前为历史月份，删除资源配置可能影响历史工效分析结果，请确认是否继续。',doDel); }
    else doDel();
  }
  function resCopy(){
    const prev=prevMonthKey(state.resMonth);
    if(!prev){showToast('当前月份为最早月份，无上月配置可复制');return;}
    const src=resourceConfigs.find(c=>c.month===prev&&c.faceId===state.resFace);
    if(!src){showToast('上月（'+prev+'）该掌子面暂无资源配置');return;}
    state.resCopySrc=src; state.resCopyConfirm=true; render();
  }
  function resCopyModal(){
    if(!state.resCopyConfirm) return '';
    const src=state.resCopySrc;
    const prev=prevMonthKey(state.resMonth);
    return `<section class="modal ${state.resCopyConfirm?'open':''}" aria-modal="true">
      <div class="modal-head"><h3>复制上月配置</h3><button class="icon-btn" data-action="res-copy-cancel">×</button></div>
      <div class="modal-body"><div class="confirm-msg">确认复制${prev}资源配置？<br><br>人员配置：${src?src.personnel.length:0}项<br>设备配置：${src?src.equipment.length:0}项<br><br>复制后将生成${state.resMonth}独立资源配置，可根据本月实际投入情况继续调整。进场时间保留原始真实进场时间。</div></div>
      <div class="modal-foot"><button class="secondary-btn" data-action="res-copy-cancel">取消</button><button class="primary-btn" data-action="res-copy-confirm">确认复制</button></div>
    </section>`;
  }
  function resCopyConfirm(){
    const src=state.resCopySrc; if(!src){state.resCopyConfirm=false;state.resCopySrc=null;render();return;}
    if(resConfig()){showToast('当前月份已存在资源配置，请先清空或直接编辑');state.resCopyConfirm=false;state.resCopySrc=null;render();return;}
    const personnel=src.personnel.map(p=>({cat:p.cat,count:p.count,date:p.date,remark:p.remark||'',id:'p'+Math.random().toString(36).slice(2,8)}));
    const equipment=src.equipment.map(e=>({name:e.name,type:e.type,count:e.count,date:e.date,remark:e.remark||'',id:'e'+Math.random().toString(36).slice(2,8)}));
    resourceConfigs.push({id:'rc'+Date.now(),month:state.resMonth,tunnelId:state.resTunnel,faceId:state.resFace,personnel,equipment});
    state.resCopyConfirm=false; state.resCopySrc=null;
    render(); showToast('已复制上月配置，可在此基础上调整');
  }

  function avatarName(name){ return name ? name.slice(-2) : '?'; }
  function personStatusClass(s){ return s==='在职'?'on':s==='退场'?'off':'on'; }
  function equipmentStatusClass(s){ return s==='在用'?'on':s==='维修'?'warn':s==='停用'?'off':'on'; }
  function pagination(kind, page, totalPages, total){
    const prev = page > 1 ? `<button class="pg-btn" data-action="page-${kind}" data-page="${page-1}">上一页</button>` : `<button class="pg-btn" disabled>上一页</button>`;
    const next = page < totalPages ? `<button class="pg-btn" data-action="page-${kind}" data-page="${page+1}">下一页</button>` : `<button class="pg-btn" disabled>下一页</button>`;
    return `<div class="table-pagination"><span class="pg-info">共 ${total} 条，第 ${page}/${totalPages} 页</span><div class="pg-btns">${prev}${next}</div></div>`;
  }

  function filterPersonnel(){
    const f=state.personnelFilter;
    return personnel.filter(p=>{
      if(f.subcontractor && f.subcontractor!=='全部分包商' && p.subcontractor!==f.subcontractor) return false;
      if(f.team && f.team!=='全部班组' && p.team!==f.team) return false;
      if(f.status && f.status!=='全部' && p.status!==f.status) return false;
      if(f.keyword && !(`${p.name} ${p.code}`.toLowerCase().includes(f.keyword.toLowerCase()))) return false;
      if(f.idcard && !p.idcard.includes(f.idcard)) return false;
      return true;
    });
  }

  function adminPersonnel(){
    const f=state.personnelFilter;
    const filtered=filterPersonnel();
    const total=filtered.length;
    const start=(state.personnelPage-1)*state.personnelPageSize;
    const pageData=filtered.slice(start,start+state.personnelPageSize);
    const totalPages=Math.max(1,Math.ceil(total/state.personnelPageSize));
    return `<div class="page-toolbar"><div class="page-toolbar-left"><h2>人员管理</h2><p>维护项目劳务人员基本信息、所属分包商、班组及在职状态。</p></div></div>
      <div class="personnel-filters">
        <div class="pf-item"><label>所属分包商</label><select class="small-control" id="pf-subcontractor">${SUBCONTRACTORS.map(o=>`<option ${f.subcontractor===o?'selected':''}>${o}</option>`).join('')}</select></div>
        <div class="pf-item"><label>姓名/工号</label><input class="small-control" id="pf-keyword" value="${f.keyword||''}" placeholder="请输入姓名或工号"></div>
        <div class="pf-item"><label>身份证号</label><input class="small-control" id="pf-idcard" value="${f.idcard||''}" placeholder="请输入身份证号"></div>
        <div class="pf-item"><label>班组</label><select class="small-control" id="pf-team">${TEAMS.map(o=>`<option ${f.team===o?'selected':''}>${o}</option>`).join('')}</select></div>
        <div class="pf-item"><label>人员状态</label><select class="small-control" id="pf-status">${PERSONNEL_STATUS.map(o=>`<option ${f.status===o?'selected':''}>${o}</option>`).join('')}</select></div>
        <div class="pf-actions"><button class="ghost-btn" data-action="export-personnel">导出</button><button class="ghost-btn" data-action="import-personnel">导入</button><button class="primary-btn" data-action="open-personnel-modal">＋ 新增人员</button><button class="primary-btn" data-action="search-personnel">搜索</button><button class="ghost-btn" data-action="reset-personnel">重置</button></div>
      </div>
      <div class="table-card">
        <div class="table-toolbar"><h3>劳务人员信息列表</h3><span class="table-meta">共 ${total} 条</span></div>
        <table class="data-table personnel-table"><thead><tr>${['人员照片','工号','姓名','性别','年龄','身份证','所属分包商','班组','工种','联系电话','进场时间','出场时间','人员状态','操作'].map(h=>`<th>${h}</th>`).join('')}</tr></thead>
        <tbody>${pageData.length?pageData.map(p=>`<tr>
          <td><div class="person-avatar">${avatarName(p.name)}</div></td>
          <td>${p.code}</td>
          <td><strong>${p.name}</strong></td>
          <td>${p.gender}</td>
          <td>${p.age}</td>
          <td>${p.idcard}</td>
          <td>${p.subcontractor}</td>
          <td>${p.team}</td>
          <td>${p.workType}</td>
          <td>${p.phone}</td>
          <td>${p.entryDate}</td>
          <td>${p.exitDate||'—'}</td>
          <td><span class="person-status ${personStatusClass(p.status)}">${p.status}</span></td>
          <td><div class="row-actions"><button class="table-link" data-action="edit-personnel" data-pid="${p.id}">编辑</button><button class="table-link danger-link" data-action="delete-personnel" data-pid="${p.id}">删除</button></div></td>
        </tr>`).join(''):`<tr><td colspan="14" class="empty-td"><div class="tw-empty" style="padding:30px 0"><div class="tw-empty-ic">${icons.user}</div><p>暂无符合条件的劳务人员</p></div></td></tr>`}</tbody>
        </table>
        ${total>0?pagination('personnel',state.personnelPage,totalPages,total):''}
      </div>`;
  }

  function filterEquipment(){
    const f=state.equipmentFilter;
    return equipment.filter(e=>{
      if(f.type && f.type!=='全部类型' && e.type!==f.type) return false;
      if(f.status && f.status!=='全部' && e.status!==f.status) return false;
      if(f.keyword && !(`${e.name} ${e.code} ${e.model}`.toLowerCase().includes(f.keyword.toLowerCase()))) return false;
      return true;
    });
  }

  function adminEquipment(){
    const f=state.equipmentFilter;
    const filtered=filterEquipment();
    const total=filtered.length;
    const start=(state.equipmentPage-1)*state.equipmentPageSize;
    const pageData=filtered.slice(start,start+state.equipmentPageSize);
    const totalPages=Math.max(1,Math.ceil(total/state.equipmentPageSize));
    return `<div class="page-toolbar"><div class="page-toolbar-left"><h2>设备管理</h2><p>维护项目机械设备台账，包含设备型号、数量、所属分包商及使用状态。</p></div></div>
      <div class="personnel-filters">
        <div class="pf-item"><label>设备名称/编号</label><input class="small-control" id="ef-keyword" value="${f.keyword||''}" placeholder="请输入设备名称或编号"></div>
        <div class="pf-item"><label>设备类型</label><select class="small-control" id="ef-type">${EQUIPMENT_TYPES.map(o=>`<option ${f.type===o?'selected':''}>${o}</option>`).join('')}</select></div>
        <div class="pf-item"><label>设备状态</label><select class="small-control" id="ef-status">${EQUIPMENT_STATUS.map(o=>`<option ${f.status===o?'selected':''}>${o}</option>`).join('')}</select></div>
        <div class="pf-actions"><button class="ghost-btn" data-action="export-equipment">导出</button><button class="ghost-btn" data-action="import-equipment">导入</button><button class="primary-btn" data-action="open-equipment-modal">＋ 新增设备</button><button class="primary-btn" data-action="search-equipment">搜索</button><button class="ghost-btn" data-action="reset-equipment">重置</button></div>
      </div>
      <div class="table-card">
        <div class="table-toolbar"><h3>设备台账列表</h3><span class="table-meta">共 ${total} 条</span></div>
        <table class="data-table equipment-table"><thead><tr>${['设备编号','设备名称','设备类型','规格型号','数量','所属分包商','设备状态','购置日期','操作'].map(h=>`<th>${h}</th>`).join('')}</tr></thead>
        <tbody>${pageData.length?pageData.map(e=>`<tr>
          <td>${e.code}</td>
          <td><strong>${e.name}</strong></td>
          <td>${e.type}</td>
          <td>${e.model}</td>
          <td>${e.count}</td>
          <td>${e.subcontractor}</td>
          <td><span class="person-status ${equipmentStatusClass(e.status)}">${e.status}</span></td>
          <td>${e.purchaseDate}</td>
          <td><div class="row-actions"><button class="table-link" data-action="view-equipment" data-eid="${e.id}">查看</button><button class="table-link" data-action="edit-equipment" data-eid="${e.id}">编辑</button><button class="table-link danger-link" data-action="delete-equipment" data-eid="${e.id}">删除</button></div></td>
        </tr>`).join(''):`<tr><td colspan="9" class="empty-td"><div class="tw-empty" style="padding:30px 0"><div class="tw-empty-ic">${icons.resource}</div><p>暂无符合条件的设备</p></div></td></tr>`}</tbody>
        </table>
        ${total>0?pagination('equipment',state.equipmentPage,totalPages,total):''}
      </div>`;
  }

  function equipmentModal(){
    if(!state.equipmentModalOpen) return '';
    const f=state.equipmentForm; const isEdit=state.equipmentModalMode==='edit';
    const STATUS=['在用','停用','维修'];
    return `<section class="modal ${state.equipmentModalOpen?'open':''}" aria-modal="true">
      <div class="modal-head"><h3>${isEdit?'编辑设备':'新增设备'}</h3><button class="icon-btn" data-action="close-equipment-modal">×</button></div>
      <div class="modal-body">
        <div class="two-col"><div class="form-field"><label>设备编号 <span class="required">*</span></label><input class="form-control" id="e-code" value="${f.code||''}"></div><div class="form-field"><label>设备名称 <span class="required">*</span></label><input class="form-control" id="e-name" value="${f.name||''}"></div></div>
        <div class="two-col"><div class="form-field"><label>设备类型</label><select class="form-control" id="e-type">${EQUIPMENT_TYPES.slice(1).map(o=>`<option ${f.type===o?'selected':''}>${o}</option>`).join('')}</select></div><div class="form-field"><label>规格型号</label><input class="form-control" id="e-model" value="${f.model||''}"></div></div>
        <div class="two-col"><div class="form-field"><label>数量</label><input class="form-control" id="e-count" type="number" value="${f.count||''}"></div><div class="form-field"><label>所属分包商</label><select class="form-control" id="e-subcontractor">${SUBCONTRACTORS.slice(1).map(o=>`<option ${f.subcontractor===o?'selected':''}>${o}</option>`).join('')}</select></div></div>
        <div class="two-col"><div class="form-field"><label>设备状态</label><select class="form-control" id="e-status">${STATUS.map(o=>`<option ${f.status===o?'selected':''}>${o}</option>`).join('')}</select></div><div class="form-field"><label>购置日期</label><input class="form-control" id="e-purchase" type="date" value="${f.purchaseDate||''}"></div></div>
        <div class="form-field"><label>备注</label><input class="form-control" id="e-remark" value="${f.remark||''}"></div>
      </div>
      <div class="modal-foot"><button class="secondary-btn" data-action="close-equipment-modal">取消</button><button class="primary-btn" data-action="save-equipment">${isEdit?'保存':'确定新增'}</button></div>
    </section>`;
  }

  function equipmentImportModal(){
    if(!state.equipmentImportOpen) return '';
    return `<section class="modal ${state.equipmentImportOpen?'open':''}" aria-modal="true">
      <div class="modal-head"><h3>导入设备</h3><button class="icon-btn" data-action="close-import-equipment">×</button></div>
      <div class="modal-body">
        <div class="form-field"><label>下载模板</label><div><button class="ghost-btn" data-action="export-equipment">下载 Excel 模板</button></div><p class="form-hint">请按模板填写设备信息后上传。</p></div>
        <div class="form-field"><label>选择文件</label><input class="form-control" id="import-equipment-file" type="file" accept=".xlsx,.xls,.csv"></div>
      </div>
      <div class="modal-foot"><button class="secondary-btn" data-action="close-import-equipment">取消</button><button class="primary-btn" data-action="confirm-import-equipment">开始导入</button></div>
    </section>`;
  }

  function openEquipmentModal(mode,id){
    if(mode==='edit'){
      const e=equipment.find(x=>x.id===id); if(!e)return;
      state.equipmentModalMode='edit'; state.equipmentEditId=id;
      state.equipmentForm={...e};
    } else {
      state.equipmentModalMode='add'; state.equipmentEditId=null;
      state.equipmentForm={code:'',name:'',type:EQUIPMENT_TYPES[1],model:'',count:1,subcontractor:SUBCONTRACTORS[1],status:'在用',purchaseDate:'',remark:''};
    }
    state.equipmentModalOpen=true; render();
  }

  function saveEquipment(){
    const f={};
    const code=$('#e-code'); f.code=code?code.value.trim():'';
    const name=$('#e-name'); f.name=name?name.value.trim():'';
    const type=$('#e-type'); f.type=type?type.value:EQUIPMENT_TYPES[1];
    const model=$('#e-model'); f.model=model?model.value.trim():'';
    const count=$('#e-count'); f.count=count&&count.value?parseInt(count.value,10):1;
    const sub=$('#e-subcontractor'); f.subcontractor=sub?sub.value:SUBCONTRACTORS[1];
    const status=$('#e-status'); f.status=status?status.value:'在用';
    const purchase=$('#e-purchase'); f.purchaseDate=purchase?purchase.value:'';
    const remark=$('#e-remark'); f.remark=remark?remark.value.trim():'';
    if(!f.code){showToast('请输入设备编号');return;}
    if(!f.name){showToast('请输入设备名称');return;}
    if(state.equipmentModalMode==='edit'&&state.equipmentEditId){
      const e=equipment.find(x=>x.id===state.equipmentEditId);
      if(e){Object.assign(e,f); showToast('设备信息已更新');}
    } else {
      const id='e'+(Date.now()+Math.random()).toString(36).slice(2,8);
      equipment.push({id,...f});
      showToast('设备已新增');
    }
    state.equipmentModalOpen=false; state.equipmentForm={}; render();
  }

  function personnelModal(){
    if(!state.personnelModalOpen) return '';
    const f=state.personnelForm; const isEdit=state.personnelModalMode==='edit';
    return `<section class="modal ${state.personnelModalOpen?'open':''}" aria-modal="true">
      <div class="modal-head"><h3>${isEdit?'编辑人员':'新增人员'}</h3><button class="icon-btn" data-action="close-personnel-modal">×</button></div>
      <div class="modal-body">
        <div class="two-col"><div class="form-field"><label>工号 <span class="required">*</span></label><input class="form-control" id="p-code" value="${f.code||''}"></div><div class="form-field"><label>姓名 <span class="required">*</span></label><input class="form-control" id="p-name" value="${f.name||''}"></div></div>
        <div class="two-col"><div class="form-field"><label>性别</label><select class="form-control" id="p-gender"><option ${f.gender==='男'?'selected':''}>男</option><option ${f.gender==='女'?'selected':''}>女</option></select></div><div class="form-field"><label>年龄</label><input class="form-control" id="p-age" type="number" value="${f.age||''}"></div></div>
        <div class="form-field"><label>身份证号 <span class="required">*</span></label><input class="form-control" id="p-idcard" value="${f.idcard||''}"></div>
        <div class="two-col"><div class="form-field"><label>所属分包商</label><select class="form-control" id="p-subcontractor">${SUBCONTRACTORS.slice(1).map(o=>`<option ${f.subcontractor===o?'selected':''}>${o}</option>`).join('')}</select></div><div class="form-field"><label>班组</label><select class="form-control" id="p-team">${TEAMS.slice(1).map(o=>`<option ${f.team===o?'selected':''}>${o}</option>`).join('')}</select></div></div>
        <div class="two-col"><div class="form-field"><label>工种</label><select class="form-control" id="p-worktype">${WORK_TYPES.map(o=>`<option ${f.workType===o?'selected':''}>${o}</option>`).join('')}</select></div><div class="form-field"><label>联系电话</label><input class="form-control" id="p-phone" value="${f.phone||''}"></div></div>
        <div class="two-col"><div class="form-field"><label>进场时间</label><input class="form-control" id="p-entry" type="date" value="${f.entryDate||''}"></div><div class="form-field"><label>出场时间</label><input class="form-control" id="p-exit" type="date" value="${f.exitDate||''}"></div></div>
        <div class="form-field"><label>人员状态</label><select class="form-control" id="p-status"><option ${f.status==='在职'?'selected':''}>在职</option><option ${f.status==='退场'?'selected':''}>退场</option></select></div>
      </div>
      <div class="modal-foot"><button class="secondary-btn" data-action="close-personnel-modal">取消</button><button class="primary-btn" data-action="save-personnel">${isEdit?'保存':'确定新增'}</button></div>
    </section>`;
  }

  function personnelImportModal(){
    if(!state.personnelImportOpen) return '';
    return `<section class="modal ${state.personnelImportOpen?'open':''}" aria-modal="true">
      <div class="modal-head"><h3>导入人员</h3><button class="icon-btn" data-action="close-import-personnel">×</button></div>
      <div class="modal-body">
        <div class="form-field"><label>下载模板</label><div><button class="ghost-btn" data-action="export-personnel">下载 Excel 模板</button></div><p class="form-hint">请按模板填写劳务人员信息后上传。</p></div>
        <div class="form-field"><label>选择文件</label><input class="form-control" id="import-file" type="file" accept=".xlsx,.xls,.csv"></div>
      </div>
      <div class="modal-foot"><button class="secondary-btn" data-action="close-import-personnel">取消</button><button class="primary-btn" data-action="confirm-import-personnel">开始导入</button></div>
    </section>`;
  }

  function openPersonnelModal(mode,id){
    if(mode==='edit'){
      const p=personnel.find(x=>x.id===id); if(!p)return;
      state.personnelModalMode='edit'; state.personnelEditId=id;
      state.personnelForm={...p};
    } else {
      state.personnelModalMode='add'; state.personnelEditId=null;
      state.personnelForm={code:'',name:'',gender:'男',age:'',idcard:'',subcontractor:SUBCONTRACTORS[1],team:TEAMS[1],workType:WORK_TYPES[0],phone:'',entryDate:'',exitDate:'',status:'在职'};
    }
    state.personnelModalOpen=true; render();
  }

  function savePersonnel(){
    const f={};
    const code=$('#p-code'); f.code=code?code.value.trim():'';
    const name=$('#p-name'); f.name=name?name.value.trim():'';
    const gender=$('#p-gender'); f.gender=gender?gender.value:'男';
    const age=$('#p-age'); f.age=age&&age.value?parseInt(age.value,10):'';
    const idcard=$('#p-idcard'); f.idcard=idcard?idcard.value.trim():'';
    const sub=$('#p-subcontractor'); f.subcontractor=sub?sub.value:SUBCONTRACTORS[1];
    const team=$('#p-team'); f.team=team?team.value:TEAMS[1];
    const wt=$('#p-worktype'); f.workType=wt?wt.value:WORK_TYPES[0];
    const phone=$('#p-phone'); f.phone=phone?phone.value.trim():'';
    const entry=$('#p-entry'); f.entryDate=entry?entry.value:'';
    const exit=$('#p-exit'); f.exitDate=exit?exit.value:'';
    const status=$('#p-status'); f.status=status?status.value:'在职';
    if(!f.code){showToast('请输入工号');return;}
    if(!f.name){showToast('请输入姓名');return;}
    if(!f.idcard){showToast('请输入身份证号');return;}
    if(state.personnelModalMode==='edit'&&state.personnelEditId){
      const p=personnel.find(x=>x.id===state.personnelEditId);
      if(p){Object.assign(p,f); showToast('人员信息已更新');}
    } else {
      const id='p'+(Date.now()+Math.random()).toString(36).slice(2,8);
      personnel.push({id,...f});
      showToast('人员已新增');
    }
    state.personnelModalOpen=false; state.personnelForm={}; render();
  }

  /* ===================== 项目管理端 · 循环记录 ===================== */

  function datePart(c){ return (c.startTime||c.createdAt||'').slice(0,10); }
  function fmtNow(d){ const p=n=>String(n).padStart(2,'0'); return d.getFullYear()+'-'+p(d.getMonth()+1)+'-'+p(d.getDate())+' '+p(d.getHours())+':'+p(d.getMinutes()); }
  function matchProjectPlan(templateId,rock,advance){ return standardPlans.find(p=>p.templateId===templateId&&p.rock===rock&&p.advance===advance); }
  function cycleSuggestedCode(faceId){
    const face=faces.find(f=>f.id===faceId);
    const ym='202608';
    let max=0; projectCycles.filter(c=>c.faceId===faceId&&c.id!==state.cycleEditId).forEach(c=>{ const m=c.loopNo.match(/第(\d+)循环/); if(m) max=Math.max(max,+m[1]); });
    const n=max+1;
    const wc=face?face.shortName:'JK';
    return CYCLE_PROJECT+'-'+wc+'-'+ym+'-第'+n+'循环';
  }
  function cycleSnapshot(plan){
    const s=planSummary(plan);
    return { templateId:plan.templateId, templateName:workTemplates.find(t=>t.id===plan.templateId).name, rock:plan.rock, advance:plan.advance, standardDuration:s.circle, mains:s.mains.map(m=>({name:m.name,subs:m.subs.map(ss=>({name:ss.name,hours:ss.hours}))})) };
  }
  function startCycleValidation(c){
    const face=faces.find(f=>f.id===c.faceId);
    if(!face) return {ok:false,msg:'掌子面无效，请重新选择。'};
    const tpl=workTemplates.find(t=>t.id===c.templateId);
    if(!tpl||tpl.status!=='启用') return {ok:false,msg:'当前工序模板未启用或不存在，无法开始循环。'};
    const plan=matchProjectPlan(c.templateId,c.rock,c.advance);
    if(!plan) return {ok:false,msg:'当前工序模板下尚未配置 '+c.rock+' / '+c.advance+'m 的标准用时，请先完成标准用时配置。'};
    const eff=planEffStatus(plan);
    if(eff!=='启用') return {ok:false,msg:'当前 '+c.rock+' / '+c.advance+'m 标准用时状态为「'+eff+'」，尚未完善，请先完成标准用时配置。'};
    if(planSummary(plan).missing>0) return {ok:false,msg:'当前标准用时存在未配置标准时长的工序，无法开始循环。'};
    if(projectCycles.some(x=>x.faceId===c.faceId&&x.status==='写实中'&&x.id!==state.cycleEditId)) return {ok:false,msg:'当前掌子面存在正在执行的循环，请完成当前循环后再开始新循环。'};
    return {ok:true};
  }

  function filterProjectCycles(){
    const f=state.cycleFilters; let list=projectCycles.slice();
    if(f.tunnel&&f.tunnel!=='全部') list=list.filter(c=>c.tunnelId===f.tunnel);
    if(f.face&&f.face!=='全部') list=list.filter(c=>c.faceId===f.face);
    if(f.rock&&f.rock!=='全部') list=list.filter(c=>c.rock===f.rock);
    if(f.status&&f.status!=='全部') list=list.filter(c=>c.status===f.status);
    if(f.keyword){ const k=f.keyword.toLowerCase(); list=list.filter(c=>c.loopNo.toLowerCase().indexOf(k)>=0||c.id.toLowerCase().indexOf(k)>=0); }
    if(f.startDate) list=list.filter(c=>datePart(c)>=f.startDate);
    if(f.endDate) list=list.filter(c=>datePart(c)<=f.endDate);
    list.sort((a,b)=>{ const d=datePart(b).localeCompare(datePart(a)); if(d) return d; return loopNum(b)-loopNum(a); });
    return list;
  }
  function loopNum(c){ const m=(c.loopNo||'').match(/第(\d+)循环/); return m?+m[1]:0; }
  function cycleStats(list){ const s={总数:list.length,草稿:0,写实中:0,待确认:0,已完成:0}; list.forEach(c=>{ if(s[c.status]!=null) s[c.status]++; }); return s; }

  function cycleRow(c){
    const tunnel=tunnels.find(t=>t.id===c.tunnelId); const face=faces.find(x=>x.id===c.faceId);
    const over=c.actualDuration!=null?((c.actualDuration-c.standardDuration)/c.standardDuration*100):null;
    const overTxt=over==null?'--':(over>0?'+':'')+over.toFixed(1)+'%';
    const overCls=overrateClass(over);
    return `<tr>
      <td><button class="loop-link" data-action="view-cycle" data-cid="${c.id}"><span class="loop-main">${c.loopNo}</span><span class="loop-sub">${c.id}</span></button></td>
      <td>${tunnel?tunnel.name:'—'}</td>
      <td>${face?face.name:'—'}</td>
      <td><span class="rock-tag ${ROCK_CLASS[c.rock]||''}">${c.rock}</span></td>
      <td>${c.advance}m</td>
      <td>${c.actualAdvance!=null?c.actualAdvance+'m':'--'}</td>
      <td>${fmtH(c.standardDuration)}</td>
      <td>${fmtH(c.actualDuration)}</td>
      <td>${over==null?'--':`<span class="overrate ${overCls}">${overTxt}</span>`}</td>
      <td><span class="tag ${cycleStatusTag(c.status)}">${c.status}</span></td>
      <td>${cycleActionsHtml(c)}</td>
    </tr>`;
  }
  function cycleActionsHtml(c){
    if(c.status==='草稿') return `<div class="row-actions"><button class="table-link" data-action="open-cycle-edit" data-cid="${c.id}">编辑</button><button class="table-link" data-action="start-cycle" data-cid="${c.id}">开始循环</button><button class="table-link danger-link" data-action="delete-cycle" data-cid="${c.id}">删除</button></div>`;
    if(c.status==='写实中') return `<div class="row-actions"><button class="table-link strong" data-action="enter-cycle" data-cid="${c.id}">进入循环</button><button class="table-link" data-action="view-progress" data-cid="${c.id}">查看进度</button></div>`;
    if(c.status==='待确认') return `<div class="row-actions"><button class="table-link" data-action="view-cycle" data-cid="${c.id}">查看</button><button class="table-link strong" data-action="confirm-cycle" data-cid="${c.id}">确认完成</button></div>`;
    return `<div class="row-actions"><button class="table-link" data-action="view-cycle" data-cid="${c.id}">查看</button></div>`;
  }

  function adminCycles(){
    const f=state.cycleFilters;
    const list=filterProjectCycles();
    const stats=cycleStats(list);
    const total=list.length;
    const totalPages=Math.max(1,Math.ceil(total/state.cyclePageSize));
    if(state.cyclePage>totalPages) state.cyclePage=totalPages;
    const start=(state.cyclePage-1)*state.cyclePageSize;
    const pageData=list.slice(start,start+state.cyclePageSize);
    const faceOpts=f.tunnel&&f.tunnel!=='全部'?faces.filter(x=>x.tunnelId===f.tunnel):faces;
    const headers=['循环编号','隧道','掌子面','围岩等级','标准进尺','实际进尺','标准循环时长','实际循环时长','超时率','状态','操作'];
    return `<div class="page-toolbar"><div class="page-toolbar-left"><h2>循环记录</h2><p>管理掌子面施工循环，查看循环执行状态、实际进尺、循环时长及标准用时情况。</p></div></div>
      <div class="cycle-filters">
        <div class="cf-item"><label>隧道</label><select class="small-control" id="cyf-tunnel">${['全部'].concat(tunnels.map(t=>t.id)).map(id=>`<option value="${id}" ${f.tunnel===id?'selected':''}>${id==='全部'?'全部':tunnels.find(t=>t.id===id).name}</option>`).join('')}</select></div>
        <div class="cf-item"><label>掌子面</label><select class="small-control" id="cyf-face">${['全部'].concat(faceOpts.map(x=>x.id)).map(id=>`<option value="${id}" ${f.face===id?'selected':''}>${id==='全部'?'全部':faceOpts.find(x=>x.id===id).name}</option>`).join('')}</select></div>
        <div class="cf-item"><label>围岩等级</label><select class="small-control" id="cyf-rock">${['全部'].concat(STD_ROCKS).map(r=>`<option ${f.rock===r?'selected':''}>${r}</option>`).join('')}</select></div>
        <div class="cf-item"><label>循环状态</label><select class="small-control" id="cyf-status">${['全部'].concat(CYCLE_STATUSES).map(s=>`<option ${f.status===s?'selected':''}>${s}</option>`).join('')}</select></div>
        <div class="cf-item"><label>时间起</label><input class="small-control" id="cyf-start" type="date" value="${f.startDate}"></div>
        <div class="cf-item"><label>时间止</label><input class="small-control" id="cyf-end" type="date" value="${f.endDate}"></div>
        <div class="cf-item cf-key"><label>循环编号</label><input class="small-control" id="cyf-keyword" value="${f.keyword||''}" placeholder="第38循环 / 完整编号"></div>
      </div>
      <div class="cycle-stats">
        <span>循环总数：<strong>${stats.总数}</strong></span>
        <span>草稿：<strong>${stats.草稿}</strong></span>
        <span>写实中：<strong>${stats.写实中}</strong></span>
        <span>待确认：<strong>${stats.待确认}</strong></span>
        <span>已完成：<strong>${stats.已完成}</strong></span>
      </div>
      <div class="table-card">
        <div class="table-toolbar"><h3>循环记录列表</h3><span class="table-meta">共 ${total} 条</span></div>
        <div class="table-scroll">
        <table class="data-table cycle-table"><thead><tr>${headers.map(h=>`<th>${h}</th>`).join('')}</tr></thead><tbody>${pageData.length?pageData.map(c=>cycleRow(c)).join(''):'<tr><td colspan="11" class="empty-cell">暂无符合条件的循环记录</td></tr>'}</tbody></table>
        </div>
        ${totalPages>1?`<div class="table-pagination"><button class="pg-btn" data-action="cycle-page" data-pg="prev" ${state.cyclePage<=1?'disabled':''}>上一页</button><span class="pg-info">第 ${state.cyclePage} / ${totalPages} 页</span><button class="pg-btn" data-action="cycle-page" data-pg="next" ${state.cyclePage>=totalPages?'disabled':''}>下一页</button></div>`:''}
      </div>
      <div class="cycle-note">
        <div class="note-title">循环记录说明</div>
        <ol>
          <li>施工循环以掌子面为最小写实单元。</li>
          <li>新建循环时根据工序模板、围岩等级及标准进尺自动匹配标准用时。</li>
          <li>正式开始循环时锁定工序结构和标准用时快照。</li>
          <li>循环开始后，工序模板及标准用时后续修改均不影响当前循环。</li>
          <li>同一掌子面同一时间只允许一个循环处于写实中。</li>
          <li>标准进尺为标准用时匹配条件，实际进尺在循环结束时确认，两者允许不同。</li>
          <li>月度计划和资源配置缺失不影响循环正常开始。</li>
          <li>已完成循环如需修改，应通过数据修正功能处理。</li>
        </ol>
      </div>`;
  }

  function cyclePreviewMains(summary){
    return summary.mains.map((m,mi)=>`<div class="cy-pm"><div class="cy-pm-head"><span class="mp-index">${String(mi+1).padStart(2,'0')}</span><span class="cy-pm-name">${m.name}</span><span class="cy-pm-sum">合计 ${m.total.toFixed(1)}h</span></div><div class="cy-pm-subs">${m.subs.map(s=>`<div class="cy-sub"><span>${s.name}</span><span class="cy-sub-dur ${s.hours==null?'missing':''}">${s.hours==null?'未配置':s.hours.toFixed(1)+'h'}</span></div>`).join('')}</div></div>`).join('');
  }

  function cycleModal(){
    if(!state.cycleModalOpen) return '';
    const f=state.cycleForm;
    const editing=state.cycleModalMode==='edit';
    const tplList=workTemplates.filter(t=>t.status==='启用');
    const tpl=workTemplates.find(t=>t.id===f.templateId);
    const faceList=f.tunnelId&&f.tunnelId!=='全部'?faces.filter(x=>x.tunnelId===f.tunnelId):faces;
    const advs=(tpl&&f.rock)?[...new Set(standardPlans.filter(p=>p.templateId===f.templateId&&p.rock===f.rock).map(p=>p.advance))].sort((a,b)=>a-b):[];
    const plan=(tpl&&f.rock&&f.advance)?matchProjectPlan(f.templateId,f.rock,+f.advance):null;
    const eff=plan?planEffStatus(plan):null;
    const summary=plan?planSummary(plan):null;
    const blocked=!plan||eff!=='启用';
    const suggested=editing&&state.cycleEditId?(function(){const ec=projectCycles.find(x=>x.id===state.cycleEditId);return ec?ec.id:cycleSuggestedCode(f.faceId);})():cycleSuggestedCode(f.faceId);
    return `<section class="modal wide ${state.cycleModalOpen?'open':''}" aria-modal="true">
      <div class="modal-head"><h3>${editing?'编辑施工循环':'新建施工循环'}</h3><button class="icon-btn" data-action="close-cycle-modal">×</button></div>
      <div class="modal-body">
        <div class="form-section-title">基本信息</div>
        <div class="two-col">
          <div class="form-field"><label>隧道 <span class="required">*</span></label><select class="form-control" id="cy-tunnel">${tunnels.map(t=>`<option value="${t.id}" ${f.tunnelId===t.id?'selected':''}>${t.name}</option>`).join('')}</select></div>
          <div class="form-field"><label>掌子面 <span class="required">*</span></label><select class="form-control" id="cy-face">${faceList.map(x=>`<option value="${x.id}" ${f.faceId===x.id?'selected':''}>${x.name}</option>`).join('')}</select></div>
          <div class="form-field"><label>循环编号</label><input class="form-control" value="${suggested}" readonly></div>
          <div class="form-field"><label>围岩等级 <span class="required">*</span></label><select class="form-control" id="cy-rock">${STD_ROCKS.map(r=>`<option ${f.rock===r?'selected':''}>${r}</option>`).join('')}</select></div>
          <div class="form-field"><label>标准进尺 <span class="required">*</span></label><select class="form-control" id="cy-advance">${advs.length?advs.map(a=>`<option value="${a}" ${+f.advance===a?'selected':''}>${a}m</option>`).join(''):'<option value="">请先选择模板与围岩等级</option>'}</select></div>
          <div class="form-field"><label>工序模板 <span class="required">*</span></label><select class="form-control" id="cy-template">${tplList.map(t=>`<option value="${t.id}" ${f.templateId===t.id?'selected':''}>${t.name}</option>`).join('')}</select></div>
        </div>
        <div class="cy-match ${blocked?'warn':'ok'}">
          ${plan?(eff==='启用'?`<span class="tag green">标准用时已匹配 · 启用</span><span class="cy-match-txt">${tpl.name} / ${f.rock} / ${f.advance}m · 标准循环时长 <strong>${summary.circle.toFixed(1)}h</strong></span>`:`<span class="tag orange">${eff==='停用'?'标准用时停用':'标准用时待完善'}</span><span class="cy-match-txt">当前 ${f.rock} / ${f.advance}m 标准用时尚未完善，请先完成标准用时配置。</span>`):`<span class="tag gray">未匹配</span><span class="cy-match-txt">当前工序模板下尚未配置 ${f.rock||''} / ${f.advance||''}m 的标准用时，请先完成标准用时配置。</span>`}
        </div>
        ${blocked?`<div class="cy-match-note">可保存为草稿，但<b>不允许开始循环</b>。 <button class="table-link" data-action="go-standard">前往标准用时</button></div>`:''}
        ${summary?`<div class="form-section-title">本循环工序预览</div><div class="cy-preview">${cyclePreviewMains(summary)}</div>`:''}
      </div>
      <div class="modal-foot"><button class="secondary-btn" data-action="close-cycle-modal">取消</button><button class="ghost-btn" data-action="save-cycle-draft">保存草稿</button><button class="primary-btn" data-action="save-cycle-start">保存并开始循环</button></div>
    </section>`;
  }

  function cycleSummaryModal(){
    if(!state.cycleSummaryId) return '';
    const c=projectCycles.find(x=>x.id===state.cycleSummaryId); if(!c) return '';
    const tunnel=tunnels.find(t=>t.id===c.tunnelId); const face=faces.find(x=>x.id===c.faceId);
    const over=c.actualDuration!=null?((c.actualDuration-c.standardDuration)/c.standardDuration*100):null;
    const infoRow=(l,v)=>`<div class="info-row readonly"><label>${l}</label><div class="info-value">${v||'—'}</div></div>`;
    return `<section class="modal ${state.cycleSummaryId?'open':''}" aria-modal="true">
      <div class="modal-head"><h3>循环详情（只读）</h3><button class="icon-btn" data-action="close-cycle-summary">×</button></div>
      <div class="modal-body">
        <div class="tw-info-grid">
          ${infoRow('循环编号',c.loopNo+'<div class="loop-sub">'+c.id+'</div>')}
          ${infoRow('隧道',tunnel?tunnel.name:'—')}
          ${infoRow('掌子面',face?face.name:'—')}
          ${infoRow('围岩等级',c.rock)}
          ${infoRow('标准进尺',c.advance+'m')}
          ${infoRow('实际进尺',c.actualAdvance!=null?c.actualAdvance+'m':'—')}
          ${infoRow('循环开始时间',c.startTime||'—')}
          ${infoRow('循环结束时间',c.endTime||'—')}
          ${infoRow('标准循环时长',fmtH(c.standardDuration))}
          ${infoRow('实际循环时长',fmtH(c.actualDuration))}
          ${infoRow('超时率',over==null?'—':((over>0?'+':'')+over.toFixed(1)+'%'))}
          ${infoRow('状态','<span class="tag '+cycleStatusTag(c.status)+'">'+c.status+'</span>')}
        </div>
        ${c.snapshot?`<div class="form-section-title">工序结构快照（开始循环时锁定）</div><div class="cy-preview">${cyclePreviewMains({mains:c.snapshot.mains.map(m=>({name:m.name,total:m.subs.reduce((a,b)=>a+(b.hours||0),0),subs:m.subs}))})}</div>`:`<div class="info-strip" style="margin-top:10px">草稿尚未开始，暂无工序快照；开始循环后将锁定工序结构与标准用时。</div>`}
      </div>
      <div class="modal-foot"><button class="secondary-btn" data-action="close-cycle-summary">关闭</button></div>
    </section>`;
  }

  function syncCycleForm(){
    const f=state.cycleForm;
    const t=$('#cy-tunnel'); if(t) f.tunnelId=t.value;
    const x=$('#cy-face'); if(x) f.faceId=x.value;
    const r=$('#cy-rock'); if(r) f.rock=r.value;
    const a=$('#cy-advance'); if(a) f.advance=a.value;
    const tp=$('#cy-template'); if(tp) f.templateId=tp.value;
  }
  function openNewCycle(){
    const t0=tunnels[0];
    const f0=faces.find(f=>f.tunnelId===t0.id)||faces[0];
    const tpl0=f0.defaultTemplateId?workTemplates.find(t=>t.id===f0.defaultTemplateId):workTemplates.find(t=>t.status==='启用');
    const rock0='IV级';
    const advs=tpl0?[...new Set(standardPlans.filter(p=>p.templateId===tpl0.id&&p.rock===rock0).map(p=>p.advance))].sort((a,b)=>a-b):[];
    state.cycleModalMode='add'; state.cycleEditId=null;
    state.cycleForm={tunnelId:t0.id,faceId:f0.id,rock:rock0,templateId:tpl0?tpl0.id:'',advance:advs.length?advs[advs.length-1]:''};
    state.cycleModalOpen=true; render();
  }
  function openCycleEdit(id){
    const c=projectCycles.find(x=>x.id===id); if(!c) return;
    state.cycleModalMode='edit'; state.cycleEditId=id;
    state.cycleForm={tunnelId:c.tunnelId,faceId:c.faceId,rock:c.rock,advance:c.advance,templateId:c.templateId};
    state.cycleModalOpen=true; render();
  }
  function saveCycleDraft(){
    syncCycleForm(); const f=state.cycleForm;
    if(!f.tunnelId||!f.faceId||!f.rock||!f.advance||!f.templateId){ showToast('请完整填写必填项（隧道/掌子面/围岩等级/标准进尺/工序模板）'); return; }
    const plan=matchProjectPlan(f.templateId,f.rock,+f.advance);
    if(state.cycleModalMode==='edit'&&state.cycleEditId){
      const o=projectCycles.find(x=>x.id===state.cycleEditId);
      if(o) Object.assign(o,{tunnelId:f.tunnelId,faceId:f.faceId,rock:f.rock,advance:+f.advance,templateId:f.templateId,standardPlanId:plan?plan.id:null,standardDuration:plan?planSummary(plan).circle:null});
      showToast('草稿已更新');
    } else {
      const id=cycleSuggestedCode(f.faceId);
      projectCycles.push({id,loopNo:id.split('-').pop(),tunnelId:f.tunnelId,faceId:f.faceId,rock:f.rock,advance:+f.advance,templateId:f.templateId,standardPlanId:plan?plan.id:null,standardDuration:plan?planSummary(plan).circle:null,createdAt:'2026-08-'+String(new Date().getDate()).padStart(2,'0'),status:'草稿',actualAdvance:null,actualDuration:null,startTime:null,endTime:null});
      showToast('已保存为草稿');
    }
    state.cycleModalOpen=false; render();
  }
  function saveCycleStart(){
    syncCycleForm(); const f=state.cycleForm;
    if(!f.tunnelId||!f.faceId||!f.rock||!f.advance||!f.templateId){ showToast('请完整填写必填项'); return; }
    const cand={tunnelId:f.tunnelId,faceId:f.faceId,rock:f.rock,advance:+f.advance,templateId:f.templateId};
    const v=startCycleValidation(cand);
    if(!v.ok){ state.cycleBlockModalOpen=true; state.cycleBlockMsg=v.msg; state.cycleModalOpen=false; render(); return; }
    const plan=matchProjectPlan(f.templateId,f.rock,+f.advance);
    const snap=cycleSnapshot(plan);
    const now=new Date();
    if(state.cycleModalMode==='edit'&&state.cycleEditId){
      const o=projectCycles.find(x=>x.id===state.cycleEditId);
      if(o) Object.assign(o,{tunnelId:f.tunnelId,faceId:f.faceId,rock:f.rock,advance:+f.advance,templateId:f.templateId,standardPlanId:plan.id,standardDuration:snap.standardDuration,status:'写实中',startTime:fmtNow(now),snapshot:snap});
      showToast('已生成工序与标准用时快照，循环进入写实中');
    } else {
      const id=cycleSuggestedCode(f.faceId);
      projectCycles.push({id,loopNo:id.split('-').pop(),tunnelId:f.tunnelId,faceId:f.faceId,rock:f.rock,advance:+f.advance,templateId:f.templateId,standardPlanId:plan.id,standardDuration:snap.standardDuration,createdAt:'2026-08-'+String(now.getDate()).padStart(2,'0'),status:'写实中',actualAdvance:null,actualDuration:null,startTime:fmtNow(now),endTime:null,snapshot:snap});
      showToast('已生成工序与标准用时快照，循环进入写实中');
    }
    state.cycleModalOpen=false; render();
  }
  function startDraftCycle(id){
    const c=projectCycles.find(x=>x.id===id); if(!c) return;
    const cand={tunnelId:c.tunnelId,faceId:c.faceId,rock:c.rock,advance:c.advance,templateId:c.templateId};
    const v=startCycleValidation(cand);
    if(!v.ok){ state.cycleBlockModalOpen=true; state.cycleBlockMsg=v.msg; render(); return; }
    const plan=matchProjectPlan(c.templateId,c.rock,c.advance);
    c.standardPlanId=plan.id; c.standardDuration=cycleSnapshot(plan).standardDuration; c.status='写实中'; c.startTime=fmtNow(new Date()); c.snapshot=cycleSnapshot(plan);
    render(); showToast('已生成工序与标准用时快照，循环进入写实中');
  }
  function deleteCycle(id){
    const c=projectCycles.find(x=>x.id===id); if(!c) return;
    if(c.status!=='草稿'){ showToast('仅草稿状态循环可删除，已进入写实的循环不可直接删除。'); return; }
    askConfirm('删除循环草稿','确认删除当前循环草稿？删除后不可恢复。',()=>{ projectCycles=projectCycles.filter(x=>x.id!==id); render(); showToast('已删除'); });
  }
  /* ==================== 循环详情页（查看 / 确认，PC 只读为主） ==================== */
  function addTimeStr(t,h){
    if(!t||h==null) return null;
    const [d,tt]=t.split(' ');
    const [hh,mm]=tt.split(':').map(Number);
    const dd=new Date(d+'T00:00:00');
    dd.setMinutes(dd.getMinutes()+hh*60+mm+Math.round(h*60));
    const p=n=>String(n).padStart(2,'0');
    return dd.getFullYear()+'-'+p(dd.getMonth()+1)+'-'+p(dd.getDate())+' '+p(dd.getHours())+':'+p(dd.getMinutes());
  }
  function diffH(a,b){ const da=new Date(a.replace(' ','T')+':00'); const db=new Date(b.replace(' ','T')+':00'); return (db-da)/3600000; }
  function nowStr(){ const d=new Date(); const p=n=>String(n).padStart(2,'0'); return d.getFullYear()+'-'+p(d.getMonth()+1)+'-'+p(d.getDate())+' '+p(d.getHours())+':'+p(d.getMinutes()); }
  function nowHMS(){ const d=new Date(); const p=n=>String(n).padStart(2,'0'); return p(d.getHours())+':'+p(d.getMinutes())+':'+p(d.getSeconds()); }

  function cycleExec(c){
    if(!c||c.status==='草稿') return null;
    const mains=(c.snapshot?c.snapshot.mains:(()=>{
      const s=matchProjectPlan(c.templateId,c.rock,c.advance)?planSummary(matchProjectPlan(c.templateId,c.rock,c.advance)):null;
      return s?s.mains.map(m=>({name:m.name,subs:m.subs.map(ss=>({name:ss.name,hours:ss.hours}))})):[];
    })()).map(m=>({name:m.name,subs:m.subs.map(s=>({name:s.name,hours:s.hours}))}));
    const loop=loopNum(c);
    const startTime=c.startTime||'2026-08-25 08:10';
    const isRunning=c.status==='写实中';
    const running=isRunning&&loop===39;
    const now=nowStr();
    let cur=startTime;
    // 已完成/待确认：先按标准时长+抖动生成原始占用，再按 c.actualDuration 归一，保证与列表一致
    const planRaw=[]; mains.forEach(m=>m.subs.forEach(s=>planRaw.push((s.hours||0)*(0.88+(((loop*7+planRaw.length*5)%11)/10)*0.6))));
    const sumRaw=planRaw.reduce((a,b)=>a+b,0);
    const scale=((c.corrBaseDuration||c.actualDuration)&&sumRaw>0)?(c.corrBaseDuration||c.actualDuration)/sumRaw:1;
    const out={mains:[],totals:{std:0,occupy:0,interrupt:0,effective:0,count:0,done:0,interruptsCount:0,active:null}};
    let globalIdx=0;
    mains.forEach((m,mi)=>{
      const subs=[]; let mStd=0,mOcc=0,mInt=0,mEff=0,mSt='todo';
      m.subs.forEach((s,si)=>{
        globalIdx++;
        const std=s.hours||0;
        let st='todo',start=null,end=null,occupy=0,interrupts=[];
        if(isRunning){
          if(running){
            if(globalIdx===1){st='done';start=cur;occupy=0.6;end=addTimeStr(start,occupy);cur=end;}
            else if(globalIdx===2){st='done';start=cur;occupy=0.9;end=addTimeStr(start,occupy);cur=end;}
            else if(globalIdx===3){st='active';start=cur;occupy=Math.max(0,diffH(start,now));end=null;cur=now;
              interrupts=[{cat:'设备故障',reason:'凿岩台车',code:'GZ-01',detail:'凿岩台车液压系统异常',start:addTimeStr(start,Math.max(0,occupy-0.5)),end:now,minutes:0.5}];}
            else{st='todo';}
          } else {
            if(globalIdx===1){st='active';start=cur;occupy=Math.max(0,diffH(start,now));end=null;cur=now;}
            else{st='todo';}
          }
        } else {
          occupy=Math.round(planRaw[globalIdx-1]*scale*10)/10;
          start=cur; end=addTimeStr(start,occupy); cur=end; st='done';
          if((loop+globalIdx)%4===1){
            const pool=[['工序衔接','等材料','XJ-02','等待钻杆材料到场'],['设备故障','凿岩台车','GZ-01','凿岩台车液压系统异常'],['工序衔接','等设备','XJ-03','装载机调拨未到位'],['风水电保障','停电','BZ-03','洞内电力中断'],['工序交叉','仰拱施工占道','JX-02','仰拱施工占用运输通道'],['欠挖处理','欠挖处理','QW-01','断面欠挖需补炮处理'],['设备故障','出渣车','GZ-05','出渣车变速箱故障'],['风水电保障','停风','BZ-01','高压风管停风'],['安全质量问题','安全隐患停工','AZ-01','掌子面危石处理停工'],['外部环境','各类检查停工','WB-03','专项检查现场停工']];
            const idx=((loop*3+globalIdx*5)%10);
            const it0=pool[idx];
            const mins=Math.round(occupy*(0.10+((loop*3+globalIdx)%5)/22)*10)/10;
            const intStart=addTimeStr(start,Math.max(0,occupy-mins));
            interrupts=[{cat:it0[0],reason:it0[1],code:it0[2],detail:it0[3],start:intStart,end:addTimeStr(intStart,mins),minutes:mins}];
            if((loop+globalIdx*2)%7===3){
              const it1=pool[(idx+4)%10];
              const mins2=Math.round(occupy*(0.06+((loop*5+globalIdx)%4)/30)*10)/10;
              const i2s=addTimeStr(start,Math.max(0,occupy-mins-mins2));
              interrupts.push({cat:it1[0],reason:it1[1],code:it1[2],detail:it1[3],start:i2s,end:addTimeStr(i2s,mins2),minutes:mins2});
            }
          }
        }
        if(st!=='todo'){
          const tk=m.name+'|'+s.name;
          const to=c.timeOverrides&&c.timeOverrides[tk];
          if(to){ start=to.start; end=to.end; occupy=Math.max(0,Math.round(diffH(to.start,to.end)*10)/10); cur=end; }
          if(c.interruptOverrides&&interrupts.length){
            interrupts=interrupts.map((it,ii)=>{
              const o=c.interruptOverrides[m.name+'|'+s.name+'|'+ii];
              if(!o) return it;
              const n=Object.assign({},it,o);
              n.minutes=Math.max(0,Math.round(diffH(n.start,n.end)*10)/10);
              return n;
            });
          }
        }
        const intSum=interrupts.reduce((a,b)=>a+b.minutes,0);
        const eff=st==='todo'?0:Math.round(Math.max(0,occupy-intSum)*10)/10;
        subs.push({name:s.name,hours:std,status:st,start,end,occupy,interrupt:intSum,effective:eff,interrupts});
        mStd+=std; mOcc+=occupy; mInt+=intSum; mEff+=eff;
        if(st==='active'){mSt='active'; if(!out.totals.active) out.totals.active={main:mi,sub:si,name:s.name};}
        else if(st==='done'&&mSt==='todo') mSt='done';
      });
      out.mains.push({name:m.name,status:mSt,std:mStd,occupy:mOcc,interrupt:mInt,effective:mEff,subs});
      out.totals.std+=mStd; out.totals.occupy+=mOcc; out.totals.interrupt+=mInt; out.totals.effective+=mEff;
      out.totals.count+=subs.length;
      out.totals.done+=subs.filter(s=>s.status==='done').length;
      out.totals.interruptsCount+=subs.reduce((a,s)=>a+s.interrupts.length,0);
    });
    out.totals.over=out.totals.occupy-out.totals.std;
    out.totals.overRate=out.totals.std?out.totals.over/out.totals.std*100:0;
    return out;
  }

  function cycleDetailPage(){
    const c=projectCycles.find(x=>x.id===state.cycleDetailId);
    if(!c){ state.cycleDetailId=null; return adminCycles(); }
    const tunnel=tunnels.find(t=>t.id===c.tunnelId); const face=faces.find(x=>x.id===c.faceId);
    const exec=cycleExec(c);
    return `<div class="cycle-detail">
      <div class="cd-top">
        <button class="cd-back" data-action="back-cycle-list">← 返回循环记录</button>
        <div class="cd-crumb"><span>循环记录 / ${c.loopNo}</span><span class="tag ${cycleStatusTag(c.status)}">${c.status}</span></div>
      </div>
      ${cycleDetailOverview(c,tunnel,face,exec)}
      ${c.status==='写实中'?cycleDetailProgress(c,exec):''}
      ${c.status==='草稿'?cycleDetailDraft(c):cycleDetailMains(c,exec)}
      ${c.status==='待确认'?cycleResultSection(c,exec):''}
      ${c.status==='写实中'?'<div class="info-strip cd-note">PC 端仅查看现场写实进度；工序开始/结束与中断记录由小程序现场端完成，如发现数据错误请通过「数据修正」处理。</div>':''}
      ${c.status==='已完成'?'<div class="info-strip cd-note">已完成循环数据只读，已纳入掌子面开累进尺、月度进尺及循环统计；如需修改历史数据，请通过「数据修正」统一处理。</div>':''}
    </div>`;
  }

  function cycleDetailOverview(c,tunnel,face,exec){
    const running=c.status==='写实中';
    const elapsed=running&&c.startTime?Math.max(0,diffH(c.startTime,nowStr())):null;
    const info=(l,v)=>`<div class="cd-info"><label>${l}</label><div class="cd-info-v">${v||'—'}</div></div>`;
    const tplName=c.snapshot?c.snapshot.templateName:((workTemplates.find(t=>t.id===c.templateId)||{}).name||'—');
    const stdTxt=(c.snapshot?c.snapshot.rock+' / '+c.snapshot.advance+'m':c.rock+' / '+c.advance+'m');
    return `<div class="cd-overview">
      <div class="cd-ov-head">
        <div><div class="cd-ov-title"><strong>${c.loopNo}</strong><span class="loop-sub">${c.id}</span></div>
        <div class="cd-ov-sub">${tunnel?tunnel.name:'—'} / ${face?face.name:'—'}</div></div>
        <div class="cd-ov-actions"><span class="cd-ov-time">最近更新 <strong>${nowHMS()}</strong></span><button class="ghost-btn" data-action="cycle-refresh">刷新</button></div>
      </div>
      <div class="cd-ov-grid">
        ${info('围岩等级',`<span class="rock-tag ${ROCK_CLASS[c.rock]||''}">${c.rock}</span>`)}
        ${info('标准进尺',c.advance+'m')}
        ${info('实际进尺',c.actualAdvance!=null?c.actualAdvance+'m':'--')}
        ${info('标准循环时长',fmtH(c.standardDuration))}
        ${info('循环开始时间',c.startTime||'--')}
        ${info('循环结束时间',c.endTime||'--')}
        ${running?info('当前已执行时长',fmtH(elapsed)):info('实际循环时长',fmtH(c.actualDuration))}
        ${info('工序模板',tplName+'<div class="loop-sub">模板快照 · 循环开始时版本</div>')}
        ${info('标准用时',stdTxt+'<div class="loop-sub">标准用时快照 · 循环开始时版本</div>')}
        ${running&&exec?info('执行进度',exec.totals.done+' / '+exec.totals.count+' 子工序'):''}
      </div>
    </div>`;
  }

  function cycleDetailProgress(c,exec){
    if(!exec) return '';
    const active=exec.totals.active;
    const total=exec.totals.count, done=exec.totals.done;
    const mainIdx=active?active.main:0;
    const pct=total?Math.round(done/total*100):0;
    const stage=exec.mains[mainIdx]?exec.mains[mainIdx].name:'—';
    const cur=active?active.name:'—';
    return `<div class="cd-progress">
      <div class="cd-prog-row">
        <span>当前阶段：<strong>${stage}</strong></span>
        <span>当前工序：<strong class="cd-cur-name">${cur}</strong></span>
        <span>主工序进度：${mainIdx+1} / ${exec.mains.length}</span>
        <span>子工序进度：${done} / ${total}</span>
      </div>
      <div class="cd-bar"><div class="cd-bar-fill" style="width:${pct}%"></div><span class="cd-bar-txt">${pct}%</span></div>
      <div class="cd-stage-track">${exec.mains.map((m,i)=>`<span class="cd-stage ${i<mainIdx?'done':i===mainIdx?'cur':''}">${i<mainIdx?'✓':i===mainIdx?'●':'○'} ${m.name}</span>`).join('')}</div>
    </div>`;
  }

  function cycleDetailDraft(c){
    const plan=matchProjectPlan(c.templateId,c.rock,c.advance);
    const eff=plan?planEffStatus(plan):null;
    const summary=plan?planSummary(plan):null;
    return `<div class="cd-block">
      <div class="cd-block-head"><h3>工序结构预览</h3><span class="cd-hint">草稿尚未开始，暂无现场执行记录；开始循环后将锁定工序结构与标准用时快照。</span></div>
      <div class="cd-match ${eff==='启用'?'ok':'warn'}">
        ${plan?(eff==='启用'?`<span class="tag green">标准用时 · 启用</span><span>${plan.rock} / ${plan.advance}m · 标准循环时长 <strong>${summary.circle.toFixed(1)}h</strong></span>`:`<span class="tag orange">标准用时${eff==='停用'?'停用':'待完善'}</span><span>当前 ${plan.rock} / ${plan.advance}m 标准用时尚未完善，可保存草稿，但不允许开始循环。</span>`):`<span class="tag gray">未匹配</span><span>尚未配置 ${c.rock} / ${c.advance}m 的标准用时，请先完成标准用时配置。</span>`}
      </div>
      ${summary?`<div class="cy-preview" style="margin-top:12px">${cyclePreviewMains(summary)}</div>`:''}
      <div class="cd-block-actions"><button class="ghost-btn" data-action="open-cycle-edit" data-cid="${c.id}">编辑</button><button class="primary-btn" data-action="start-cycle" data-cid="${c.id}">开始循环</button></div>
    </div>`;
  }

  function cycleDetailMains(c,exec){
    if(!exec) return '';
    return `<div class="cd-block">
      <div class="cd-block-head"><h3>工序执行时间轴</h3><span class="cd-hint">按主工序分组 · 展示本循环工序快照（循环开始时锁定）</span></div>
      <div class="cd-mains">${exec.mains.map((m,mi)=>cycleMainCard(c,exec,m,mi)).join('')}</div>
      ${cycleDetailSummary(c,exec)}
    </div>`;
  }

  function cycleMainCard(c,exec,m,mi){
    const active=m.status==='active';
    const stTxt=active?'进行中':m.status==='done'?'已完成':'未开始';
    const stCls=active?'blue':m.status==='done'?'green':'gray';
    const stat=(active||m.status==='done')?`<span class="cd-main-stat">实际占用 ${m.occupy.toFixed(1)}h · 中断 ${m.interrupt.toFixed(1)}h · 有效 ${m.effective.toFixed(1)}h${m.status==='done'&&m.occupy-m.std>0.5?` · <span class="cd-warn-txt">超标准 ${(m.occupy-m.std).toFixed(1)}h</span>`:''}</span>`:'';
    return `<div class="cd-main ${active?'active':''}">
      <div class="cd-main-head">
        <span class="mp-index">${String(mi+1).padStart(2,'0')}</span>
        <span class="cd-main-name">${m.name}</span>
        <span class="tag ${stCls}">${stTxt}</span>
        <span class="cd-main-dur">标准 ${m.std.toFixed(1)}h</span>
        ${stat}
      </div>
      <div class="cd-subs">${m.subs.map((s,si)=>cycleSubRow(c,exec,s,mi,si)).join('')}</div>
    </div>`;
  }

  function cycleSubRow(c,exec,s,mi,si){
    const icon=s.status==='done'?'✓':s.status==='active'?'●':'○';
    const cls=s.status==='done'?'done':s.status==='active'?'active':'todo';
    const timeTxt=s.status==='done'?`${(s.start||'').slice(11)} → ${(s.end||'').slice(11)}`:s.status==='active'?`${(s.start||'').slice(11)} 开始`:'';
    const warn=(s.status==='done'&&s.hours&&s.occupy-s.hours>0.5)?`<div class="cd-warn-line">⚠ 实际用时超过标准用时 ${(s.occupy-s.hours).toFixed(1)}h，请确认是否存在未记录中断或时间填写异常。</div>`:(s.status==='done'&&s.hours&&s.occupy<s.hours*0.5)?`<div class="cd-warn-line">⚠ 实际用时明显低于标准用时，请确认工序时间是否准确。</div>`:'';
    const hasInt=s.interrupts&&s.interrupts.length;
    return `<div class="cd-sub ${cls}">
      <div class="cd-sub-main">
        <span class="cd-ic ${cls}">${icon}</span>
        <span class="cd-sub-no">${String(si+1).padStart(2,'0')}</span>
        <span class="cd-sub-name">${s.name}</span>
        <span class="cd-sub-std">标准 ${s.hours?fmtH(s.hours):'未配置'}</span>
        ${s.status!=='todo'?`<span class="cd-sub-time">${timeTxt}</span>`:''}
        ${s.status!=='todo'?`<span class="cd-sub-stat">占用 ${fmtH(s.occupy)} · 中断 ${fmtH(s.interrupt)} · 有效 ${fmtH(s.effective)}</span>`:''}
        ${s.status==='active'&&s.interrupts?`<span class="cd-sub-active-stat">当前已执行 ${fmtH(s.occupy)} · 中断 ${s.interrupts.length}次 ${fmtH(s.interrupt)}</span>`:''}
        <span class="tag ${s.status==='done'?'green':s.status==='active'?'blue':'gray'} cd-sub-tag">${s.status==='done'?'已完成':s.status==='active'?'进行中':'未开始'}</span>
      </div>
      ${warn}
      ${hasInt?`<details class="cd-int">
        <summary>中断记录：${s.interrupts.length}次 · 累计 ${fmtH(s.interrupt)}</summary>
        <div class="cd-int-list">${s.interrupts.map((it,i)=>`<div class="cd-int-item">
          <span class="cd-int-no">${i+1}</span>
          <div class="cd-int-body">
            <div class="cd-int-title">${it.cat} / ${it.reason} <span class="loop-sub">${it.code}</span></div>
            <div class="cd-int-time">${(it.start||'').slice(5)} → ${(it.end||'').slice(5)} · ${fmtH(it.minutes)}</div>
            <div class="cd-int-detail">${it.detail}</div>
          </div>
        </div>`).join('')}</div>
      </details>`:''}
    </div>`;
  }

  function cycleDetailSummary(c,exec){
    const t=exec.totals;
    const over=c.actualDuration!=null?c.actualDuration-c.standardDuration:t.over;
    const overRate=over!=null&&c.standardDuration?over/c.standardDuration*100:0;
    const item=(l,v,extra='')=>`<div class="cd-sum-item"><label>${l}</label><div class="${extra}">${v}</div></div>`;
    return `<div class="cd-summary">
      <h3>循环汇总</h3>
      <div class="cd-sum-grid">
        ${item('标准循环时长',fmtH(c.standardDuration))}
        ${item('实际循环时长',fmtH(c.actualDuration!=null?c.actualDuration:t.occupy))}
        ${item('累计中断',fmtH(t.interrupt))}
        ${item('有效施工',fmtH(t.effective))}
        ${item('超标准',(t.occupy-t.std>0?'+':'')+(t.occupy-t.std).toFixed(1)+'h')}
        ${item('循环超时率',`<span class="overrate ${overrateClass(overRate)}">${overRate>0?'+':''}${overRate.toFixed(1)}%</span>`)}
        ${item('实际进尺',c.actualAdvance!=null?c.actualAdvance+'m':'--')}
        ${item('中断次数',t.interruptsCount+'次')}
      </div>
    </div>`;
  }

  function cycleResultSection(c,exec){
    const t=exec?exec.totals:null;
    const over=c.actualDuration!=null?c.actualDuration-c.standardDuration:0;
    const overRate=over!=null&&c.standardDuration?over/c.standardDuration*100:0;
    const item=(l,v,extra='')=>`<div class="cd-result-item"><label>${l}</label><div class="${extra}">${v}</div></div>`;
    return `<div class="cd-block cd-result">
      <div class="cd-block-head"><h3>循环结果确认</h3><span class="cd-hint">所有现场工序已结束，请核对实际进尺并确认循环完成。</span></div>
      <div class="cd-result-grid">
        ${item('标准进尺',c.advance+'m')}
        ${item('实际进尺',`<div class="cd-adv-input"><input class="small-control" id="cd-advance" value="${state.cycleConfirmInput}" placeholder="请输入实际进尺"> m</div>`)}
        ${item('循环开始时间',c.startTime||'--')}
        ${item('循环结束时间',c.endTime||'--')}
        ${item('标准循环时长',fmtH(c.standardDuration))}
        ${item('实际循环时长',fmtH(c.actualDuration))}
        ${item('累计中断',t?fmtH(t.interrupt):'--')}
        ${item('循环超时率',`<span class="overrate ${overrateClass(overRate)}">${overRate>0?'+':''}${overRate.toFixed(1)}%</span>`)}
      </div>
      <div class="cd-block-actions"><button class="primary-btn" data-action="confirm-cycle" data-cid="${c.id}">确认循环完成</button></div>
    </div>`;
  }

  function confirmCycleChecks(c,adv){
    const exec=cycleExec(c);
    const active=exec?exec.mains.some(m=>m.subs.some(s=>s.status==='active')):false;
    const openInt=exec?exec.mains.some(m=>m.subs.some(s=>s.interrupts.some(it=>!it.end))):false;
    const advOk=adv!==null&&adv!==undefined&&adv!==''&&!isNaN(parseFloat(adv));
    const endOk=!!(c.endTime||(exec&&exec.totals.occupy>0));
    const checks=[
      {label:'所有有效工序均已结束',ok:!active,msg:'仍存在进行中的工序，请等待所有工序结束后再确认。'},
      {label:'不存在未结束的中断记录',ok:!openInt,msg:'当前循环存在未结束的中断记录，请先完成现场中断记录。'},
      {label:'实际进尺已填写并核对',ok:advOk,msg:'请填写并核对实际进尺。'},
      {label:'循环结束时间有效',ok:endOk,msg:'循环结束时间无效，请先完成现场写实。'}
    ];
    return {checks,allOk:checks.every(x=>x.ok)};
  }

  function confirmCycleModal(){
    if(!state.cycleConfirmOpen) return '';
    const c=projectCycles.find(x=>x.id===state.cycleConfirmId); if(!c) return '';
    const adv=state.cycleConfirmInput;
    const r=confirmCycleChecks(c,adv);
    return `<section class="modal ${state.cycleConfirmOpen?'open':''}" aria-modal="true">
      <div class="modal-head"><h3>确认循环完成</h3><button class="icon-btn" data-action="close-confirm-cycle">×</button></div>
      <div class="modal-body">
        <div class="cc-cycle">${c.loopNo} <span class="loop-sub">${c.id}</span> · ${c.rock} / ${c.advance}m · 标准 ${fmtH(c.standardDuration)}</div>
        <div class="cc-checks">${r.checks.map((ch,i)=>`<div class="cc-check ${ch.ok?'ok':'fail'}"><span class="cc-ic">${ch.ok?'✓':'✕'}</span><span>${i+1}. ${ch.label}</span>${ch.ok?'':'<span class="cc-msg">'+ch.msg+'</span>'}</div>`).join('')}</div>
        <div class="form-field" style="margin-top:14px"><label>实际进尺（m）<span class="required">*</span></label><input class="form-control" id="cc-advance" value="${adv}" placeholder="请输入现场核对后的实际进尺，例如 3.4"></div>
        <div class="info-strip" style="margin-top:10px">确认完成后：实际进尺将计入掌子面开累进尺与本月实际进尺，循环进入正式统计。</div>
      </div>
      <div class="modal-foot"><button class="secondary-btn" data-action="close-confirm-cycle">取消</button><button class="primary-btn" data-action="confirm-cycle-submit">确认完成</button></div>
    </section>`;
  }

  function confirmCycleSubmit(){
    const c=projectCycles.find(x=>x.id===state.cycleConfirmId); if(!c) return;
    const adv=parseFloat(state.cycleConfirmInput);
    const r=confirmCycleChecks(c,state.cycleConfirmInput);
    if(!r.allOk){ const bad=r.checks.find(x=>!x.ok); showToast(bad?bad.msg:'校验未通过，无法确认循环完成'); return; }
    const face=faces.find(f=>f.id===c.faceId);
    const oldAdv=face?face.advance:0;
    c.status='已完成'; c.actualAdvance=adv;
    if(!c.endTime) c.endTime=addTimeStr(c.startTime,c.actualDuration)||fmtNow(new Date());
    if(!c.actualDuration){ const ex=cycleExec(c); c.actualDuration=ex?Math.round(ex.totals.occupy*10)/10:null; }
    if(face){ face.advance=Math.round((oldAdv+adv)*10)/10; }
    state.cycleConfirmOpen=false; render();
    showToast('循环已确认完成，实际进尺 '+adv+'m 已计入掌子面开累进尺（'+oldAdv+'m → '+face.advance+'m）');
  }

  /* ==================== 工序分析 ==================== */
  function anaFilteredCycles(){
    const f=state.anaFilters;
    return projectCycles.filter(c=>{
      if(c.status!=='已完成') return false;
      if(f.tunnel&&f.tunnel!=='全部'&&c.tunnelId!==f.tunnel) return false;
      if(f.face&&f.face!=='全部'&&c.faceId!==f.face) return false;
      if(f.rock&&f.rock!=='全部'&&c.rock!==f.rock) return false;
      const d=datePart(c);
      if(f.startDate&&d<f.startDate) return false;
      if(f.endDate&&d>f.endDate) return false;
      return true;
    });
  }
  function anaSubSamples(){
    const out=[];
    anaFilteredCycles().forEach(c=>{
      const exec=cycleExec(c); if(!exec) return;
      exec.mains.forEach(m=>m.subs.forEach(s=>{
        if(s.status!=='done') return;
        const std=s.hours||0;
        out.push({c,main:m.name,sub:s.name,std,occupy:s.occupy,interrupt:s.interrupt,effective:s.effective,over:Math.max(0,s.occupy-std),lowEff:Math.max(0,s.effective-std),overFlag:s.occupy>std+0.5,lowEffFlag:s.effective>std+0.5});
      }));
    });
    return out;
  }
  function anaInterrupts(){
    const out=[];
    anaFilteredCycles().forEach(c=>{
      const exec=cycleExec(c); if(!exec) return;
      exec.mains.forEach(m=>m.subs.forEach(s=>s.interrupts.forEach(it=>{
        out.push({c,main:m.name,sub:s.name,cat:it.cat,reason:it.reason,code:it.code,minutes:it.minutes,date:datePart(c)});
      })));
    });
    return out;
  }
  function anaReasonStats(){
    const map={};
    anaInterrupts().forEach(it=>{
      if(!map[it.code]) map[it.code]={code:it.code,cat:it.cat,reason:it.reason,count:0,minutes:0,cycles:{},mains:{}};
      const o=map[it.code]; o.count++; o.minutes+=it.minutes; o.cycles[it.c.id]=1; o.mains[it.main]=(o.mains[it.main]||0)+it.minutes;
    });
    return Object.values(map).map(o=>({code:o.code,cat:o.cat,reason:o.reason,count:o.count,minutes:Math.round(o.minutes*10)/10,cycleCount:Object.keys(o.cycles).length,main:Object.entries(o.mains).sort((a,b)=>b[1]-a[1])[0]?.[0]||'—'}));
  }
  function anaCatStats(){
    const map={};
    anaReasonStats().forEach(r=>{
      if(!map[r.cat]) map[r.cat]={cat:r.cat,count:0,minutes:0,reasons:[]};
      map[r.cat].count+=r.count; map[r.cat].minutes+=r.minutes; map[r.cat].reasons.push(r);
    });
    return Object.values(map).map(c=>({cat:c.cat,count:c.count,minutes:Math.round(c.minutes*10)/10,reasons:c.reasons.sort((a,b)=>b.minutes-a.minutes)}));
  }
  function anaSubStats(samples){
    const map={};
    samples.forEach(x=>{
      const k=x.main+'|'+x.sub;
      if(!map[k]) map[k]={main:x.main,sub:x.sub,n:0,std:0,occupy:0,interrupt:0,effective:0,overCount:0,lowEffCount:0,lowEffH:0,overH:0};
      const o=map[k]; o.n++; o.std+=x.std; o.occupy+=x.occupy; o.interrupt+=x.interrupt; o.effective+=x.effective;
      if(x.overFlag) o.overCount++;
      if(x.lowEffFlag) o.lowEffCount++;
      o.lowEffH+=x.lowEff; o.overH+=x.over;
    });
    return Object.values(map).map(o=>({...o,avgStd:o.std/o.n,avgOccupy:o.occupy/o.n,avgInterrupt:o.interrupt/o.n,avgEffective:o.effective/o.n,lowEffH:Math.round(o.lowEffH*10)/10,overH:Math.round(o.overH*10)/10}));
  }
  function anaTrend(){
    const weeks={};
    anaInterrupts().forEach(it=>{
      const d=it.date; const day=+d.slice(8,10);
      const wk=day<=7?'第1周':day<=14?'第2周':day<=21?'第3周':'第4周';
      const k=(+d.slice(5,7))+'月'+wk;
      weeks[k]=(weeks[k]||0)+it.minutes;
    });
    return Object.entries(weeks).map(([k,v])=>({label:k,value:Math.round(v*10)/10}));
  }
  function anaBarRow(name,value,max){
    return `<div class="ana-bar-row"><span class="ana-bar-name">${name}</span><div class="ana-bar-track"><div class="ana-bar-fill" style="width:${max?Math.min(100,value/max*100):0}%"></div></div><strong>${value.toFixed(1)}h</strong></div>`;
  }
  function anaDrillCycles(d){
    if(d.type==='reason'){
      return anaInterrupts().filter(it=>it.code===d.code).map(it=>({c:it.c,sub:it.sub,reason:it.reason,minutes:it.minutes}));
    }
    const samples=anaSubSamples().filter(x=>x.main===d.main&&x.sub===d.sub);
    let list=samples;
    if(d.type==='loweff') list=samples.filter(x=>x.lowEffFlag);
    if(d.type==='over') list=samples.filter(x=>x.overFlag);
    return list.slice().sort((a,b)=>b.lowEff-a.lowEff).map(x=>({c:x.c,sub:x.sub,std:x.std,occupy:x.occupy,interrupt:x.interrupt,effective:x.effective,low:x.lowEff,over:x.over}));
  }
  function anaDrillModal(){
    if(!state.anaDrillOpen||!state.anaDrill) return '';
    const d=state.anaDrill;
    const rows=anaDrillCycles(d);
    const faceName=id=>{const f=faces.find(x=>x.id===id);return f?f.name:'—';};
    const go=`<button class="table-link" data-action="ana-cycle-goto" data-cid="`;
    const title=d.type==='reason'?('中断原因 · '+((anaReasonStats().find(r=>r.code===d.code)||{}).reason||d.code)):(d.type==='loweff'?'低效率工序 · ':(d.type==='over'?'超时工序 · ':'关联循环 · '))+d.main+' / '+d.sub;
    let head,body;
    if(d.type==='reason'){
      head=['循环编号','掌子面','围岩','日期','发生工序','中断原因','中断时长','操作'];
      body=rows.map(r=>[`${go}${r.c.id}">${r.c.loopNo}</button>`,faceName(r.c.faceId),r.c.rock,datePart(r.c),r.sub,r.reason,r.minutes.toFixed(1)+'h',`${go}${r.c.id}">查看详情</button>`]);
    } else {
      head=['循环编号','掌子面','围岩等级','标准进尺','标准时长','实际占用','中断时长','有效施工','超标准时长','日期','操作'];
      body=rows.map(r=>[`${go}${r.c.id}">${r.c.loopNo}</button>`,faceName(r.c.faceId),r.c.rock,r.c.advance+'m',fmtH(r.std),fmtH(r.occupy),fmtH(r.interrupt),fmtH(r.effective),(r.low>0?'+':'')+r.low.toFixed(1)+'h',datePart(r.c),`${go}${r.c.id}">查看详情</button>`]);
    }
    return `<section class="modal wide ${state.anaDrillOpen?'open':''}" aria-modal="true">
      <div class="modal-head"><h3>关联循环 · ${title}</h3><button class="icon-btn" data-action="close-ana-drill">×</button></div>
      <div class="modal-body">
        <div class="info-strip" style="margin-top:0">共 ${rows.length} 条关联循环记录，点击循环编号可进入对应循环详情查看现场写实过程。</div>
        ${rows.length?table(head,body):'<div class="empty-cell" style="padding:24px;text-align:center;color:#8a97a5">当前筛选条件下暂无关联循环</div>'}
      </div>
      <div class="modal-foot"><button class="secondary-btn" data-action="close-ana-drill">关闭</button></div>
    </section>`;
  }

  function adminAnalysis() {
    const f=state.anaFilters;
    const samplesAll=anaSubSamples();
    const samples=f.main&&f.main!=='全部'||f.sub&&f.sub!=='全部'?samplesAll.filter(x=>(f.main==='全部'||x.main===f.main)&&(f.sub==='全部'||x.sub===f.sub)):samplesAll;
    const subStats=anaSubStats(samples);
    const cats=anaCatStats().sort((a,b)=>state.anaRankMode==='count'?b.count-a.count:b.minutes-a.minutes);
    const reasons=anaReasonStats().sort((a,b)=>state.anaRankMode==='count'?b.count-a.count:b.minutes-a.minutes);
    const ints=anaInterrupts();
    const cycles=anaFilteredCycles();
    const avgDur=cycles.length?cycles.reduce((a,c)=>a+c.actualDuration,0)/cycles.length:0;
    const intSum=ints.reduce((a,b)=>a+b.minutes,0);
    const lowEffTotal=subStats.reduce((a,b)=>a+b.lowEffCount,0);
    const avgAdv=cycles.length?cycles.reduce((a,c)=>a+(c.actualAdvance||0),0)/cycles.length:0;
    const mainOpts=[...new Set(samplesAll.map(x=>x.main))];
    const subOpts=f.main&&f.main!=='全部'?[...new Set(samplesAll.filter(x=>x.main===f.main).map(x=>x.sub))]:[];
    const faceOpts=f.tunnel&&f.tunnel!=='全部'?faces.filter(x=>x.tunnelId===f.tunnel):faces;
    const maxCat=cats.length?cats[0].minutes:1;
    const maxMain=(()=>{const m={};ints.forEach(it=>{m[it.main]=(m[it.main]||0)+it.minutes;});return Object.entries(m).sort((a,b)=>b[1]-a[1]);})();
    const maxMainV=maxMain.length?maxMain[0][1]:1;
    const trend=anaTrend(); const maxTrend=trend.length?Math.max(...trend.map(t=>t.value)):1;
    const compare=subStats.slice().sort((a,b)=>b.avgEffective-a.avgEffective).slice(0,12);
    const maxCmp=Math.max(...compare.map(x=>Math.max(x.avgStd,x.avgEffective)),0.1);
    const faceOverview=faces.map(face=>{
      const cs=cycles.filter(c=>c.faceId===face.id); if(!cs.length) return null;
      let intSum2=0,low=0;
      cs.forEach(c=>{const ex=cycleExec(c);if(!ex)return;ex.mains.forEach(m=>m.subs.forEach(s=>{intSum2+=s.interrupt;if(s.status==='done'&&s.effective>(s.hours||0)+0.5)low++;}));});
      return {name:face.name,cycles:cs.length,avgDur:cs.reduce((a,c)=>a+c.actualDuration,0)/cs.length,avgAdv:cs.reduce((a,c)=>a+(c.actualAdvance||0),0)/cs.length,intSum:Math.round(intSum2*10)/10,low};
    }).filter(Boolean);
    const sel=(id,val)=>`<option value="${id}" ${f.tunnel===id?'selected':''}>${id==='全部'?'全部':tunnels.find(t=>t.id===id).name}</option>`;
    const tabBtns=`<div class="ana-tabs"><button class="ana-tab ${state.anaTab==='interrupt'?'active':''}" data-action="ana-tab" data-tab="interrupt">中断分析</button><button class="ana-tab ${state.anaTab==='loweff'?'active':''}" data-action="ana-tab" data-tab="loweff">低效率分析</button></div>`;
    const interruptPanel=`<div class="ana-grid">
      <div class="pc-card ana-card">
        <div class="pc-card-head"><div><div class="pc-card-title">中断原因 TOP</div><div class="pc-card-sub">按${state.anaRankMode==='duration'?'累计中断时长':'中断次数'}排序 · 点击一级分类展开二级原因</div></div>
          <div class="ana-rank-switch"><button class="${state.anaRankMode==='duration'?'active':''}" data-action="ana-rank" data-mode="duration">按时长</button><button class="${state.anaRankMode==='count'?'active':''}" data-action="ana-rank" data-mode="count">按次数</button></div>
        </div>
        <div class="ana-top-list">${cats.map((cat,i)=>`<details class="ana-cat" ${i===0?'open':''}>
          <summary>
            <span class="ana-rank-no">${i+1}</span><span class="ana-cat-name">${cat.cat}</span>
            <span class="ana-cat-count">${cat.count}次</span>
            <span class="ana-bar-track"><span class="ana-bar-fill" style="width:${Math.min(100,cat.minutes/maxCat*100)}%"></span></span>
            <strong>${cat.minutes.toFixed(1)}h</strong>
          </summary>
          <div class="ana-cat-subs">${cat.reasons.map(r=>`<div class="ana-reason"><span class="ana-reason-name">${r.reason}</span><span class="ana-reason-count">${r.count}次</span><strong>${r.minutes.toFixed(1)}h</strong><button class="table-link" data-action="ana-drill" data-type="reason" data-code="${r.code}">查看循环</button></div>`).join('')}</div>
        </details>`).join('')||'<div class="empty-cell" style="padding:20px;color:#8a97a5;text-align:center">当前筛选条件下暂无中断数据</div>'}</div>
      </div>
      <div class="pc-card ana-card">
        <div class="pc-card-head"><div><div class="pc-card-title">中断工序分布</div><div class="pc-card-sub">各主工序累计中断时长</div></div></div>
        <div class="ana-bar-list">${maxMain.length?maxMain.map(([k,v])=>anaBarRow(k,v,maxMainV)).join(''):'<div class="empty-cell" style="padding:20px;color:#8a97a5;text-align:center">暂无数据</div>'}</div>
      </div>
    </div>
    <div class="pc-card ana-card" style="margin-top:12px">
      <div class="pc-card-head"><div><div class="pc-card-title">中断时长趋势</div><div class="pc-card-sub">按周统计 · 观察中断问题是否改善</div></div></div>
      <div class="ana-trend">${trend.length?trend.map(t=>`<div class="ana-trend-item"><div class="ana-trend-bar-wrap"><div class="ana-trend-bar" style="height:${Math.max(4,t.value/maxTrend*90)}px"></div></div><span>${t.label}</span><strong>${t.value.toFixed(1)}h</strong></div>`).join(''):'<div class="empty-cell" style="padding:20px;color:#8a97a5;text-align:center">暂无数据</div>'}</div>
    </div>
    <div style="margin-top:12px">${table(['中断原因','所属分类','发生次数','累计中断时长','平均单次中断','涉及循环数','主要发生工序','操作'],reasons.map(r=>[r.reason,r.cat,r.count+'次',r.minutes.toFixed(1)+'h',(r.minutes/r.count).toFixed(2)+'h',r.cycleCount+'个',r.main,`<button class="table-link" data-action="ana-drill" data-type="reason" data-code="${r.code}">查看循环</button>`]))}</div>`;
    const loweffPanel=`<div class="ana-grid">
      <div class="pc-card ana-card">
        <div class="pc-card-head"><div><div class="pc-card-title">低效率工序 TOP</div><div class="pc-card-sub">扣除中断后仍超标准 · 按累计低效率损失排序</div></div></div>
        <div class="ana-top-list">${subStats.filter(x=>x.lowEffCount>0).sort((a,b)=>b.lowEffH-a.lowEffH).slice(0,8).map((x,i)=>`<div class="ana-loweff-row">
          <span class="ana-rank-no">${i+1}</span><span class="ana-cat-name">${x.sub}</span>
          <span class="ana-loweff-meta">低效率 <button class="table-link" data-action="ana-drill" data-type="loweff" data-main="${x.main}" data-sub="${x.sub}">${x.lowEffCount}次</button></span>
          <span class="ana-loweff-meta">平均超标准 ${(x.avgEffective-x.avgStd).toFixed(1)}h</span>
          <strong>累计 ${x.lowEffH.toFixed(1)}h</strong>
        </div>`).join('')||'<div class="empty-cell" style="padding:20px;color:#8a97a5;text-align:center">当前筛选条件下暂无低效率工序</div>'}</div>
      </div>
      <div class="pc-card ana-card">
        <div class="pc-card-head"><div><div class="pc-card-title">标准 vs 平均有效施工</div><div class="pc-card-sub">标准用时快照均值 vs 扣除中断后的平均有效施工</div></div></div>
        <div class="ana-compare">${compare.map(x=>`<div class="ana-cmp-row">
          <span class="ana-cmp-name">${x.sub}</span>
          <div class="ana-cmp-bars">
            <div class="ana-cmp-bar"><div class="ana-cmp-fill std" style="width:${(x.avgStd/maxCmp*100).toFixed(1)}%"></div><span>标准 ${x.avgStd.toFixed(1)}h</span></div>
            <div class="ana-cmp-bar"><div class="ana-cmp-fill eff" style="width:${(x.avgEffective/maxCmp*100).toFixed(1)}%"></div><span>有效 ${x.avgEffective.toFixed(1)}h${x.avgEffective>x.avgStd+0.5?' <em class="ana-cmp-warn">偏高</em>':''}</span></div>
          </div>
        </div>`).join('')||'<div class="empty-cell" style="padding:20px;color:#8a97a5;text-align:center">暂无数据</div>'}</div>
      </div>
    </div>`;
    const effTable=`<div style="margin-top:12px"><div class="ana-table-head"><h3>工序效率明细</h3><span class="cd-hint">标准平均时长按各循环标准用时快照计算 · 低效率 = 有效施工时长超出标准 0.5h 以上</span></div>
    ${table(['主工序','子工序','样本循环数','标准平均时长','平均实际占用','平均中断','平均有效施工','超时次数','低效率次数','累计低效率时长','操作'],subStats.sort((a,b)=>b.lowEffH-a.lowEffH).map(x=>[
      x.main,x.sub,x.n+'个',fmtH(x.avgStd),fmtH(x.avgOccupy),fmtH(x.avgInterrupt),fmtH(x.avgEffective),
      `<button class="table-link" data-action="ana-drill" data-type="over" data-main="${x.main}" data-sub="${x.sub}">${x.overCount}</button>`,
      `<button class="table-link" data-action="ana-drill" data-type="loweff" data-main="${x.main}" data-sub="${x.sub}">${x.lowEffCount}</button>`,
      x.lowEffH.toFixed(1)+'h',
      `<button class="table-link" data-action="ana-drill" data-type="all" data-main="${x.main}" data-sub="${x.sub}">查看循环</button>`
    ]))}</div>`;
    const note=`<div class="ana-note"><strong>工序分析说明</strong><ol>
      <li>工序分析基于已完成施工循环的工序写实数据（草稿、写实中、待确认不进入正式统计）。</li>
      <li>实际占用时长由工序开始、结束时间自动计算。</li>
      <li>有效施工时长 = 实际占用时长 - 中断时长。</li>
      <li>中断分析重点统计施工中断次数及损失时间。</li>
      <li>低效率分析重点判断扣除中断后仍超过标准用时的施工情况。</li>
      <li>历史分析按照各循环自身保存的标准用时快照计算，不受后续标准用时调整影响。</li>
      <li>工序平均施工时长用于标准用时优化参考，不自动修改标准配置。</li>
    </ol></div>`;
    const stdRefWarn=subStats.some(x=>x.n>=10&&x.avgEffective>x.avgStd+0.5)?`<div class="info-strip" style="margin-top:12px">部分工序平均有效施工时长持续高于标准用时，可结合现场施工条件进一步分析；标准是否调整由项目人员判断，系统不自动修改。</div>`:'';
    return `<div class="page-toolbar"><div class="page-toolbar-left"><h2>工序分析</h2><p>基于施工循环写实数据，分析工序中断、低效率施工及实际工效，为施工组织优化和标准用时调整提供数据依据。</p></div></div>
      <div class="ana-filters">
        <div class="af-item"><label>时间起</label><input type="date" class="small-control" id="ana-start" value="${f.startDate}"></div>
        <div class="af-item"><label>时间止</label><input type="date" class="small-control" id="ana-end" value="${f.endDate}"></div>
        <div class="af-item"><label>隧道</label><select class="small-control" id="ana-tunnel">${['全部'].concat(tunnels.map(t=>t.id)).map(id=>sel(id,f.tunnel)).join('')}</select></div>
        <div class="af-item"><label>掌子面</label><select class="small-control" id="ana-face">${['全部'].concat(faceOpts.map(x=>x.id)).map(id=>`<option value="${id}" ${f.face===id?'selected':''}>${id==='全部'?'全部':faceOpts.find(x=>x.id===id).name}</option>`).join('')}</select></div>
        <div class="af-item"><label>围岩等级</label><select class="small-control" id="ana-rock">${['全部'].concat(STD_ROCKS).map(r=>`<option ${f.rock===r?'selected':''}>${r}</option>`).join('')}</select></div>
        <div class="af-item"><label>主工序</label><select class="small-control" id="ana-main">${['全部'].concat(mainOpts).map(m=>`<option ${f.main===m?'selected':''}>${m}</option>`).join('')}</select></div>
        <div class="af-item"><label>子工序</label><select class="small-control" id="ana-sub">${['全部'].concat(subOpts).map(s=>`<option ${f.sub===s?'selected':''}>${s}</option>`).join('')}</select></div>
      </div>
      <div class="ana-metrics">
        <div class="am-item"><label>完成循环数</label><strong>${cycles.length}</strong></div>
        <div class="am-item"><label>平均循环时长</label><strong>${avgDur.toFixed(1)}h</strong></div>
        <div class="am-item"><label>累计中断时长</label><strong>${intSum.toFixed(1)}h</strong></div>
        <div class="am-item"><label>中断次数</label><strong>${ints.length}次</strong></div>
        <div class="am-item"><label>低效率次数</label><strong>${lowEffTotal}次</strong></div>
        <div class="am-item"><label>平均循环进尺</label><strong>${avgAdv.toFixed(2)}m</strong></div>
      </div>
      ${tabBtns}
      ${state.anaTab==='interrupt'?interruptPanel:loweffPanel}
      ${effTable}
      ${stdRefWarn}
      <div class="pc-card ana-card" style="margin-top:12px">
        <div class="pc-card-head"><div><div class="pc-card-title">掌子面效率概览</div><div class="pc-card-sub">已完成循环客观指标（不进行责任判定）</div></div></div>
        ${faceOverview.length?table(['掌子面','完成循环','平均循环时长','平均循环进尺','累计中断','低效率次数'],faceOverview.map(o=>[o.name,o.cycles+'个',o.avgDur.toFixed(1)+'h',o.avgAdv.toFixed(2)+'m',o.intSum.toFixed(1)+'h',o.low+'次'])):'<div class="empty-cell" style="padding:20px;color:#8a97a5;text-align:center">暂无数据</div>'}
      </div>
      ${note}`;
  }

  /* ==================== 数据修正 ==================== */
  function toLocalDT(s){ return s?s.replace(' ','T'):''; }
  function fromLocalDT(s){ return s?s.replace('T',' '):''; }
  function corrLastTime(c){ const rs=corrRecords.filter(r=>r.cycleId===c.id).sort((a,b)=>b.time.localeCompare(a.time)); return rs.length?rs[0].time:null; }
  function corrNewId(){ const d=new Date(); const p=n=>String(n).padStart(2,'0'); const ds=''+d.getFullYear()+p(d.getMonth()+1)+p(d.getDate()); const n=corrRecords.filter(r=>r.id.indexOf('XZ'+ds)===0).length+1; return 'XZ'+ds+String(n).padStart(4,'0'); }
  function corrFlatSubs(c){ const exec=cycleExec(c); const flat=[]; if(!exec) return flat; exec.mains.forEach(m=>m.subs.forEach(s=>flat.push({key:m.name+'|'+s.name,main:m.name,sub:s}))); return flat; }
  function corrFindInterrupt(c,key){
    if(!key) return null;
    const parts=key.split('|'); const main=parts[0], subName=parts[1], idx=+parts[2];
    const exec=cycleExec(c); if(!exec) return null;
    const m=exec.mains.find(x=>x.name===main); if(!m) return null;
    const s=m.subs.find(x=>x.name===subName); if(!s||!s.interrupts[idx]) return null;
    return {it:s.interrupts[idx],idx,main,subName};
  }
  function corrReasonOptions(catName,current){
    const cat=reasonCategories.find(x=>x.name===catName); const code=cat?cat.code:'';
    const opts=[];
    groupReasons.filter(g=>g.catCode===code&&g.status==='启用').forEach(g=>{ if(!opts.includes(g.name)) opts.push(g.name); });
    reasons.filter(r=>r.catCode===code&&r.status==='启用').forEach(r=>{ if(!opts.includes(r.name)) opts.push(r.name); });
    if(current&&!opts.includes(current)) opts.unshift(current);
    return opts;
  }
  function corrIsReasonStopped(catName,reasonName){
    const cat=reasonCategories.find(x=>x.name===catName); const code=cat?cat.code:'';
    const g=groupReasons.find(x=>x.catCode===code&&x.name===reasonName);
    if(g) return g.status!=='启用';
    const r=reasons.find(x=>x.catCode===code&&x.name===reasonName);
    if(r) return r.status!=='启用';
    return false;
  }
  function corrCollect(c){
    const f=state.corrForm;
    const typeMap={info:'循环信息',time:'工序时间',interrupt:'中断记录',result:'循环结果'};
    const out={ok:false,msg:'',object:c.loopNo,type:typeMap[state.corrType],changes:[],previews:[],warnings:[]};
    if(state.corrType==='info'){
      if(f.advance!==''&&f.advance!=null&&(isNaN(+f.advance)||+f.advance<=0)){out.msg='实际进尺需为正数';return out;}
      if(f.rock&&f.rock!==c.rock) out.changes.push({f:'围岩等级',old:c.rock,nw:f.rock});
      if(f.advance!==''&&f.advance!=null&&!isNaN(+f.advance)&&+f.advance!==c.actualAdvance){
        out.changes.push({f:'实际进尺',old:c.actualAdvance+'m',nw:+f.advance+'m'});
        const face=faces.find(x=>x.id===c.faceId);
        if(face) out.previews.push('掌子面开累进尺 '+face.advance+'m → '+Math.round((face.advance+(+f.advance-c.actualAdvance))*10)/10+'m');
      }
    }
    if(state.corrType==='time'){
      const flat=corrFlatSubs(c); const idx=flat.findIndex(x=>x.key===state.corrSubKey);
      if(idx<0){out.msg='请选择需要修正的工序';return out;}
      const item=flat[idx]; const s=item.sub;
      out.object=c.loopNo+' / '+item.main+' / '+s.name;
      const ns=fromLocalDT(f.start), ne=fromLocalDT(f.end);
      if(!ns||!ne){out.msg='请填写修正后的开始与结束时间';return out;}
      if(ne<=ns){out.msg='结束时间需晚于开始时间';return out;}
      if(ns!==s.start) out.changes.push({f:s.name+' 开始时间',old:s.start.slice(5),nw:ns.slice(5)});
      if(ne!==s.end) out.changes.push({f:s.name+' 结束时间',old:s.end.slice(5),nw:ne.slice(5)});
      const newOcc=Math.round(diffH(ns,ne)*10)/10;
      if(Math.abs(newOcc-s.occupy)>0.05) out.previews.push('实际占用时长 '+fmtH(s.occupy)+' → '+fmtH(newOcc));
      const prev=idx>0?flat[idx-1]:null;
      if(prev&&prev.sub.end){
        if(ns<prev.sub.end) out.warnings.push('当前工序时间与上一工序存在重叠，请重新核对。');
        else if(diffH(prev.sub.end,ns)>0.05) out.warnings.push('当前修改将导致与上一工序之间存在 '+Math.round(diffH(prev.sub.end,ns)*60)+' 分钟时间空档，请确认数据是否准确。');
      }
      if(s.hours&&newOcc<s.hours*0.5) out.warnings.push('当前修正结果仍存在明显时间异常（低于标准用时50%），请再次确认。');
      else if(s.hours&&newOcc>s.hours+0.5) out.warnings.push('修正后实际用时仍超过标准用时 '+(newOcc-s.hours).toFixed(1)+'h，请确认。');
    }
    if(state.corrType==='interrupt'){
      const found=corrFindInterrupt(c,state.corrIntKey);
      if(!found){out.msg='请选择需要修正的中断记录';return out;}
      const it=found.it;
      out.object=c.loopNo+' / '+found.main+' / '+found.subName+' / 中断'+(found.idx+1);
      const ns=fromLocalDT(f.start), ne=fromLocalDT(f.end);
      if(!ns||!ne){out.msg='请填写修正后的中断开始与结束时间';return out;}
      if(ne<=ns){out.msg='中断结束时间需晚于开始时间';return out;}
      if((f.cat||it.cat)!==it.cat) out.changes.push({f:'原因分类',old:it.cat,nw:f.cat});
      if((f.reason||it.reason)!==it.reason) out.changes.push({f:'中断原因',old:it.reason,nw:f.reason});
      if(ns!==it.start) out.changes.push({f:'中断开始时间',old:it.start.slice(5),nw:ns.slice(5)});
      if(ne!==it.end) out.changes.push({f:'中断结束时间',old:it.end.slice(5),nw:ne.slice(5)});
      if((f.detail||'')!==(it.detail||'')) out.changes.push({f:'中断事项',old:it.detail||'—',nw:f.detail||'—'});
      const newMin=Math.round(diffH(ns,ne)*10)/10;
      if(Math.abs(newMin-it.minutes)>0.05) out.previews.push('中断时长 '+fmtH(it.minutes)+' → '+fmtH(newMin));
      if(it.minutes&&newMin<it.minutes*0.5) out.warnings.push('修正后中断时长明显偏短，请再次确认。');
    }
    if(state.corrType==='result'){
      const ne=fromLocalDT(f.endTime);
      if(!ne){out.msg='请填写修正后的循环结束时间';return out;}
      if(ne<=c.startTime){out.msg='循环结束时间需晚于开始时间';return out;}
      const flat=corrFlatSubs(c); const lastEnd=flat.length?flat[flat.length-1].sub.end:null;
      if(lastEnd&&ne<lastEnd){out.msg='循环结束时间不能早于最后一道工序结束时间（'+lastEnd+'）';return out;}
      out.object=c.loopNo+' / 循环结束时间';
      if(ne!==c.endTime) out.changes.push({f:'循环结束时间',old:c.endTime.slice(5),nw:ne.slice(5)});
      const newDur=Math.round(diffH(c.startTime,ne)*10)/10;
      if(Math.abs(newDur-c.actualDuration)>0.05) out.previews.push('实际循环时长 '+fmtH(c.actualDuration)+' → '+fmtH(newDur));
    }
    if(!out.changes.length){out.msg='未修改任何数据';return out;}
    if(!state.corrReason||!state.corrReason.trim()){out.msg='请填写修正原因';return out;}
    out.ok=true; return out;
  }
  function applyCorrection(){
    const c=projectCycles.find(x=>x.id===state.corrDetailId); if(!c) return;
    const r=corrCollect(c); if(!r.ok){ showToast(r.msg); return; }
    const f=state.corrForm;
    const impacts=[];
    if(state.corrType==='info'){
      const face=faces.find(x=>x.id===c.faceId);
      r.changes.forEach(ch=>{
        if(ch.f==='围岩等级'){ c.rock=ch.nw; impacts.push('循环围岩等级'); }
        if(ch.f==='实际进尺'){ const nv=parseFloat(ch.nw); if(face) face.advance=Math.round((face.advance+nv-c.actualAdvance)*10)/10; c.actualAdvance=nv; impacts.push('循环实际进尺','掌子面开累进尺','当月实际进尺','月计划完成率','平均循环进尺'); }
      });
    }
    if(state.corrType==='time'){
      if(!c.timeOverrides) c.timeOverrides={};
      if(!c.corrBaseDuration) c.corrBaseDuration=c.actualDuration;
      c.timeOverrides[state.corrSubKey]={start:fromLocalDT(f.start),end:fromLocalDT(f.end)};
      const flat=corrFlatSubs(c); const lastEnd=flat.length?flat[flat.length-1].sub.end:null;
      if(lastEnd){ c.endTime=lastEnd; c.actualDuration=Math.round(diffH(c.startTime,lastEnd)*10)/10; }
      impacts.push('工序实际占用时长','主工序时长','循环时长统计','工序平均时长','超时率','低效率分析');
    }
    if(state.corrType==='interrupt'){
      if(!c.interruptOverrides) c.interruptOverrides={};
      c.interruptOverrides[state.corrIntKey]={cat:f.cat||'',reason:f.reason||'',detail:f.detail||'',start:fromLocalDT(f.start),end:fromLocalDT(f.end)};
      impacts.push('工序中断时长','有效施工时长','中断原因统计','低效率分析');
    }
    if(state.corrType==='result'){
      if(!c.corrBaseDuration) c.corrBaseDuration=c.actualDuration;
      c.endTime=fromLocalDT(f.endTime);
      c.actualDuration=Math.round(diffH(c.startTime,c.endTime)*10)/10;
      impacts.push('循环实际时长','循环超时率');
    }
    const rec={id:corrNewId(),time:fmtNow(new Date()),cycleId:c.id,type:r.type,object:r.object,
      summary:r.changes.map(ch=>ch.f+' '+ch.old+' → '+ch.nw).join('；'),
      reason:state.corrReason.trim(),operator:'孙磊',
      changes:r.changes.map(ch=>({f:ch.f,old:ch.old,nw:ch.nw})),impacts};
    corrRecords.unshift(rec);
    state.corrConfirmOpen=false; state.corrDetailId=null; state.corrReason=''; state.corrForm={}; state.corrSubKey=null; state.corrIntKey=null;
    render();
    showToast('修正已生效（'+rec.id+'），关联数据已重新计算');
  }

  function corrTableRow(c){
    const tunnel=tunnels.find(t=>t.id===c.tunnelId); const face=faces.find(x=>x.id===c.faceId);
    return `<tr>
      <td><button class="loop-link" data-action="open-corr" data-cid="${c.id}"><span class="loop-main">${c.loopNo}</span><span class="loop-sub">${c.id}</span></button></td>
      <td>${tunnel?tunnel.name:'—'}</td><td>${face?face.name:'—'}</td>
      <td><span class="rock-tag ${ROCK_CLASS[c.rock]||''}">${c.rock}</span></td>
      <td>${c.actualAdvance!=null?c.actualAdvance+'m':'--'}</td>
      <td>${c.startTime||'--'}</td><td>${c.endTime||'--'}</td>
      <td>${corrLastTime(c)||'--'}</td>
      <td><button class="table-link strong" data-action="open-corr" data-cid="${c.id}">修正</button></td>
    </tr>`;
  }

  function adminCorrection() {
    if(state.corrTab==='records') return corrRecordsPage();
    const f=state.corrFilters;
    const list=projectCycles.filter(c=>{
      if(c.status!=='已完成') return false;
      if(f.tunnel&&f.tunnel!=='全部'&&c.tunnelId!==f.tunnel) return false;
      if(f.face&&f.face!=='全部'&&c.faceId!==f.face) return false;
      if(f.rock&&f.rock!=='全部'&&c.rock!==f.rock) return false;
      const d=datePart(c);
      if(f.startDate&&d<f.startDate) return false;
      if(f.endDate&&d>f.endDate) return false;
      if(f.keyword){ const k=f.keyword.toLowerCase(); if(c.loopNo.toLowerCase().indexOf(k)<0&&c.id.toLowerCase().indexOf(k)<0) return false; }
      return true;
    }).sort((a,b)=>{ const d=datePart(b).localeCompare(datePart(a)); if(d) return d; return loopNum(b)-loopNum(a); });
    const totalPages=Math.max(1,Math.ceil(list.length/10));
    if(state.corrPage>totalPages) state.corrPage=totalPages;
    const pageData=list.slice((state.corrPage-1)*10,state.corrPage*10);
    const faceOpts=f.tunnel&&f.tunnel!=='全部'?faces.filter(x=>x.tunnelId===f.tunnel):faces;
    return `<div class="page-toolbar"><div class="page-toolbar-left"><h2>数据修正</h2><p>对已完成施工循环中的错误写实数据进行受控修正，并完整保留修改记录及数据变更痕迹。</p></div></div>
      <div class="ana-tabs"><button class="ana-tab ${state.corrTab==='list'?'active':''}" data-action="corr-tab" data-tab="list">数据修正</button><button class="ana-tab ${state.corrTab==='records'?'active':''}" data-action="corr-tab" data-tab="records">修正记录</button></div>
      <div class="cycle-filters">
        <div class="cf-item cf-key"><label>循环编号</label><input class="small-control" id="cof-keyword" value="${f.keyword||''}" placeholder="第38循环 / 完整编号"></div>
        <div class="cf-item"><label>隧道</label><select class="small-control" id="cof-tunnel">${['全部'].concat(tunnels.map(t=>t.id)).map(id=>`<option value="${id}" ${f.tunnel===id?'selected':''}>${id==='全部'?'全部':tunnels.find(t=>t.id===id).name}</option>`).join('')}</select></div>
        <div class="cf-item"><label>掌子面</label><select class="small-control" id="cof-face">${['全部'].concat(faceOpts.map(x=>x.id)).map(id=>`<option value="${id}" ${f.face===id?'selected':''}>${id==='全部'?'全部':faceOpts.find(x=>x.id===id).name}</option>`).join('')}</select></div>
        <div class="cf-item"><label>围岩等级</label><select class="small-control" id="cof-rock">${['全部'].concat(STD_ROCKS).map(r=>`<option ${f.rock===r?'selected':''}>${r}</option>`).join('')}</select></div>
        <div class="cf-item"><label>时间起</label><input type="date" class="small-control" id="cof-start" value="${f.startDate}"></div>
        <div class="cf-item"><label>时间止</label><input type="date" class="small-control" id="cof-end" value="${f.endDate}"></div>
        <div class="cf-actions"><button class="primary-btn" data-action="search-corr">查询</button><button class="ghost-btn" data-action="reset-corr">重置</button></div>
      </div>
      <div class="table-card"><div class="table-toolbar"><h3>可修正循环（仅已完成）</h3><span class="table-meta">共 ${list.length} 条</span></div>
        <table class="data-table cycle-table"><thead><tr>${['循环编号','隧道','掌子面','围岩等级','实际进尺','循环开始时间','循环结束时间','最近修正时间','操作'].map(h=>`<th>${h}</th>`).join('')}</tr></thead>
        <tbody>${pageData.length?pageData.map(corrTableRow).join(''):'<tr><td colspan="9" class="empty-cell">暂无符合条件的已完成循环</td></tr>'}</tbody></table>
        ${totalPages>1?`<div class="table-pagination"><button class="pg-btn" data-action="corr-page" data-pg="prev" ${state.corrPage<=1?'disabled':''}>上一页</button><span class="pg-info">第 ${state.corrPage} / ${totalPages} 页</span><button class="pg-btn" data-action="corr-page" data-pg="next" ${state.corrPage>=totalPages?'disabled':''}>下一页</button></div>`:''}
      </div>
      <div class="ana-note"><strong>数据修正说明</strong><ol>
        <li>数据修正主要用于已完成施工循环的历史数据纠错；草稿请直接编辑，写实中/待确认请在循环写实与确认阶段处理。</li>
        <li>修正必须填写修正原因，并永久保留修改前后数据、操作人与时间。</li>
        <li>实际时长、中断时长、完成率、开累进尺等派生数据由系统自动重新计算，不可直接修改统计结果。</li>
        <li>工序模板及标准用时历史快照原则上不通过普通数据修正修改。</li>
        <li>已完成循环的数据修正将同步影响相关月度进尺及工序分析结果。</li>
        <li>修正记录不可普通删除。</li>
      </ol></div>`;
  }

  function corrRecordsPage(){
    const f=state.corrLogFilters;
    const types=['全部','循环信息','工序时间','中断记录','循环结果'];
    const operators=['全部'].concat([...new Set(corrRecords.map(r=>r.operator))]);
    const list=corrRecords.filter(r=>{
      if(f.type&&f.type!=='全部'&&r.type!==f.type) return false;
      if(f.operator&&f.operator!=='全部'&&r.operator!==f.operator) return false;
      if(f.keyword){ const k=f.keyword.toLowerCase(); const cyc=projectCycles.find(c=>c.id===r.cycleId); const cycTxt=(cyc?cyc.loopNo+' '+cyc.id:'')+' '+r.id; if(cycTxt.toLowerCase().indexOf(k)<0) return false; }
      if(f.startDate&&r.time.slice(0,10)<f.startDate) return false;
      if(f.endDate&&r.time.slice(0,10)>f.endDate) return false;
      return true;
    }).sort((a,b)=>b.time.localeCompare(a.time));
    return `<div class="page-toolbar"><div class="page-toolbar-left"><h2>数据修正</h2><p>对已完成施工循环中的错误写实数据进行受控修正，并完整保留修改记录及数据变更痕迹。</p></div></div>
      <div class="ana-tabs"><button class="ana-tab ${state.corrTab==='list'?'active':''}" data-action="corr-tab" data-tab="list">数据修正</button><button class="ana-tab ${state.corrTab==='records'?'active':''}" data-action="corr-tab" data-tab="records">修正记录</button></div>
      <div class="cycle-filters">
        <div class="cf-item cf-key"><label>循环编号</label><input class="small-control" id="clf-keyword" value="${f.keyword||''}" placeholder="循环编号 / 修正编号"></div>
        <div class="cf-item"><label>修正类型</label><select class="small-control" id="clf-type">${types.map(t=>`<option ${f.type===t?'selected':''}>${t}</option>`).join('')}</select></div>
        <div class="cf-item"><label>操作人</label><select class="small-control" id="clf-operator">${operators.map(o=>`<option ${f.operator===o?'selected':''}>${o}</option>`).join('')}</select></div>
        <div class="cf-item"><label>时间起</label><input type="date" class="small-control" id="clf-start" value="${f.startDate}"></div>
        <div class="cf-item"><label>时间止</label><input type="date" class="small-control" id="clf-end" value="${f.endDate}"></div>
      </div>
      <div class="table-card"><div class="table-toolbar"><h3>修正记录</h3><span class="table-meta">共 ${list.length} 条 · 修正记录不可删除</span></div>
        <table class="data-table cycle-table"><thead><tr>${['修正编号','修正时间','循环编号','掌子面','修正类型','修正内容摘要','修正原因','操作人','操作'].map(h=>`<th>${h}</th>`).join('')}</tr></thead>
        <tbody>${list.length?list.map(r=>{
          const cyc=projectCycles.find(c=>c.id===r.cycleId); const face=cyc?faces.find(x=>x.id===cyc.faceId):null;
          return `<tr><td><span class="loop-main">${r.id}</span></td><td>${r.time}</td>
            <td><button class="loop-link" data-action="corr-log-view" data-rid="${r.id}"><span class="loop-main">${cyc?cyc.loopNo:'—'}</span><span class="loop-sub">${r.object}</span></button></td>
            <td>${face?face.name:'—'}</td><td><span class="tag ${r.type==='循环信息'?'blue':r.type==='中断记录'?'orange':'green'}">${r.type}</span></td>
            <td>${r.summary}</td><td class="corr-reason-cell" title="${r.reason}">${r.reason}</td><td>${r.operator}</td>
            <td><button class="table-link" data-action="corr-log-view" data-rid="${r.id}">查看</button></td></tr>`;
        }).join(''):'<tr><td colspan="9" class="empty-cell">暂无修正记录</td></tr>'}</tbody></table>
      </div>`;
  }

  function corrLogModal(){
    if(!state.corrLogId) return '';
    const r=corrRecords.find(x=>x.id===state.corrLogId); if(!r) return '';
    const cyc=projectCycles.find(c=>c.id===r.cycleId); const face=cyc?faces.find(x=>x.id===cyc.faceId):null;
    const info=(l,v)=>`<div class="cd-info"><label>${l}</label><div class="cd-info-v">${v||'—'}</div></div>`;
    return `<section class="modal wide ${state.corrLogId?'open':''}" aria-modal="true">
      <div class="modal-head"><h3>修正记录详情（只读）</h3><button class="icon-btn" data-action="close-corr-log">×</button></div>
      <div class="modal-body">
        <div class="form-section-title">基本信息</div>
        <div class="cd-ov-grid" style="border-top:none;padding-top:0">
          ${info('修正编号',r.id)}${info('修正时间',r.time)}${info('循环编号',(cyc?cyc.loopNo:'—')+'<div class="loop-sub">'+(cyc?cyc.id:'')+'</div>')}
          ${info('掌子面',face?face.name:'—')}${info('修正类型',r.type)}${info('修正对象',r.object)}
          ${info('操作人',r.operator)}${info('修正原因','<div class="corr-reason-full">'+r.reason+'</div>')}
        </div>
        <div class="form-section-title">修改内容</div>
        <table class="data-table"><thead><tr><th>字段</th><th>修改前</th><th>修改后</th></tr></thead>
          <tbody>${r.changes.map(ch=>`<tr><td>${ch.f}</td><td class="co-cur">${ch.old}</td><td class="co-new">${ch.nw}</td></tr>`).join('')}</tbody></table>
        <div class="form-section-title">影响数据</div>
        <div class="corr-impacts">${r.impacts.map(i=>`<span class="tag blue">${i}</span>`).join('')}</div>
        <div class="info-strip">本次修正为受控修正，已由系统自动重新计算以上关联数据；该记录永久保留，不可删除。</div>
      </div>
      <div class="modal-foot"><button class="secondary-btn" data-action="close-corr-log">关闭</button></div>
    </section>`;
  }

  function corrDetailPage(){
    const c=projectCycles.find(x=>x.id===state.corrDetailId);
    if(!c){ state.corrDetailId=null; return adminCorrection(); }
    const tunnel=tunnels.find(t=>t.id===c.tunnelId); const face=faces.find(x=>x.id===c.faceId);
    const exec=cycleExec(c);
    const typeTabs=[['info','循环信息'],['time','工序时间'],['interrupt','中断记录'],['result','循环结果']];
    return `<div class="cycle-detail">
      <div class="cd-top">
        <button class="cd-back" data-action="back-corr-list">← 返回数据修正</button>
        <div class="cd-crumb"><span>数据修正 / ${c.loopNo}</span><span class="tag green">已完成</span></div>
      </div>
      <div class="cd-overview">
        <div class="cd-ov-head">
          <div><div class="cd-ov-title"><strong>${c.loopNo}</strong><span class="loop-sub">${c.id}</span></div>
          <div class="cd-ov-sub">${tunnel?tunnel.name:'—'} / ${face?face.name:'—'} · ${c.rock} / ${c.advance}m · 实际进尺 ${c.actualAdvance!=null?c.actualAdvance+'m':'--'}</div></div>
          <div class="cd-ov-actions"><span class="cd-ov-time">最近修正 <strong>${corrLastTime(c)||'--'}</strong></span></div>
        </div>
        <div class="cd-ov-grid">
          <div class="cd-info"><label>围岩等级</label><div class="cd-info-v"><span class="rock-tag ${ROCK_CLASS[c.rock]||''}">${c.rock}</span></div></div>
          <div class="cd-info"><label>标准进尺</label><div class="cd-info-v">${c.advance}m</div></div>
          <div class="cd-info"><label>实际进尺</label><div class="cd-info-v">${c.actualAdvance!=null?c.actualAdvance+'m':'--'}</div></div>
          <div class="cd-info"><label>循环开始时间</label><div class="cd-info-v">${c.startTime||'--'}</div></div>
          <div class="cd-info"><label>循环结束时间</label><div class="cd-info-v">${c.endTime||'--'}</div></div>
          <div class="cd-info"><label>实际循环时长</label><div class="cd-info-v">${fmtH(c.actualDuration)}</div></div>
          <div class="cd-info"><label>工序模板（快照）</label><div class="cd-info-v">${(c.snapshot?c.snapshot.templateName:((workTemplates.find(t=>t.id===c.templateId)||{}).name||'—'))}<div class="loop-sub">历史快照不可修正</div></div></div>
          <div class="cd-info"><label>累计修正次数</label><div class="cd-info-v">${corrRecords.filter(r=>r.cycleId===c.id).length}次</div></div>
        </div>
      </div>
      <div class="ana-tabs">${typeTabs.map(([k,n])=>`<button class="ana-tab ${state.corrType===k?'active':''}" data-action="corr-type" data-type="${k}">${n}</button>`).join('')}</div>
      ${corrTypePanel(c,exec)}
      <div class="pc-card ana-card corr-reason-card">
        <div class="pc-card-head"><div><div class="pc-card-title">修正原因 <span class="required">*</span></div><div class="pc-card-sub">必填 · 永久保留在修正记录中。示例：现场测量记录复核，实际进尺应为3.5m，原数据误填为3.4m。</div></div></div>
        <textarea class="form-control" id="cf-reason" rows="3" placeholder="请填写具体修正原因">${state.corrReason||''}</textarea>
        <div class="corr-actions"><button class="ghost-btn" data-action="back-corr-list">取消</button><button class="primary-btn" data-action="corr-confirm-open">确认修正</button></div>
      </div>
    </div>`;
  }

  function corrTypePanel(c,exec){
    if(state.corrType==='info') return corrInfoPanel(c);
    if(state.corrType==='time') return corrTimePanel(c,exec);
    if(state.corrType==='interrupt') return corrInterruptPanel(c,exec);
    return corrResultPanel(c,exec);
  }
  function corrCompareTable(rows){
    return `<table class="data-table corr-table"><thead><tr><th style="width:24%">字段</th><th style="width:32%">当前数据</th><th>修正后</th></tr></thead><tbody>${rows.join('')}</tbody></table>`;
  }
  function corrRow(name,cur,corr,changed){
    return `<tr class="${changed?'chg':''}"><td>${name}</td><td class="co-cur">${cur}</td><td class="co-new">${corr}</td></tr>`;
  }

  function corrInfoPanel(c){
    const f=state.corrForm; const face=faces.find(x=>x.id===c.faceId);
    const rockChg=f.rock&&f.rock!==c.rock;
    const advChg=f.advance!==''&&f.advance!=null&&!isNaN(+f.advance)&&+f.advance!==c.actualAdvance;
    let preview='';
    if(advChg&&face) preview=`<div class="info-strip" style="margin-top:12px">修正后掌子面开累进尺：${face.advance}m → <strong>${Math.round((face.advance+(+f.advance-c.actualAdvance))*10)/10}m</strong>；当月实际进尺、月计划完成率与平均循环进尺将自动重新计算。</div>`;
    return `<div class="pc-card ana-card">
      <div class="pc-card-head"><div><div class="pc-card-title">循环信息修正</div><div class="pc-card-sub">仅可修正围岩等级与实际进尺；隧道、掌子面、循环编号、工序模板与标准用时快照不可修改</div></div></div>
      ${corrCompareTable([
        corrRow('围岩等级',`<span class="rock-tag ${ROCK_CLASS[c.rock]||''}">${c.rock}</span>`,`<select class="small-control" id="cf-rock">${STD_ROCKS.map(r=>`<option ${f.rock===r?'selected':''}>${r}</option>`).join('')}</select>`,rockChg),
        corrRow('实际进尺',c.actualAdvance+'m',`<input class="small-control corr-num" id="cf-advance" type="number" step="0.05" min="0" value="${f.advance!=null?f.advance:''}"> m`,advChg)
      ])}
      ${preview}
    </div>`;
  }

  function corrTimePanel(c,exec){
    if(!exec) return '';
    const flat=corrFlatSubs(c);
    const list=`<div class="pc-card ana-card corr-sub-list">
      <div class="pc-card-head"><div><div class="pc-card-title">工序结构</div><div class="pc-card-sub">点击选择需修正时间数据的工序</div></div></div>
      ${exec.mains.map((m,mi)=>`<div class="corr-sub-group"><div class="corr-sub-group-name">${String(mi+1).padStart(2,'0')} ${m.name}</div>${m.subs.map(s=>{
        const key=m.name+'|'+s.name;
        return `<button class="corr-sub-item ${state.corrSubKey===key?'active':''}" data-action="corr-select-sub" data-key="${key}"><span class="cd-ic done">✓</span><span class="corr-sub-item-name">${s.name}</span><span class="corr-sub-item-dur">${fmtH(s.occupy)}</span></button>`;
      }).join('')}</div>`).join('')}
    </div>`;
    const idx=flat.findIndex(x=>x.key===state.corrSubKey);
    if(idx<0) return `<div class="corr-two-col">${list}<div class="pc-card ana-card"><div class="empty-cell" style="padding:48px 24px;text-align:center">请从左侧选择需要修正时间数据的工序</div></div></div>`;
    const item=flat[idx]; const s=item.sub; const f=state.corrForm;
    const ns=fromLocalDT(f.start), ne=fromLocalDT(f.end);
    const newOcc=(ns&&ne&&ne>ns)?Math.round(diffH(ns,ne)*10)/10:null;
    const prev=idx>0?flat[idx-1]:null;
    const warns=[];
    if(prev&&prev.sub.end&&ns){
      if(ns<prev.sub.end) warns.push('当前工序时间与上一工序存在重叠，请重新核对。');
      else if(diffH(prev.sub.end,ns)>0.05) warns.push('当前修改将导致与上一工序之间存在 '+Math.round(diffH(prev.sub.end,ns)*60)+' 分钟时间空档，请确认数据是否准确。');
    }
    if(newOcc!=null&&s.hours){
      if(newOcc<s.hours*0.5) warns.push('当前修正结果仍存在明显时间异常（低于标准用时50%），请再次确认。');
      else if(newOcc>s.hours+0.5) warns.push('修正后实际用时仍超过标准用时 '+(newOcc-s.hours).toFixed(1)+'h，请确认。');
    }
    return `<div class="corr-two-col">${list}
      <div class="pc-card ana-card">
        <div class="pc-card-head"><div><div class="pc-card-title">工序时间修正 · ${item.main} / ${s.name}</div><div class="pc-card-sub">实际占用时长由起止时间自动计算，不可直接填写</div></div></div>
        ${corrCompareTable([
          corrRow('工序',item.main+' / '+s.name,item.main+' / '+s.name,false),
          corrRow('开始时间',s.start,`<input type="datetime-local" class="small-control corr-dt" id="ct-start" value="${toLocalDT(f.start||s.start)}">`,ns!==s.start),
          corrRow('结束时间',s.end,`<input type="datetime-local" class="small-control corr-dt" id="ct-end" value="${toLocalDT(f.end||s.end)}">`,ne!==s.end),
          corrRow('实际占用时长',fmtH(s.occupy),newOcc!=null?`<strong>${fmtH(newOcc)}</strong>（自动计算）`:'—',newOcc!=null&&Math.abs(newOcc-s.occupy)>0.05),
          corrRow('标准时长（快照）',fmtH(s.hours),fmtH(s.hours)+'<div class="loop-sub">历史快照不可修正</div>',false)
        ])}
        ${warns.length?`<div class="cd-warn-line" style="margin-top:12px">${warns.map(w=>'⚠ '+w).join('<br>')}</div>`:''}
      </div>
    </div>`;
  }

  function corrInterruptPanel(c,exec){
    if(!exec) return '';
    const items=[]; exec.mains.forEach(m=>m.subs.forEach(s=>s.interrupts.forEach((it,i)=>items.push({key:m.name+'|'+s.name+'|'+i,main:m.name,subName:s.name,it,idx:i}))));
    const list=`<div class="pc-card ana-card corr-sub-list">
      <div class="pc-card-head"><div><div class="pc-card-title">中断记录</div><div class="pc-card-sub">点击选择需修正的中断记录</div></div></div>
      ${items.length?items.map(o=>`<button class="corr-int-item ${state.corrIntKey===o.key?'active':''}" data-action="corr-select-int" data-key="${o.key}">
        <span class="corr-int-sub">${o.main} / ${o.subName} · 中断${o.idx+1}</span>
        <span class="corr-int-reason">${o.it.cat} / ${o.it.reason}${corrIsReasonStopped(o.it.cat,o.it.reason)?'<em class="corr-stopped">（已停用）</em>':''}</span>
        <span class="corr-int-time">${(o.it.start||'').slice(5)} → ${(o.it.end||'').slice(5)} · ${fmtH(o.it.minutes)}</span>
      </button>`).join(''):'<div class="empty-cell" style="padding:32px;text-align:center">当前循环暂无中断记录</div>'}
    </div>`;
    const sel=items.find(x=>x.key===state.corrIntKey);
    if(!sel) return `<div class="corr-two-col">${list}<div class="pc-card ana-card"><div class="empty-cell" style="padding:48px 24px;text-align:center">请从左侧选择需要修正的中断记录</div></div></div>`;
    const f=state.corrForm; const it=sel.it;
    const ns=fromLocalDT(f.start), ne=fromLocalDT(f.end);
    const newMin=(ns&&ne&&ne>ns)?Math.round(diffH(ns,ne)*10)/10:null;
    const stopped=corrIsReasonStopped(it.cat,it.reason);
    const reasonOpts=corrReasonOptions(f.cat||it.cat,it.reason);
    return `<div class="corr-two-col">${list}
      <div class="pc-card ana-card">
        <div class="pc-card-head"><div><div class="pc-card-title">中断记录修正 · ${sel.main} / ${sel.subName} / 中断${sel.idx+1}</div><div class="pc-card-sub">中断时长由起止时间自动计算；历史原因即使已停用也正常保留显示</div></div></div>
        ${corrCompareTable([
          corrRow('原因分类',it.cat,`<select class="small-control" id="ci-cat">${reasonCategories.map(x=>`<option ${f.cat===x.name?'selected':''}>${x.name}</option>`).join('')}</select>`,(f.cat||it.cat)!==it.cat),
          corrRow('中断原因',it.reason+(stopped?'<em class="corr-stopped">（已停用）</em>':''),`<select class="small-control" id="ci-reason">${reasonOpts.map(n=>`<option ${f.reason===n?'selected':''}>${n}</option>`).join('')}</select>`,(f.reason||it.reason)!==it.reason),
          corrRow('开始时间',it.start,`<input type="datetime-local" class="small-control corr-dt" id="ci-start" value="${toLocalDT(f.start||it.start)}">`,ns!==it.start),
          corrRow('结束时间',it.end,`<input type="datetime-local" class="small-control corr-dt" id="ci-end" value="${toLocalDT(f.end||it.end)}">`,ne!==it.end),
          corrRow('中断时长',fmtH(it.minutes),newMin!=null?`<strong>${fmtH(newMin)}</strong>（自动计算）`:'—',newMin!=null&&Math.abs(newMin-it.minutes)>0.05),
          corrRow('具体事项',it.detail||'—',`<input class="small-control" id="ci-detail" value="${f.detail!=null?f.detail:(it.detail||'')}">`,(f.detail||'')!==(it.detail||''))
        ])}
        ${newMin!=null&&it.minutes&&newMin<it.minutes*0.5?`<div class="cd-warn-line" style="margin-top:12px">⚠ 修正后中断时长明显偏短，请再次确认。</div>`:''}
      </div>
    </div>`;
  }

  function corrResultPanel(c,exec){
    const f=state.corrForm; const flat=corrFlatSubs(c);
    const lastEnd=flat.length?flat[flat.length-1].sub.end:null;
    const ne=fromLocalDT(f.endTime);
    const newDur=(ne&&ne>c.startTime)?Math.round(diffH(c.startTime,ne)*10)/10:null;
    const err=ne&&ne<=c.startTime?'循环结束时间需晚于开始时间':(ne&&lastEnd&&ne<lastEnd?'循环结束时间不能早于最后一道工序结束时间（'+lastEnd+'）':null);
    return `<div class="pc-card ana-card">
      <div class="pc-card-head"><div><div class="pc-card-title">循环结果修正</div><div class="pc-card-sub">实际循环时长由起止时间自动计算；结束时间不能早于最后一道工序结束时间</div></div></div>
      ${corrCompareTable([
        corrRow('循环开始时间',c.startTime,c.startTime+'<div class="loop-sub">不可修正</div>',false),
        corrRow('循环结束时间',c.endTime,`<input type="datetime-local" class="small-control corr-dt" id="cr-end" value="${toLocalDT(f.endTime||c.endTime)}">`,ne!==c.endTime),
        corrRow('实际循环时长',fmtH(c.actualDuration),newDur!=null?`<strong>${fmtH(newDur)}</strong>（自动计算）`:'—',newDur!=null&&Math.abs(newDur-c.actualDuration)>0.05),
        corrRow('最后一道工序结束时间',lastEnd||'—',lastEnd||'—'+'<div class="loop-sub">校验基准</div>',false)
      ])}
      ${err?`<div class="cd-warn-line" style="margin-top:12px">⚠ ${err}</div>`:''}
    </div>`;
  }

  function corrConfirmModal(){
    if(!state.corrConfirmOpen) return '';
    const c=projectCycles.find(x=>x.id===state.corrDetailId); if(!c) return '';
    const r=corrCollect(c);
    return `<section class="modal ${state.corrConfirmOpen?'open':''}" aria-modal="true">
      <div class="modal-head"><h3>确认修正当前数据？</h3><button class="icon-btn" data-action="corr-confirm-cancel">×</button></div>
      <div class="modal-body">
        <div class="cc-cycle">修正对象：${r.object}</div>
        <div class="cc-checks">
          ${r.changes.map(ch=>`<div class="cc-check ok"><span class="cc-ic">✎</span><span>${ch.f}：<strong>${ch.old}</strong> → <strong>${ch.nw}</strong></span></div>`).join('')}
          ${r.previews.map(p=>`<div class="cc-check ok"><span class="cc-ic">↻</span><span>${p}（自动重新计算）</span></div>`).join('')}
          ${r.warnings.map(w=>`<div class="cc-check fail"><span class="cc-ic">⚠</span><span>${w}</span></div>`).join('')}
        </div>
        <div class="info-strip" style="margin-top:10px">相关统计数据将自动重新计算；修正完成后将永久保留此次修改记录（修改前后数据、修正原因、操作人与时间），修正记录不可删除。</div>
      </div>
      <div class="modal-foot"><button class="secondary-btn" data-action="corr-confirm-cancel">取消</button><button class="primary-btn" data-action="corr-confirm-apply">确认修正</button></div>
    </section>`;
  }

  function logTypeTag(type) {
    const map = {新增:'green', 修改:'orange', 删除:'red', 启用:'green', 停用:'gray', 同步:'blue', 开始:'blue', 确认:'green', 修正:'blue', 导入:'blue'};
    return `<span class="tag ${map[type]||'gray'}">${type}</span>`;
  }
  function logResultTag(result) {
    return result==='成功' ? `<span class="op-result op-ok">成功</span>` : `<span class="op-result op-fail">失败</span>`;
  }

  function adminLogs() {
    const f = state.logFilters;
    const modules = ['全部','隧道与掌子面','工序模板','标准用时','中断原因','月度计划','资源配置','循环记录','数据修正'];
    const types = ['全部','新增','修改','删除','启用','停用','同步','开始','确认','修正','导入'];
    const operators = ['全部'].concat([...new Set(logRecords.map(r=>r.operator))]);
    const kw = f.keyword ? f.keyword.toLowerCase() : '';
    const list = logRecords.filter(r=>{
      if(f.module && f.module!=='全部' && r.module!==f.module) return false;
      if(f.type && f.type!=='全部' && r.type!==f.type) return false;
      if(f.operator && f.operator!=='全部' && r.operator!==f.operator) return false;
      const d = r.time.slice(0,10);
      if(f.startDate && d < f.startDate) return false;
      if(f.endDate && d > f.endDate) return false;
      if(kw){
        const hay = [r.module,r.type,r.object,r.summary,r.operator,r.ip,(r.reason||''),(r.failReason||''),JSON.stringify(r.info||{}),(r.additions||[]).join(','),(r.deletions||[]).join(','),(r.reorders||[]).join(','),(r.impacts||[]).join(',')].join(' ').toLowerCase();
        if(hay.indexOf(kw)<0) return false;
      }
      return true;
    }).sort((a,b)=> b.time.localeCompare(a.time));
    const pageSize = 10;
    const totalPages = Math.max(1, Math.ceil(list.length/pageSize));
    if(state.logPage>totalPages) state.logPage = totalPages;
    const pageData = list.slice((state.logPage-1)*pageSize, state.logPage*pageSize);
    return `<div class="page-toolbar"><div class="page-toolbar-left"><h2>操作日志</h2><p>记录项目管理端关键业务数据变更操作，支持按模块、操作类型、操作人员和时间进行查询追溯。</p></div></div>
      <div class="cycle-filters">
        <div class="cf-item"><label>功能模块</label><select class="small-control" id="lgf-module">${modules.map(m=>`<option ${f.module===m?'selected':''}>${m}</option>`).join('')}</select></div>
        <div class="cf-item"><label>操作类型</label><select class="small-control" id="lgf-type">${types.map(t=>`<option ${f.type===t?'selected':''}>${t}</option>`).join('')}</select></div>
        <div class="cf-item"><label>操作人</label><select class="small-control" id="lgf-operator">${operators.map(o=>`<option ${f.operator===o?'selected':''}>${o}</option>`).join('')}</select></div>
        <div class="cf-item"><label>操作时间</label><div class="cf-range"><input type="date" class="small-control" id="lgf-start" value="${f.startDate}"><span class="cf-tilde">~</span><input type="date" class="small-control" id="lgf-end" value="${f.endDate}"></div></div>
        <div class="cf-item cf-key"><label>关键字</label><input class="small-control" id="lgf-keyword" value="${f.keyword||''}" placeholder="循环编号 / 模板名称 / 掌子面 / 标准用时方案 / 中断原因名称"></div>
        <div class="cf-actions"><button class="primary-btn" data-action="search-logs">查询</button><button class="ghost-btn" data-action="reset-logs">重置</button></div>
      </div>
      <div class="table-card"><div class="table-toolbar"><h3>操作日志</h3><span class="table-meta">共 ${list.length} 条 · 操作日志仅可查询查看，不可编辑或删除</span></div>
        <table class="data-table cycle-table"><thead><tr>${['操作时间','操作人','功能模块','操作类型','操作对象','操作内容摘要','操作结果','操作'].map(h=>`<th>${h}</th>`).join('')}</tr></thead>
        <tbody>${pageData.length?pageData.map(r=>`<tr>
          <td class="lg-time">${r.time.slice(5)}</td>
          <td>${r.operator}</td>
          <td>${r.module}</td>
          <td>${logTypeTag(r.type)}</td>
          <td class="lg-obj">${r.object}</td>
          <td class="lg-sum">${r.summary||'—'}</td>
          <td>${logResultTag(r.result)}</td>
          <td><button class="table-link" data-action="log-view" data-lid="${r.id}">查看</button></td>
        </tr>`).join(''):'<tr><td colspan="8" class="empty-cell">暂无符合条件的操作日志</td></tr>'}</tbody></table>
        ${totalPages>1?`<div class="table-pagination"><button class="pg-btn" data-action="log-page" data-pg="prev" ${state.logPage<=1?'disabled':''}>上一页</button><span class="pg-info">第 ${state.logPage} / ${totalPages} 页</span><button class="pg-btn" data-action="log-page" data-pg="next" ${state.logPage>=totalPages?'disabled':''}>下一页</button></div>`:''}
      </div>
      <div class="ana-note"><strong>操作日志说明</strong><ol>
        <li>操作日志记录项目管理端关键业务数据变更行为。</li>
        <li>新增、修改、删除、启停、同步、开始、确认、数据修正等关键操作自动留痕。</li>
        <li>普通查询、查看、分页等不产生业务数据变化的行为不记录。</li>
        <li>修改类操作保留关键字段修改前后内容。</li>
        <li>数据修正会同时生成业务修正记录和系统操作日志。</li>
        <li>操作日志只允许查询和查看，不允许编辑或删除。</li>
      </ol></div>`;
  }

  function logDetailModal() {
    if(!state.logDetailId) return '';
    const r = logRecords.find(x=>x.id===state.logDetailId); if(!r) return '';
    const info=(l,v)=>`<div class="cd-info"><label>${l}</label><div class="cd-info-v">${v||'—'}</div></div>`;
    let contentHtml = '';
    if(r.summary) contentHtml += `<div class="lg-sum-full">${r.summary}</div>`;
    const blocks=[];
    if(r.additions&&r.additions.length) blocks.push({cls:'add',title:'新增',items:r.additions});
    if(r.deletions&&r.deletions.length) blocks.push({cls:'del',title:'删除',items:r.deletions});
    if(r.reorders&&r.reorders.length) blocks.push({cls:'reorder',title:'顺序调整',items:r.reorders});
    if(r.impacts&&r.impacts.length) blocks.push({cls:'impact',title:'关联影响',items:r.impacts});
    if(blocks.length) contentHtml += `<div class="lg-blocks">${blocks.map(b=>`<div class="lg-block lg-block-${b.cls}"><div class="lg-block-title">${b.title}</div>${b.items.map(it=>`<div class="lg-block-item">${it}</div>`).join('')}</div>`).join('')}</div>`;
    if(r.reason) contentHtml += `<div class="lg-reason"><label>修正原因</label><div class="corr-reason-full">${r.reason}</div></div>`;
    if(r.failReason) contentHtml += `<div class="lg-fail"><label>失败原因</label><div>${r.failReason}</div></div>`;
    if(r.info){
      const isDelete = r.type==='删除';
      contentHtml += `<div class="lg-info"><div class="lg-info-title">${isDelete?'删除前信息':'操作信息'}</div><div class="lg-info-grid">${Object.keys(r.info).map(k=>`<div class="cd-info"><label>${k}</label><div class="cd-info-v">${r.info[k]}</div></div>`).join('')}</div></div>`;
    }
    let changeHtml = '';
    if((r.type==='修改'||r.type==='修正') && r.changes && r.changes.length){
      changeHtml = `<table class="data-table log-change-table"><thead><tr><th>字段</th><th>修改前</th><th>修改后</th></tr></thead><tbody>${r.changes.map(ch=>`<tr class="log-chg-row"><td class="lg-fld">${ch.field}</td><td class="log-cur">${ch.old}</td><td class="log-new">${ch.nw}</td></tr>`).join('')}</tbody></table>`;
    } else {
      const note = r.type==='删除' ? '该记录为删除操作，业务数据删除前信息见上方「删除前信息」。' : (r.type==='新增'?'本操作为新增操作，新增内容见上方「操作内容」。':(r.type==='同步'?'本操作为同步工序结构操作，变更内容见上方「操作内容」。':(r.type==='开始'?'本操作为开始循环的重要业务留痕，循环信息见上方「操作内容」。':(r.type==='确认'?'本操作为确认循环完成的重要业务留痕，循环信息见上方「操作内容」。':'本操作为状态变更操作，无需展示修改前后对比。'))));
      changeHtml = `<div class="lg-change-note">${note}</div>`;
    }
    return `<section class="modal wide ${state.logDetailId?'open':''}" aria-modal="true">
      <div class="modal-head"><h3>操作日志详情（只读）</h3><button class="icon-btn" data-action="close-log-detail">×</button></div>
      <div class="modal-body">
        <div class="form-section-title">基本信息</div>
        <div class="cd-ov-grid" style="border-top:none;padding-top:0">
          ${info('操作模块',r.module)}${info('操作类型',logTypeTag(r.type))}${info('操作对象',r.object)}
          ${info('操作人',r.operator)}${info('操作时间',r.time)}${info('操作结果',logResultTag(r.result))}
          ${info('IP地址',r.ip||'—')}
        </div>
        <div class="form-section-title">操作内容</div>
        <div class="lg-content">${contentHtml||'<div class="empty-cell">—</div>'}</div>
        <div class="form-section-title">数据变更</div>
        <div class="lg-change">${changeHtml}</div>
        <div class="info-strip">操作日志为系统统一审计记录，仅可查询查看，不可编辑或删除。</div>
      </div>
      <div class="modal-foot"><button class="secondary-btn" data-action="close-log-detail">关闭</button></div>
    </section>`;
  }

  /* ===================== 系统管理 · 组织结构 ===================== */

  function orgIcon(type) {
    return ({company:icons.resource, dept:icons.users, team:icons.users}[type] || icons.users);
  }
  function typeName(t) { return ({company:'公司',dept:'部门',team:'班组'}[t] || t); }
  function allowedChildTypes(parentType) {
    if (parentType==='company') return ['company','dept'];
    if (parentType==='dept') return ['dept','team'];
    return [];
  }
  function canHaveChildren(o) { return o.type==='company' || o.type==='dept'; }
  function orgPath(id) {
    const parts = []; let cur = organizations.find(o=>o.id===id);
    while (cur) { parts.unshift(cur.name); cur = organizations.find(o=>o.id===cur.parentId); }
    return parts.join(' / ');
  }
  function projectForOrg(orgId) { return projects.find(p=>p.orgId===orgId); }

  function adminOrgStructure() {
    const cur = organizations.find(o=>o.id===state.selectedOrgId) || organizations[0];
    return `<div class="page-toolbar"><div class="page-toolbar-left"><h2>组织机构管理</h2><p>仅维护企业内部组织关系，不含隧道、掌子面等施工业务对象</p></div><button class="primary-btn" data-action="open-org-modal" data-org-parent="${cur.id}">＋ 新增组织</button></div>
      <div class="org-layout">
        <div class="org-tree-panel">
          <div class="org-tree-head">组织层级</div>
          ${renderOrgTree()}
        </div>
        <div class="org-detail-panel">
          ${renderOrgDetail(cur)}
        </div>
      </div>`;
  }

  function renderOrgTree() {
    const roots = organizations.filter(o=>o.parentId===null).sort((a,b)=>a.sort-b.sort);
    return `<div class="org-tree">${roots.map(o=>orgTreeNode(o)).join('')}</div>`;
  }

  function orgTreeNode(o) {
    const children = organizations.filter(c=>c.parentId===o.id).sort((a,b)=>a.sort-b.sort);
    const hasChildren = children.length>0;
    const isProject = o.type==='dept' && o.isProjectDept;
    const nameHtml = isProject ? `${o.name}<span class="org-tag">项目部</span>` : o.name;
    const collapsed = state.orgCollapsed[o.id];
    return `<div class="org-tree-node">
      <div class="org-tree-row ${state.selectedOrgId===o.id?'active':''}" data-org="${o.id}">
        ${hasChildren?`<button class="org-toggle" data-org-toggle="${o.id}">${icons.chevron}</button>`:`<span class="org-toggle-spacer"></span>`}
        <span class="org-node-icon">${orgIcon(o.type)}</span>
        <span class="org-node-name">${nameHtml}</span>
        <span class="org-node-type">${typeName(o.type)}</span>
      </div>
      ${hasChildren&&!collapsed?`<div class="org-tree-children">${children.map(c=>orgTreeNode(c)).join('')}</div>`:''}
    </div>`;
  }

  function renderOrgDetail(o) {
    const parent = organizations.find(p=>p.id===o.parentId);
    const children = organizations.filter(c=>c.parentId===o.id).sort((a,b)=>a.sort-b.sort);
    const proj = projectForOrg(o.id);
    const isProject = o.type==='dept' && o.isProjectDept;
    const canAdd = canHaveChildren(o);
    const infoRow = (label,value,readonly=false) => `<div class="info-row ${readonly?'readonly':''}"><label>${label}</label><div class="info-value">${value}</div></div>`;
    return `<div class="org-detail-head">
        <div class="org-detail-title">${o.name}${isProject?'<span class="org-tag">项目部</span>':''}</div>
        <div class="org-detail-actions">
          ${canAdd?`<button class="ghost-btn" data-action="open-org-modal" data-org-parent="${o.id}">＋ 新增下级</button>`:''}
          <button class="ghost-btn" data-action="open-org-edit" data-org-id="${o.id}">编辑</button>
          <button class="ghost-btn" data-action="delete-org" data-org-id="${o.id}">删除</button>
        </div>
      </div>
      <div class="org-info-grid">
        ${infoRow('组织名称',o.name)}
        ${infoRow('上级组织',parent?parent.name:'—')}
        ${infoRow('组织类型',typeName(o.type))}
        ${infoRow('是否为项目部',isProject?'是':'否')}
        ${infoRow('组织状态',o.status==='enabled'?'启用':'停用')}
        ${infoRow('是否统计',o.inStatistics?'是':'否')}
        ${infoRow('排序',o.sort)}
        ${infoRow('备注',o.remark||'—')}
        ${isProject&&proj?infoRow('关联工程项目',proj.name,true):''}
      </div>
      <div class="org-children-head">下级组织（${children.length}）</div>
      ${children.length?`<div class="org-children-list">${children.map(c=>{
        const cIsProject = c.type==='dept' && c.isProjectDept;
        const cName = cIsProject?`${c.name}<span class="org-tag">项目部</span>`:c.name;
        return `<div class="org-child-row" data-org="${c.id}"><span class="org-node-icon">${orgIcon(c.type)}</span><span class="org-child-name">${cName}</span><span class="org-node-type">${typeName(c.type)}</span><span class="org-child-actions"><button class="table-link" data-action="open-org-edit" data-org-id="${c.id}">编辑</button><button class="table-link" data-action="delete-org" data-org-id="${c.id}">删除</button></span></div>`;
      }).join('')}</div>`:`<div class="empty-hint">该组织暂无下级组织</div>`}
      ${isProject?`<div class="org-note">项目部组织节点仅记录组织归属与权限数据范围；项目部与工程项目的实际绑定关系在「系统管理 → 工程项目信息」中维护。</div>`:''}`;
  }

  function syncOrgForm() {
    const f = state.orgForm;
    const n = $('#org-name'); if (n) f.name = n.value;
    const t = $('#org-type'); if (t) f.type = t.value;
    const s = $('#org-status'); if (s) f.status = s.value;
    const st = $('#org-stat'); if (st) f.inStatistics = st.value==='true';
    const so = $('#org-sort'); if (so) f.sort = so.value;
    const r = $('#org-remark'); if (r) f.remark = r.value;
  }

  function saveOrg() {
    syncOrgForm();
    const f = state.orgForm;
    if (!f.name || !f.name.trim()) { showToast('请输入组织名称'); return; }
    f.isProjectDept = (f.type==='dept') ? !!f.isProjectDept : false;
    if (state.orgModalMode==='edit' && state.orgEditId) {
      const orig = organizations.find(o=>o.id===state.orgEditId);
      const proj = projects.find(p=>p.orgId===state.orgEditId);
      if (orig && orig.isProjectDept && proj && !(f.type==='dept' && f.isProjectDept)) {
        showToast('该组织已关联工程项目「'+proj.name+'」，不可取消项目部属性，请先解除关联');
        return;
      }
      Object.assign(orig, {name:f.name, type:f.type, isProjectDept:f.isProjectDept, status:f.status, inStatistics:f.inStatistics, sort:+f.sort||0, remark:f.remark||''});
      showToast('组织已更新');
    } else {
      const newId = 'o'+Date.now();
      organizations.push({id:newId, parentId:f.parentId, name:f.name, type:f.type, isProjectDept:f.isProjectDept, status:f.status, inStatistics:f.inStatistics, sort:+f.sort||0, remark:f.remark||''});
      state.selectedOrgId = newId;
      showToast('组织已新增');
    }
    state.orgModalOpen = false;
    render();
  }

  function deleteOrg(id) {
    const o = organizations.find(x=>x.id===id); if (!o) return;
    if (organizations.some(c=>c.parentId===id)) { showToast('该组织下存在下级组织，请先删除下级'); return; }
    const proj = projects.find(p=>p.orgId===id);
    if (proj) { showToast('该项目部已关联工程项目「'+proj.name+'」，请先在“工程项目信息”解除关联'); return; }
    const parentId = o.parentId;
    organizations = organizations.filter(x=>x.id!==id);
    if (state.selectedOrgId===id) state.selectedOrgId = parentId || 'hq';
    render();
    showToast('组织已删除');
  }

  function orgModal() {
    if (!state.orgModalOpen) return '';
    const isEdit = state.orgModalMode==='edit';
    const form = state.orgForm;
    const parent = organizations.find(o=>o.id===form.parentId);
    const parentType = parent ? parent.type : 'company';
    const typeOptions = allowedChildTypes(parentType);
    const showProjectFlag = form.type==='dept';
    const projectFlagEnabled = parentType==='company';
    return `<section class="modal ${state.orgModalOpen?'open':''}" aria-modal="true">
      <div class="modal-head"><h3>${isEdit?'编辑组织':'新增组织'}</h3><button class="icon-btn" data-action="close-org-modal">×</button></div>
      <div class="modal-body">
        <div class="form-field"><label>上级组织</label><input class="form-control" value="${parent?parent.name:'—'}" readonly></div>
        <div class="form-field"><label>组织名称</label><input class="form-control" id="org-name" value="${form.name||''}"></div>
        <div class="form-field"><label>组织类型</label><select class="form-control" id="org-type">${typeOptions.map(t=>`<option value="${t}" ${form.type===t?'selected':''}>${typeName(t)}</option>`).join('')}</select></div>
        ${showProjectFlag?`<div class="form-field"><label>是否为项目部</label>${projectFlagEnabled?`<div class="segmented"><button data-org-project-flag="true" class="${form.isProjectDept?'active':''}">是</button><button data-org-project-flag="false" class="${!form.isProjectDept?'active':''}">否</button></div>`:`<div class="readonly-flag">否（部门下不允许再创建项目部）</div>`}</div>`:''}
        <div class="two-col">
          <div class="form-field"><label>组织状态</label><select class="form-control" id="org-status">${['enabled','disabled'].map(s=>`<option value="${s}" ${form.status===s?'selected':''}>${s==='enabled'?'启用':'停用'}</option>`).join('')}</select></div>
          <div class="form-field"><label>是否统计</label><select class="form-control" id="org-stat">${[true,false].map(v=>`<option value="${v}" ${form.inStatistics===v?'selected':''}>${v?'是':'否'}</option>`).join('')}</select></div>
        </div>
        <div class="form-field"><label>排序</label><input class="form-control" id="org-sort" type="number" value="${form.sort}"></div>
        <div class="form-field"><label>备注</label><textarea class="form-control" id="org-remark">${form.remark||''}</textarea></div>
      </div>
      <div class="modal-foot"><button class="secondary-btn" data-action="close-org-modal">取消</button><button class="primary-btn" data-action="save-org">${isEdit?'保存':'确定新增'}</button></div>
    </section>`;
  }

  /* ===================== 系统管理 · 工程项目信息 ===================== */

  function adminProjectInfo() {
    const rows = projects.map(p=>{
      const linked = !!p.orgId;
      return [
        `<strong>${p.name}</strong>`,
        linked ? p.orgPath : '<span style="color:var(--muted)">未关联组织</span>',
        `<span class="tag ${linked?'blue':'gray'}">${linked?'已关联':'未关联'}</span>`,
        `${linked?`<button class="table-link" data-action="unlink-project" data-project="${p.id}">解除关联</button> `:''}<button class="table-link" data-action="open-link-modal" data-project="${p.id}">${linked?'重新关联':'关联组织'}</button>`
      ];
    });
    return `<div class="page-toolbar"><div class="page-toolbar-left"><h2>工程项目信息</h2><p>工程项目与项目部组织节点在此建立关联；组织节点本身不绑定项目</p></div><button class="primary-btn">＋ 新增项目</button></div>
      ${table(['工程项目','工程所在组织节点','关联状态','操作'], rows)}`;
  }

  function linkModal() {
    if (!state.linkModalOpen) return '';
    const proj = projects.find(p=>p.id===state.linkProjectId);
    const currentOrgId = proj ? proj.orgId : '';
    return `<section class="modal ${state.linkModalOpen?'open':''}" aria-modal="true">
      <div class="modal-head"><h3>关联组织 · ${proj?proj.name:''}</h3><button class="icon-btn" data-action="close-link-modal">×</button></div>
      <div class="modal-body">
        <div class="info-strip">仅“项目部”类型组织节点可选择；其他节点正常展示但置灰不可选。已停用的项目部不可新关联。</div>
        <div class="link-org-tree">${renderLinkTree(null, currentOrgId)}</div>
      </div>
    </section>`;
  }

  function renderLinkTree(parentId, currentOrgId) {
    const nodes = organizations.filter(o=>o.parentId===parentId).sort((a,b)=>a.sort-b.sort);
    return nodes.map(o=>{
      const children = organizations.filter(c=>c.parentId===o.id);
      const isProject = o.type==='dept' && o.isProjectDept;
      const selectable = isProject && o.status==='enabled';
      const selected = currentOrgId===o.id;
      return `<div class="link-tree-node ${selectable?'selectable':'disabled'} ${selected?'selected':''}" ${selectable?`data-link-org="${o.id}"`:''}>
          <span class="org-node-icon">${orgIcon(o.type)}</span>
          <span class="link-tree-name">${o.name}${isProject?' <span class="org-tag">项目部</span>':''}</span>
          ${selectable?`<span class="link-pick">选择</span>`:`<span class="link-disabled-tag">不可选</span>`}
        </div>
        ${children.length?`<div class="link-tree-children">${renderLinkTree(o.id, currentOrgId)}</div>`:''}`;
    }).join('');
  }

  function selectLinkOrg(targetId) {
    const proj = projects.find(p=>p.id===state.linkProjectId);
    const target = organizations.find(o=>o.id===targetId);
    if (!proj || !target) return;
    if (proj.orgId===targetId) { state.linkModalOpen=false; render(); return; }
    const targetHasOther = projects.some(p=>p.orgId===targetId && p.id!==proj.id);
    const projHad = !!proj.orgId;
    if ((projHad || targetHasOther) && !confirm('该操作将覆盖原有项目部关联关系，是否继续？')) { return; }
    proj.orgId = targetId;
    proj.orgPath = orgPath(targetId);
    state.linkModalOpen = false;
    render();
    showToast('已关联项目部：'+proj.orgPath);
  }

  function table(headers,rows) {
    return `<div class="table-card"><table class="data-table"><thead><tr>${headers.map(h=>`<th>${h}</th>`).join('')}</tr></thead><tbody>${rows.map(r=>`<tr>${r.map(c=>`<td>${c??'—'}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
  }

  function renderGroupPage() {
    const pages={overview:groupOverview,grouptemplates:groupTemplateLib,reasons:groupReasonLib,comparison:groupComparison,efficiency:groupEfficiency,interruptions:groupInterruptions,quality:groupQuality};
    return (pages[state.groupPage]||groupOverview)();
  }

  function groupOverview() {
    return `<div class="group-banner"><div><h2>集团隧道工序写实分析中心</h2><p>围绕施工循环、工序用时、中断原因、资源投入和进尺效率，形成集团—公司—项目—隧道多层级穿透分析。</p></div><div class="group-banner-meta">统计截止<br><strong>2026-08-06 12:51</strong></div></div>
      <div class="pc-kpis">${pcKpi('接入项目','12','个','覆盖18座隧道','up')}${pcKpi('累计施工循环','1,286','个','本月新增216个','up')}${pcKpi('平均循环时长','25.9','小时','较上月下降3.2%','up')}${pcKpi('数据完整率','96.8','%','补录率7.3%','up')}</div>
      <div class="desktop-grid"><div class="pc-card"><div class="pc-card-head"><div><div class="pc-card-title">项目循环效率排名</div><div class="pc-card-sub">平均循环时长越短排名越靠前</div></div></div>${rankList()}</div><div class="pc-card"><div class="pc-card-head"><div><div class="pc-card-title">集团中断原因结构</div><div class="pc-card-sub">累计影响时长占比</div></div></div>${pareto(causes.slice().sort((a,b)=>b[2]-a[2]).slice(0,6))}</div></div>
      <div class="desktop-grid equal"><div class="pc-card"><div class="pc-card-head"><div><div class="pc-card-title">月度循环效率趋势</div><div class="pc-card-sub">平均循环时间与平均进尺</div></div></div>${lineChart()}</div><div class="pc-card"><div class="pc-card-head"><div><div class="pc-card-title">数据质量概览</div><div class="pc-card-sub">完整性、及时性和修正率</div></div></div>${qualityCards()}</div></div>`;
  }

  function rankList() {
    const data=[['成达万项目',21.8,88],['科什特伯隧道项目',26.5,72],['合武铁路项目',27.2,68],['漳汕高铁项目',28.4,61],['宝中铁路项目',30.1,54]];
    return `<div class="rank-list">${data.map((x,i)=>`<div class="rank-row"><span class="rank-no ${i<3?'top':''}">${i+1}</span><span>${x[0]}</span><div class="rank-track"><span style="width:${x[2]}%"></span></div><strong>${x[1]}h</strong></div>`).join('')}</div>`;
  }

  function qualityCards() {
    return `<div class="data-quality-grid">${[['字段完整率',98.2,98.2],['及时填报率',94.6,94.6],['人工补录率',7.3,73],['修正通过率',82.5,82.5]].map(x=>`<div class="quality-card"><div class="quality-top"><span>${x[0]}</span><span>本月</span></div><div class="quality-score">${x[1]}%</div><div class="quality-bar"><span style="width:${x[2]}%"></span></div></div>`).join('')}</div>`;
  }

  function groupComparison() {
    const data=[['成达万项目','5座','328','21.8h','3.2m','97.4%'],['科什特伯隧道项目','1座','36','26.5h','3.5m','96.8%'],['合武铁路项目','4座','296','27.2h','2.9m','95.1%'],['漳汕高铁项目','3座','244','28.4h','3.0m','93.6%'],['宝中铁路项目','5座','382','30.1h','2.7m','92.8%']];
    return `<div class="page-toolbar"><div class="page-toolbar-left"><h2>项目横向对比</h2><p>按相同围岩等级、工法及模板口径对比循环效率</p></div><div class="page-actions"><button class="ghost-btn">围岩：IV级</button><button class="primary-btn">导出对比</button></div></div><div class="desktop-grid"><div class="pc-card"><div class="pc-card-head"><div><div class="pc-card-title">平均循环时间排名</div><div class="pc-card-sub">单位：小时</div></div></div>${rankList()}</div><div class="pc-card"><div class="pc-card-head"><div><div class="pc-card-title">项目中断率对比</div><div class="pc-card-sub">中断时长 / 实际循环时长</div></div></div>${pareto([['01','科什特伯',22.5],['02','成达万',16.2],['03','合武铁路',19.4],['04','漳汕高铁',24.1],['05','宝中铁路',26.8]])}</div></div>${table(['项目','隧道数量','累计循环','平均循环时长','平均进尺','数据完整率'],data)}`;
  }

  function groupEfficiency() {
    return `<div class="page-toolbar"><div class="page-toolbar-left"><h2>集团工序效率分析</h2><p>识别不同项目共同瓶颈工序和最佳实践</p></div><button class="primary-btn">生成分析简报</button></div><div class="desktop-grid"><div class="pc-card"><div class="pc-card-head"><div><div class="pc-card-title">集团平均工序耗时</div><div class="pc-card-sub">IV级围岩 · 3.6m模板口径</div></div></div>${horizontalProcessChart()}</div><div class="pc-card"><div class="pc-card-head"><div><div class="pc-card-title">主要超时工序</div><div class="pc-card-sub">项目覆盖数量 / 平均超时</div></div></div>${pareto([['05','通风出渣',153.7],['09','喷射混凝土',87.6],['06','立架准备',44.8],['02','施工准备',22],['04','装药爆破',14.5]])}</div></div><div class="table-card"><div class="table-toolbar"><h3>项目工序效率明细</h3><div class="table-filters"><select class="small-control"><option>Ⅳ-3.6模板</option></select></div></div>${table(['项目','通风出渣','喷射混凝土','立架准备','平均循环','评价'],[['成达万项目','380m','290m','75m','21.8h','<span class="tag green">优秀</span>'],['科什特伯项目','453.7m','327.6m','94.8m','26.5h','<span class="tag orange">需优化</span>'],['合武铁路项目','410m','315m','88m','27.2h','<span class="tag blue">正常</span>']])}</div>`;
  }

  function groupInterruptions() {
    return `<div class="page-toolbar"><div class="page-toolbar-left"><h2>中断原因专题分析</h2><p>定位组织衔接、交叉施工和资源保障造成的时间损失</p></div><button class="primary-btn">原因治理台账</button></div><div class="pc-kpis">${pcKpi('累计中断时长','8,642','小时','本月1,138小时','down')}${pcKpi('主要原因','工序交叉','','占比38.12%','down')}${pcKpi('资源保障中断','13.64','%','风水电问题','down')}${pcKpi('较上月改善','6.8','%','中断率下降','up')}</div><div class="desktop-grid"><div class="pc-card"><div class="pc-card-head"><div><div class="pc-card-title">中断原因帕累托</div><div class="pc-card-sub">80%的时间损失集中于少数原因</div></div></div>${pareto(causes.slice().sort((a,b)=>b[2]-a[2]).slice(0,8))}</div><div class="pc-card"><div class="pc-card-head"><div><div class="pc-card-title">治理建议（示例）</div><div class="pc-card-sub">基于数据结构生成，不替代业务判断</div></div></div><div class="reason-grid" style="grid-template-columns:1fr">${[['工序交叉','优化运输通道使用窗口，明确仰拱、二衬与掌子面作业时段。'],['风水电保障','建立风带、临电和排水设施班前检查与备件机制。'],['中心水沟冲突','将水沟施工纳入周计划协同，减少作业面和通道占用。']].map((x,i)=>`<div class="reason-card"><div class="reason-code">治理方向 ${i+1}</div><h4>${x[0]}</h4><p>${x[1]}</p></div>`).join('')}</div></div></div>`;
  }

  function groupQuality() {
    return `<div class="page-toolbar"><div class="page-toolbar-left"><h2>数据质量分析</h2><p>识别漏填、补录、异常时长、字典不一致和未闭合循环</p></div><button class="primary-btn">下发整改清单</button></div>${qualityCards()}<div class="desktop-grid"><div class="pc-card"><div class="pc-card-head"><div><div class="pc-card-title">质量问题分布</div><div class="pc-card-sub">本月累计发现128条问题</div></div></div>${pareto([['01','字段缺失',42],['02','中断标识矛盾',31],['03','原因字典不一致',24],['04','时长异常',18],['05','重复循环编号',13]])}</div><div class="pc-card"><div class="pc-card-head"><div><div class="pc-card-title">项目质量排名</div><div class="pc-card-sub">综合完整性、及时性、准确性</div></div></div>${rankList()}</div></div>${table(['问题编号','项目','循环编号','问题类型','问题描述','状态'],[['DQ-20260806-001','科什特伯项目','KSTB-JK-20260805-001','标识矛盾','是否中断为否，但存在中断原因','待修正'],['DQ-20260806-002','科什特伯项目','KSTB-JK-20260701-002','重复编号','同一日期存在两条相同循环编号','处理中'],['DQ-20260806-003','合武铁路项目','HW-03-20260803-001','时长异常','中断时长大于工序自然时长','已关闭']])}`;
  }

  function groupTemplateLib() {
    const infoRow=(l,v,ro=false)=>`<div class="info-row ${ro?'readonly':''}"><label>${l}</label><div class="info-value">${v||'—'}</div></div>`;
    const isAdmin = state.gtRole==='admin';
    const list = groupTemplates.filter(t=>(!state.groupTemplateSearch || t.name.indexOf(state.groupTemplateSearch)>=0) && (state.groupTemplateStatus==='全部' || t.status===state.groupTemplateStatus));
    const cur = groupTemplates.find(t=>t.id===state.groupTemplateId) || groupTemplates[0];
    if(!cur) return `<div class="page-toolbar"><div class="page-toolbar-left"><h2>集团工序模板库</h2><p>统一维护集团标准工序模板，供各项目引用使用。模板仅定义主工序及子工序结构，不配置标准用时。</p></div>${isAdmin?'<button class="primary-btn" data-action="gt-add-template">＋ 新增模板</button>':''}</div><div class="tw-empty"><div class="tw-empty-ic">${icons.list}</div><p>暂无集团模板，点击“新增模板”创建</p></div>`;
    return `<div class="page-toolbar"><div class="page-toolbar-left"><h2>集团工序模板库</h2><p>统一维护集团标准工序模板，供各项目引用使用。模板仅定义主工序及子工序结构，不配置标准用时。</p></div><div class="page-actions"><div class="gt-role-switch"><button class="${state.gtRole==='admin'?'active':''}" data-action="gt-role" data-role="admin">集团管理员</button><button class="${state.gtRole==='user'?'active':''}" data-action="gt-role" data-role="user">项目用户</button></div>${isAdmin?'<button class="primary-btn" data-action="gt-add-template">＋ 新增模板</button>':''}</div></div>
      <div class="template-layout">
        <div class="template-list">
          <div class="tunnel-search"><input class="form-control" id="gt-search" placeholder="搜索模板名称"></div>
          <div class="table-filters" style="margin:8px 2px 6px"><select class="small-control" id="gt-status"><option ${state.groupTemplateStatus==='全部'?'selected':''}>全部</option><option ${state.groupTemplateStatus==='启用'?'selected':''}>启用</option><option ${state.groupTemplateStatus==='停用'?'selected':''}>停用</option></select></div>
          ${list.map(t=>`<div class="tw-item ${t.id===cur.id?'active':''}" data-gt-template="${t.id}">
              <div class="tw-item-top"><span class="tw-item-name">${t.name}</span><span class="tpl-status ${t.status==='启用'?'on':'off'}">${t.status}</span></div>
              <div class="tw-item-sub">编码：${t.code} · ${t.mains.length}个主工序</div>
              <div class="tw-item-sub" style="margin-top:2px">更新于 ${t.updatedAt}</div>
            </div>`).join('')}
        </div>
        <div class="tw-detail-panel">
          <div class="tw-detail-head">
            <div class="tw-detail-titlewrap"><div class="tw-detail-title">${cur.name}</div><div class="tw-detail-sub">编码 ${cur.code} · ${isAdmin?'集团管理员维护':'项目用户只读'}</div></div>
            <div class="tw-detail-actions">
              ${isAdmin?`<button class="secondary-btn" data-action="gt-add-main">＋ 新增主工序</button><button class="ghost-btn" data-action="gt-edit-template">编辑</button><button class="ghost-btn" data-action="gt-toggle-status">${cur.status==='启用'?'停用':'启用'}</button><button class="ghost-btn danger" data-action="gt-delete-template" data-gt-id="${cur.id}">删除</button>`:`<button class="primary-btn" data-action="gt-refer">引用模板</button>`}
            </div>
          </div>
          <div class="tw-info-grid">
            ${infoRow('模板名称',cur.name)}
            ${infoRow('模板编码',cur.code)}
            ${infoRow('适用说明',cur.applicable)}
            ${infoRow('模板状态',cur.status)}
            ${infoRow('创建人',cur.creator)}
            ${infoRow('创建时间',cur.createdAt)}
            ${infoRow('更新时间',cur.updatedAt)}
            ${infoRow('备注',cur.remark,true)}
          </div>
          <div class="tw-face-section">
            <div class="tw-face-head"><h3>工序结构（${cur.mains.length}个主工序）</h3></div>
            ${cur.mains.length?cur.mains.map((m,i)=>groupMainCard(m,i,cur.mains.length)).join(''):'<div class="tw-empty"><div class="tw-empty-ic">'+icons.list+'</div><p>暂无主工序，点击“＋ 新增主工序”开始配置</p></div>'}
          </div>
          ${groupUsage(cur)}
          <div class="tpl-note">集团工序模板用于统一沉淀集团标准工序结构，各项目可引用集团模板生成本项目独立模板。引用后项目可根据现场实际调整工序，调整不会影响集团原模板。围岩等级、标准进尺及标准时长统一在项目“标准用时”模块中配置。</div>
        </div>
      </div>`;
  }

  function groupMainCard(m,i,total) {
    const isAdmin = state.gtRole==='admin';
    return `<div class="mp-card">
      <div class="mp-head"><span class="mp-index">${String(i+1).padStart(2,'0')}</span><span class="mp-name">${m.name}</span>
        <div class="mp-tools">${isAdmin?`<button class="table-link" data-action="gt-edit-main" data-gt-mp="${m.id}">编辑</button><button class="table-link" data-action="gt-move-main" data-dir="up" data-gt-mp="${m.id}" ${i===0?'disabled':''}>上移</button><button class="table-link" data-action="gt-move-main" data-dir="down" data-gt-mp="${m.id}" ${i===total-1?'disabled':''}>下移</button><button class="table-link danger-link" data-action="gt-delete-main" data-gt-mp="${m.id}">删除</button>`:''}</div>
      </div>
      <div class="mp-subs">
        ${m.subs.map((s,j)=>`<div class="sub-line"><span class="sub-index">${String(j+1).padStart(2,'0')}</span><span class="sub-tag">${s.name}</span>${s.custom?'<span class="sub-custom">自定义</span>':''}${isAdmin?`<span class="sub-move"><button class="icon-btn sm" data-action="gt-move-sub" data-dir="up" data-gt-mp="${m.id}" data-gt-sub="${s.name}" ${j===0?'disabled':''}>↑</button><button class="icon-btn sm" data-action="gt-move-sub" data-dir="down" data-gt-mp="${m.id}" data-gt-sub="${s.name}" ${j===m.subs.length-1?'disabled':''}>↓</button></span>`:''}</div>`).join('')}
      </div>
    </div>`;
  }

  function groupUsage(t) {
    if(!t.refProjects || !t.refProjects.length) return `<div class="tpl-usage"><div class="tpl-usage-title">模板使用情况</div><div class="tpl-usage-empty">暂无项目引用此模板</div></div>`;
    return `<div class="tpl-usage"><div class="tpl-usage-title">模板使用情况 · 被引用项目 ${t.refProjects.length} 个</div><div class="tpl-usage-list">${t.refProjects.map(r=>`<span class="usage-chip">${r.name} <i style="font-style:normal;color:#9aa3ad">${r.time}</i></span>`).join('')}</div></div>`;
  }

  function groupTemplateModal() {
    if(!state.groupTemplateModalOpen) return '';
    const f=state.groupTemplateForm; const isEdit=state.groupTemplateModalMode==='edit';
    const opts=['启用','停用'].map(s=>`<option value="${s}" ${f.status===s?'selected':''}>${s}</option>`).join('');
    return `<section class="modal ${state.groupTemplateModalOpen?'open':''}" aria-modal="true">
      <div class="modal-head"><h3>${isEdit?'编辑集团模板':'新增集团模板'}</h3><button class="icon-btn" data-action="gt-close-template">×</button></div>
      <div class="modal-body">
        <div class="form-field"><label>模板名称 <span class="required">*</span></label><input class="form-control" id="gtt-name" value="${f.name||''}" placeholder="如：集团标准钻爆循环模板"></div>
        <div class="two-col">
          <div class="form-field"><label>模板编码</label><input class="form-control" id="gtt-code" value="${f.code||''}" placeholder="留空自动生成 GTMB-XXXX"></div>
          <div class="form-field"><label>模板状态</label><select class="form-control" id="gtt-status">${opts}</select></div>
        </div>
        <div class="form-field"><label>适用说明</label><input class="form-control" id="gtt-applicable" value="${f.applicable||''}"></div>
        <div class="form-field"><label>备注</label><input class="form-control" id="gtt-remark" value="${f.remark||''}"></div>
        <div class="info-strip">模板创建后由集团管理员配置主工序与子工序；项目引用后会生成独立项目模板副本。</div>
      </div>
      <div class="modal-foot"><button class="secondary-btn" data-action="gt-close-template">取消</button><button class="primary-btn" data-action="gt-save-template">${isEdit?'保存':'确定新增'}</button></div>
    </section>`;
  }

  function groupMainModal() {
    if(!state.groupMainModalOpen) return '';
    const form=state.groupMpForm;
    const cur=groupTemplates.find(t=>t.id===state.groupTemplateId);
    const addedKeys = cur.mains.filter(m=>m.id!==state.groupMpEditId).map(m=>m.name);
    const subs = STD_SUBS[form.mainKey]||[];
    return `<section class="modal ${state.groupMainModalOpen?'open':''}" aria-modal="true">
      <div class="modal-head"><h3>${state.groupMpEditId?'编辑主工序':'新增主工序'}</h3><button class="icon-btn" data-action="gt-close-main">×</button></div>
      <div class="modal-body">
        <div class="form-section-title">选择主工序</div>
        <div class="choice-row">${STD_MAIN.map(k=>`<button type="button" class="choice-chip ${form.mainKey===k?'active':''}" ${addedKeys.indexOf(k)>=0&&form.mainKey!==k?'disabled':''} data-action="gt-set-mp-key" data-key="${k}">${k}${addedKeys.indexOf(k)>=0&&form.mainKey!==k?'（已添加）':''}</button>`).join('')}</div>
        ${form.mainKey?`
        <div class="form-section-title">${form.mainKey==='其他'?'选择 / 新增辅助工序':'选择子工序'}</div>
        <div class="check-grid">${subs.map(s=>`<button type="button" class="check-chip ${form.subs.indexOf(s)>=0?'active':''}" data-action="gt-toggle-sub" data-sub="${s}">${s}</button>`).join('')}</div>
        <div class="form-section-title">自定义子工序</div>
        <div class="custom-sub-add">
          <input class="form-control" id="gt-custom-name" placeholder="子工序名称">
          <input class="form-control" id="gt-custom-remark" placeholder="备注（选填）">
          <button class="secondary-btn" data-action="gt-add-custom-sub">＋ 添加</button>
        </div>
        ${form.customSubs.length?`<div class="check-grid" style="margin-top:8px">${form.customSubs.map((c,ci)=>`<span class="check-chip active">${c.name}<button type="button" class="chip-x" data-action="gt-remove-custom-sub" data-ci="${ci}">×</button></span>`).join('')}</div>`:''}
        <div class="info-strip">同一主工序下标准子工序按实际模板勾选；自定义子工序同样支持排序。</div>
        `:''}
      </div>
      <div class="modal-foot"><button class="secondary-btn" data-action="gt-close-main">取消</button><button class="primary-btn" data-action="gt-save-main">确定</button></div>
    </section>`;
  }

  function groupReferModal() {
    if(!state.groupReferModalOpen) return '';
    const cur=groupTemplates.find(t=>t.id===state.groupTemplateId);
    const proj=projects.find(p=>p.id===state.currentProjectId);
    const defaultName=(proj?proj.name:'当前项目')+'标准钻爆模板';
    return `<section class="modal ${state.groupReferModalOpen?'open':''}" aria-modal="true">
      <div class="modal-head"><h3>引用集团模板</h3><button class="icon-btn" data-action="gt-close-refer">×</button></div>
      <div class="modal-body">
        <div class="form-field"><label>集团模板</label><input class="form-control" value="${cur?cur.name:'—'}" readonly></div>
        <div class="form-field"><label>引用后项目模板名称</label><input class="form-control" id="gt-refer-name" value="${state.groupReferName||defaultName}"></div>
        <div class="info-strip">引用后将在当前项目生成独立模板（复制集团模板基本信息、主工序、子工序及排序），后续项目可自行调整，不影响集团模板。集团模板后续修改不会自动同步到已引用项目。</div>
      </div>
      <div class="modal-foot"><button class="secondary-btn" data-action="gt-close-refer">取消</button><button class="primary-btn" data-action="gt-confirm-refer">确认引用</button></div>
    </section>`;
  }

  function syncGroupTemplateForm() {
    const f=state.groupTemplateForm;
    const n=$('#gtt-name'); if(n)f.name=n.value;
    const c=$('#gtt-code'); if(c)f.code=c.value;
    const a=$('#gtt-applicable'); if(a)f.applicable=a.value;
    const s=$('#gtt-status'); if(s)f.status=s.value;
    const r=$('#gtt-remark'); if(r)f.remark=r.value;
  }
  function openGroupTemplateModal(mode,id) {
    if(mode==='edit'){const o=groupTemplates.find(t=>t.id===id);if(!o)return;state.groupTemplateModalMode='edit';state.groupTemplateEditId=id;state.groupTemplateForm={name:o.name,code:o.code,applicable:o.applicable,status:o.status,remark:o.remark||''};}
    else{state.groupTemplateModalMode='add';state.groupTemplateEditId=null;state.groupTemplateForm={name:'',code:'',applicable:'',status:'启用',remark:''};}
    state.groupTemplateModalOpen=true; render();
  }
  function saveGroupTemplate() {
    syncGroupTemplateForm();
    const f=state.groupTemplateForm;
    if(!f.name||!f.name.trim()){showToast('请输入模板名称');return;}
    if(state.groupTemplateModalMode==='edit'&&state.groupTemplateEditId){
      const o=groupTemplates.find(t=>t.id===state.groupTemplateEditId);
      if(o)Object.assign(o,{name:f.name,code:f.code||o.code,applicable:f.applicable,status:f.status,remark:f.remark||'',updatedAt:new Date().toISOString().slice(0,10)});
      showToast('集团模板已更新');
    } else {
      const id='gt'+Date.now();
      const code=f.code||('GTMB-'+String(1000+groupTemplates.length+1));
      groupTemplates.push({id,name:f.name,code,applicable:f.applicable||'',status:f.status||'启用',remark:f.remark||'',creator:'集团生产管理中心',createdAt:new Date().toISOString().slice(0,10),updatedAt:new Date().toISOString().slice(0,10),refProjects:[],mains:[]});
      state.groupTemplateId=id;
      showToast('集团模板已新增，请在右侧配置主工序与子工序');
    }
    state.groupTemplateModalOpen=false; state.groupTemplateForm={}; render();
  }
  function deleteGroupTemplate(id) {
    const t=groupTemplates.find(x=>x.id===id); if(!t)return;
    if(t.refProjects&&t.refProjects.length){showToast('当前模板已被'+t.refProjects.length+'个项目引用，无法删除，可将模板设置为停用。');return;}
    groupTemplates=groupTemplates.filter(x=>x.id!==id);
    if(state.groupTemplateId===id) state.groupTemplateId = groupTemplates[0]?groupTemplates[0].id:null;
    render(); showToast('集团模板已删除');
  }
  function toggleGroupTemplate(id) {
    const t=groupTemplates.find(x=>x.id===id); if(!t)return;
    t.status = t.status==='启用'?'停用':'启用';
    t.updatedAt=new Date().toISOString().slice(0,10);
    render(); showToast(t.status==='停用'?'已停用，新项目不允许继续引用该模板':'已启用');
  }
  function openGroupMainModal(mode,mpId) {
    if(mode==='edit'){const cur=groupTemplates.find(t=>t.id===state.groupTemplateId);const m=cur.mains.find(x=>x.id===mpId);if(!m)return;state.groupMpEditId=mpId;state.groupMpForm={mainKey:m.name,subs:m.subs.filter(s=>!s.custom).map(s=>s.name),customSubs:m.subs.filter(s=>s.custom).map(s=>({name:s.name,remark:s.remark||''}))};}
    else{state.groupMpEditId=null;state.groupMpForm={mainKey:'',subs:[],customSubs:[]};}
    state.groupMainModalOpen=true; render();
  }
  function saveGroupMain() {
    const form=state.groupMpForm;
    if(!form.mainKey){showToast('请选择主工序');return;}
    if(!form.subs.length && !form.customSubs.length){showToast('请至少选择一个子工序');return;}
    const subs = form.subs.map(n=>({name:n})).concat(form.customSubs.map(c=>({name:c.name,custom:true,remark:c.remark||''})));
    const cur=groupTemplates.find(t=>t.id===state.groupTemplateId);
    if(state.groupMpEditId){
      const m=cur.mains.find(x=>x.id===state.groupMpEditId);
      if(m){m.name=form.mainKey;m.subs=subs;}
      showToast('主工序已更新');
    } else {
      cur.mains.push({id:'m'+Date.now(),name:form.mainKey,subs});
      showToast('主工序已新增');
    }
    cur.updatedAt=new Date().toISOString().slice(0,10);
    state.groupMainModalOpen=false; state.groupMpForm={mainKey:'',subs:[],customSubs:[]}; render();
  }
  function deleteGroupMain(mpId) {
    const cur=groupTemplates.find(t=>t.id===state.groupTemplateId);
    if(!cur)return;
    cur.mains=cur.mains.filter(m=>m.id!==mpId);
    cur.updatedAt=new Date().toISOString().slice(0,10);
    render(); showToast('主工序已删除');
  }
  function moveGroupMain(dir,mpId) {
    const cur=groupTemplates.find(t=>t.id===state.groupTemplateId); if(!cur)return;
    const i=cur.mains.findIndex(m=>m.id===mpId); if(i<0)return;
    const j=dir==='up'?i-1:i+1;
    if(j<0||j>=cur.mains.length)return;
    const arr=cur.mains; const [x]=arr.splice(i,1); arr.splice(j,0,x);
    render();
  }
  function moveGroupSub(dir,mpId,subName) {
    const cur=groupTemplates.find(t=>t.id===state.groupTemplateId); if(!cur)return;
    const m=cur.mains.find(x=>x.id===mpId); if(!m)return;
    const i=m.subs.findIndex(s=>s.name===subName); if(i<0)return;
    const j=dir==='up'?i-1:i+1;
    if(j<0||j>=m.subs.length)return;
    const arr=m.subs; const [x]=arr.splice(i,1); arr.splice(j,0,x);
    render();
  }
  function confirmGroupRefer() {
    const cur=groupTemplates.find(t=>t.id===state.groupTemplateId); if(!cur)return;
    const proj=projects.find(p=>p.id===state.currentProjectId);
    const projName=proj?proj.name:'当前项目';
    const refName=($('#gt-refer-name')&&$('#gt-refer-name').value.trim())||(projName+'标准钻爆模板');
    const copy=JSON.parse(JSON.stringify({name:refName,code:(proj?proj.id.toUpperCase():'PJ')+'-'+cur.code,source:'集团引用',srcTemplateId:cur.id,srcTemplateName:cur.name,refTime:new Date().toISOString().slice(0,10),createdAt:new Date().toISOString().slice(0,10),applicable:cur.applicable,status:'启用',remark:'引用自集团模板「'+cur.name+'」，项目独立副本',usedBy:[],mains:cur.mains}));
    workTemplates.push(Object.assign({id:'tp'+Date.now()},copy));
    state.groupReferModalOpen=false;
    render();
    setTimeout(()=>showToast('已引用并生成项目独立模板「'+refName+'」，可在项目管理端「工序模板」查看调整'),60);
  }

  function detailPanel() {
    const c=state.selectedCycle;
    return `<aside class="detail-panel ${state.detailPanel?'open':''}"><div class="panel-head"><h3>施工循环详情</h3><button class="icon-btn" data-action="close-detail">×</button></div><div class="panel-body"><div class="panel-section"><h4>${c.id}</h4><div class="detail-kv"><div>掌子面<strong>${c.face}</strong></div><div>状态<strong>${statusName(c.status)}</strong></div><div>模板<strong>${c.template}</strong></div><div>围岩等级<strong>${c.rock}</strong></div><div>循环用时<strong>${c.elapsed}</strong></div><div>中断时长<strong>${c.interrupt}</strong></div></div></div><div class="panel-section"><h4>工序明细</h4>${processTemplates[c.template].map((p,i)=>`<div class="process-sort-row" style="grid-template-columns:28px 1fr 80px 80px"><span>${i+1}</span><span style="font-size:10px">${p[0]}</span><span style="font-size:10px">标准${p[1]}m</span><span class="tag ${p[2]&&p[2]>p[1]?'orange':'green'}">${p[2]?fmt.format(p[2])+'m':'未填报'}</span></div>`).join('')}</div><div class="panel-section"><h4>数据来源</h4><p style="font-size:10px;line-height:1.7;color:var(--muted);margin:0">循环公共信息来自施工循环主表；工序起止时间、中断原因及附加工序来自小程序“工序写实填报”页面。</p></div></div></aside>`;
  }

  function showToast(msg) {
    const el=$('#toast'); if(!el) return; el.textContent=msg; el.classList.add('show'); setTimeout(()=>el.classList.remove('show'),2200);
  }

  function render() {
    let content = state.platform==='mobile' ? mobileStage() : desktopLayout(state.platform);
    $('#app').innerHTML = appShell(content);
    bindEvents();
  }

  function bindEvents() {
    $$('[data-platform]').forEach(b=>b.onclick=()=>{state.platform=b.dataset.platform;render();});
    $$('[data-mobile-page]').forEach(b=>b.onclick=()=>{state.mobilePage=b.dataset.mobilePage; if(['home','cycles','analytics','profile'].includes(state.mobilePage)) state.mobileTab=state.mobilePage; render();});
    $$('[data-mobile-tab]').forEach(b=>b.onclick=()=>{state.mobileTab=b.dataset.mobileTab;state.mobilePage=b.dataset.mobileTab;render();});
    $$('[data-admin-page]').forEach(b=>b.onclick=()=>{state.adminPage=b.dataset.adminPage;state.faceDetailId=null;state.faceModalOpen=false;state.tunnelModalOpen=false;state.templateModalOpen=false;state.mainProcessModalOpen=false;state.referGroupModalOpen=false;state.groupPreviewOpen=false;state.referConfirmOpen=false;state.standardModalOpen=false;state.syncStdModalOpen=false;state.stdEditMode=false;state.confirmOpen=false;state.reasonModalOpen=false;state.monthlyModalOpen=false;state.resModalOpen=false;state.resCopyConfirm=false;state.cycleDetailId=null;state.cycleConfirmOpen=false;state.anaDrillOpen=false;state.anaDrill=null;state.cycleModalOpen=false;state.cycleSummaryId=null;state.corrDetailId=null;state.corrConfirmOpen=false;state.corrLogId=null;state.corrForm={};state.corrReason='';state.logDetailId=null;state.logPage=1;render();});
    $$('[data-group-page]').forEach(b=>b.onclick=()=>{state.groupPage=b.dataset.groupPage;state.groupTemplateModalOpen=false;state.groupMainModalOpen=false;state.groupReferModalOpen=false;state.groupReasonModalOpen=false;state.groupReasonStopOpen=false;render();});
    $$('[data-cycle-filter]').forEach(b=>b.onclick=()=>{state.cycleFilter=b.dataset.cycleFilter;render();});
    $$('[data-template]').forEach(b=>b.onclick=()=>{state.selectedTemplateId=b.dataset.template;render();});
    const tps = $('#template-search'); if (tps) { tps.oninput = ()=>{ state.templateSearch = tps.value; state.templateSearchFocus = true; render(); }; if (state.templateSearchFocus) { tps.focus(); const v=tps.value; try{tps.setSelectionRange(v.length,v.length);}catch(_){} } }
    const tfs = $('#template-status'); if (tfs) tfs.onchange = ()=>{ state.templateStatus=tfs.value; render(); };
    const rfs = $('#refer-status'); if (rfs) rfs.onchange = ()=>{ state.referGroupStatus=rfs.value; render(); };
    const refs = $('#refer-search'); if (refs) { refs.oninput = ()=>{ state.referGroupSearch = refs.value; state.referGroupSearchFocus = true; render(); }; if (state.referGroupSearchFocus) { refs.focus(); const v=refs.value; try{refs.setSelectionRange(v.length,v.length);}catch(_){} } }
    $$('[data-gt-template]').forEach(b=>b.onclick=()=>{state.groupTemplateId=b.dataset.gtTemplate;render();});
    const gts = $('#gt-search'); if (gts) { gts.oninput = ()=>{ state.groupTemplateSearch = gts.value; state.groupTemplateSearchFocus = true; render(); }; if (state.groupTemplateSearchFocus) { gts.focus(); const v=gts.value; try{gts.setSelectionRange(v.length,v.length);}catch(_){} } }
    const gtf = $('#gt-status'); if (gtf) gtf.onchange = ()=>{ state.groupTemplateStatus=gtf.value; render(); };
    $$('[data-std-plan]').forEach(b=>b.onclick=()=>{state.selectedPlanId=b.dataset.stdPlan;state.stdEditMode=false;state.stdEditDurations={};render();});
    const sds = $('#std-search'); if (sds) { sds.oninput = ()=>{ state.stdSearch = sds.value; state.stdSearchFocus = true; render(); }; if (state.stdSearchFocus) { sds.focus(); const v=sds.value; try{sds.setSelectionRange(v.length,v.length);}catch(_){} } }
    const sdt = $('#std-tpl'); if (sdt) sdt.onchange = ()=>{ state.stdTplFilter=sdt.value; render(); };
    const sdr = $('#std-rock'); if (sdr) sdr.onchange = ()=>{ state.stdRockFilter=sdr.value; render(); };
    const sds2 = $('#std-status'); if (sds2) sds2.onchange = ()=>{ state.stdStatusFilter=sds2.value; render(); };
    const stsel = $('#std-template'); if (stsel) stsel.onchange = ()=>{ state.standardForm.templateId=stsel.value; const tpl=workTemplates.find(t=>t.id===state.standardForm.templateId); state.standardForm.durations=tpl?buildDurations(tpl,{}):{}; render(); };
    $$('.std-sub-input').forEach(inp=>inp.oninput=recalcStd);
    if($$('.std-sub-input').length) recalcStd();
    $$('[data-reason-cat]').forEach(b=>b.onclick=()=>{state.selectedReasonCat=b.dataset.reasonCat;render();});
    const rsn = $('#reason-search'); if (rsn) { rsn.oninput = ()=>{ state.reasonSearch = rsn.value; state.reasonSearchFocus = true; render(); }; if (state.reasonSearchFocus) { rsn.focus(); const v=rsn.value; try{rsn.setSelectionRange(v.length,v.length);}catch(_){} } }
    const rsrc = $('#reason-source'); if (rsrc) rsrc.onchange = ()=>{ state.reasonSourceFilter=rsrc.value; render(); };
    const rsta = $('#reason-status'); if (rsta) rsta.onchange = ()=>{ state.reasonStatusFilter=rsta.value; render(); };
    $$('[data-group-reason-cat]').forEach(b=>b.onclick=()=>{state.groupReasonCat=b.dataset.groupReasonCat;render();});
    const grs = $('#gr-reason-search'); if (grs) { grs.oninput = ()=>{ state.groupReasonSearch = grs.value; state.groupReasonSearchFocus = true; render(); }; if (state.groupReasonSearchFocus) { grs.focus(); const v=grs.value; try{grs.setSelectionRange(v.length,v.length);}catch(_){} } }
    const grf = $('#gr-reason-status'); if (grf) grf.onchange = ()=>{ state.groupReasonStatusFilter=grf.value; render(); };
    const mm = $('#monthly-month'); if (mm) mm.onchange = ()=>{ state.monthlyMonth=mm.value; render(); };
    const mt = $('#monthly-tunnel'); if (mt) mt.onchange = ()=>{ state.monthlyTunnel=mt.value; state.monthlyFace='全部'; render(); };
    const mf = $('#monthly-face'); if (mf) mf.onchange = ()=>{ state.monthlyFace=mf.value; render(); };
    const mpt = $('#mp-tunnel'); if (mpt) mpt.onchange = ()=>{ const f=state.monthlyForm; const p=$('#mp-plan'); if(p)f.plan=p.value; const r=$('#mp-remark'); if(r)f.remark=r.value; f.tunnelId=mpt.value; const first=faces.find(x=>x.tunnelId===f.tunnelId); f.faceId=first?first.id:''; render(); };
    const mpf = $('#mp-face'); if (mpf) mpf.onchange = ()=>{ const f=state.monthlyForm; const p=$('#mp-plan'); if(p)f.plan=p.value; const r=$('#mp-remark'); if(r)f.remark=r.value; f.faceId=mpf.value; render(); };
    $$('[data-res-tab]').forEach(b=>b.onclick=()=>{state.resTab=b.dataset.resTab;render();});
    const pkw = $('#pf-keyword'); if (pkw) { pkw.oninput = ()=>{ state.personnelFilter.keyword=pkw.value; state.personnelPage=1; state.personnelSearchFocus=true; render(); }; if (state.personnelSearchFocus) { pkw.focus(); const v=pkw.value; try{pkw.setSelectionRange(v.length,v.length);}catch(_){} } }
    const pidc = $('#pf-idcard'); if (pidc) pidc.oninput = ()=>{ state.personnelFilter.idcard=pidc.value; state.personnelPage=1; render(); };
    const psub = $('#pf-subcontractor'); if (psub) psub.onchange = ()=>{ state.personnelFilter.subcontractor=psub.value; state.personnelPage=1; render(); };
    const pteam = $('#pf-team'); if (pteam) pteam.onchange = ()=>{ state.personnelFilter.team=pteam.value; state.personnelPage=1; render(); };
    const psta = $('#pf-status'); if (psta) psta.onchange = ()=>{ state.personnelFilter.status=psta.value; state.personnelPage=1; render(); };
    const ekw = $('#ef-keyword'); if (ekw) { ekw.oninput = ()=>{ state.equipmentFilter.keyword=ekw.value; state.equipmentPage=1; render(); }; }
    const etype = $('#ef-type'); if (etype) etype.onchange = ()=>{ state.equipmentFilter.type=etype.value; state.equipmentPage=1; render(); };
    const esta = $('#ef-status'); if (esta) esta.onchange = ()=>{ state.equipmentFilter.status=esta.value; state.equipmentPage=1; render(); };
    const cyft = $('#cyf-tunnel'); if (cyft) cyft.onchange = ()=>{ state.cycleFilters.tunnel=cyft.value; const first=faces.find(f=>f.tunnelId===cyft.value); state.cycleFilters.face=first?first.id:'全部'; state.cyclePage=1; render(); };
    const cyff = $('#cyf-face'); if (cyff) cyff.onchange = ()=>{ state.cycleFilters.face=cyff.value; state.cyclePage=1; render(); };
    const cyfr = $('#cyf-rock'); if (cyfr) cyfr.onchange = ()=>{ state.cycleFilters.rock=cyfr.value; state.cyclePage=1; render(); };
    const cyfs = $('#cyf-status'); if (cyfs) cyfs.onchange = ()=>{ state.cycleFilters.status=cyfs.value; state.cyclePage=1; render(); };
    const cyfsd = $('#cyf-start'); if (cyfsd) cyfsd.onchange = ()=>{ state.cycleFilters.startDate=cyfsd.value; state.cyclePage=1; render(); };
    const cyfed = $('#cyf-end'); if (cyfed) cyfed.onchange = ()=>{ state.cycleFilters.endDate=cyfed.value; state.cyclePage=1; render(); };
    const cyfk = $('#cyf-keyword'); if (cyfk) cyfk.oninput = ()=>{ state.cycleFilters.keyword=cyfk.value; state.cyclePage=1; render(); };
    const cyt = $('#cy-tunnel'); if (cyt) cyt.onchange = ()=>{ state.cycleForm.tunnelId=cyt.value; const first=faces.find(f=>f.tunnelId===cyt.value); state.cycleForm.faceId=first?first.id:''; state.cycleForm.advance=''; render(); };
    const cyx = $('#cy-face'); if (cyx) cyx.onchange = ()=>{ state.cycleForm.faceId=cyx.value; render(); };
    const cyr = $('#cy-rock'); if (cyr) cyr.onchange = ()=>{ state.cycleForm.rock=cyr.value; state.cycleForm.advance=''; render(); };
    const cya = $('#cy-advance'); if (cya) cya.onchange = ()=>{ state.cycleForm.advance=cya.value; render(); };
    const cytp = $('#cy-template'); if (cytp) cytp.onchange = ()=>{ state.cycleForm.templateId=cytp.value; state.cycleForm.advance=''; render(); };
    const cda = $('#cd-advance'); if (cda) cda.oninput = ()=>{ state.cycleConfirmInput=cda.value; };
    const cca = $('#cc-advance'); if (cca) cca.oninput = ()=>{ state.cycleConfirmInput=cca.value; };
    const ans=$('#ana-start'); if(ans) ans.onchange=()=>{state.anaFilters.startDate=ans.value;render();};
    const ane=$('#ana-end'); if(ane) ane.onchange=()=>{state.anaFilters.endDate=ane.value;render();};
    const ant=$('#ana-tunnel'); if(ant) ant.onchange=()=>{state.anaFilters.tunnel=ant.value;const first=faces.find(f=>f.tunnelId===ant.value);state.anaFilters.face=first?first.id:'全部';render();};
    const anf=$('#ana-face'); if(anf) anf.onchange=()=>{state.anaFilters.face=anf.value;render();};
    const anr=$('#ana-rock'); if(anr) anr.onchange=()=>{state.anaFilters.rock=anr.value;render();};
    const anm=$('#ana-main'); if(anm) anm.onchange=()=>{state.anaFilters.main=anm.value;state.anaFilters.sub='全部';render();};
    const ansb=$('#ana-sub'); if(ansb) ansb.onchange=()=>{state.anaFilters.sub=ansb.value;render();};
    const cokw=$('#cof-keyword'); if(cokw) cokw.oninput=()=>{state.corrFilters.keyword=cokw.value;state.corrPage=1;render();};
    const cot=$('#cof-tunnel'); if(cot) cot.onchange=()=>{state.corrFilters.tunnel=cot.value;const first=faces.find(f=>f.tunnelId===cot.value);state.corrFilters.face=first?first.id:'全部';state.corrPage=1;render();};
    const cof=$('#cof-face'); if(cof) cof.onchange=()=>{state.corrFilters.face=cof.value;state.corrPage=1;render();};
    const cor=$('#cof-rock'); if(cor) cor.onchange=()=>{state.corrFilters.rock=cor.value;state.corrPage=1;render();};
    const cos=$('#cof-start'); if(cos) cos.onchange=()=>{state.corrFilters.startDate=cos.value;state.corrPage=1;render();};
    const coe=$('#cof-end'); if(coe) coe.onchange=()=>{state.corrFilters.endDate=coe.value;state.corrPage=1;render();};
    const cfr=$('#cf-rock'); if(cfr) cfr.onchange=()=>{state.corrForm.rock=cfr.value;render();};
    const cfa=$('#cf-advance'); if(cfa) cfa.oninput=()=>{state.corrForm.advance=cfa.value;};
    const crsn=$('#cf-reason'); if(crsn) crsn.oninput=()=>{state.corrReason=crsn.value;};
    const cts=$('#ct-start'); if(cts) cts.onchange=()=>{state.corrForm.start=cts.value;render();};
    const cte=$('#ct-end'); if(cte) cte.onchange=()=>{state.corrForm.end=cte.value;render();};
    const cic=$('#ci-cat'); if(cic) cic.onchange=()=>{state.corrForm.cat=cic.value;const opts=corrReasonOptions(cic.value,'');state.corrForm.reason=opts.length?opts[0]:'';render();};
    const cir=$('#ci-reason'); if(cir) cir.onchange=()=>{state.corrForm.reason=cir.value;render();};
    const cis=$('#ci-start'); if(cis) cis.onchange=()=>{state.corrForm.start=cis.value;render();};
    const cie=$('#ci-end'); if(cie) cie.onchange=()=>{state.corrForm.end=cie.value;render();};
    const cid=$('#ci-detail'); if(cid) cid.oninput=()=>{state.corrForm.detail=cid.value;};
    const cre=$('#cr-end'); if(cre) cre.onchange=()=>{state.corrForm.endTime=cre.value;render();};
    const lkw=$('#clf-keyword'); if(lkw) lkw.oninput=()=>{state.corrLogFilters.keyword=lkw.value;render();};
    const lty=$('#clf-type'); if(lty) lty.onchange=()=>{state.corrLogFilters.type=lty.value;render();};
    const lop=$('#clf-operator'); if(lop) lop.onchange=()=>{state.corrLogFilters.operator=lop.value;render();};
    const lsd=$('#clf-start'); if(lsd) lsd.onchange=()=>{state.corrLogFilters.startDate=lsd.value;render();};
    const led=$('#clf-end'); if(led) led.onchange=()=>{state.corrLogFilters.endDate=led.value;render();};
    const ote=$('#ov-trend-face'); if(ote) ote.onchange=()=>{state.ovTrendFace=ote.value;render();};
    const lgm=$('#lgf-module'); if(lgm) lgm.onchange=()=>{state.logFilters.module=lgm.value;state.logPage=1;render();};
    const lgt=$('#lgf-type'); if(lgt) lgt.onchange=()=>{state.logFilters.type=lgt.value;state.logPage=1;render();};
    const lgo=$('#lgf-operator'); if(lgo) lgo.onchange=()=>{state.logFilters.operator=lgo.value;state.logPage=1;render();};
    const lgs=$('#lgf-start'); if(lgs) lgs.onchange=()=>{state.logFilters.startDate=lgs.value;state.logPage=1;render();};
    const lge=$('#lgf-end'); if(lge) lge.onchange=()=>{state.logFilters.endDate=lge.value;state.logPage=1;render();};
    const lgk=$('#lgf-keyword'); if(lgk) { lgk.oninput=()=>{ state.logFilters.keyword=lgk.value; state.logPage=1; render(); }; }
    const rm = $('#res-month'); if (rm) rm.onchange = ()=>{ state.resMonth=rm.value; render(); };
    const rt = $('#res-tunnel'); if (rt) rt.onchange = ()=>{ state.resTunnel=rt.value; const first=faces.find(f=>f.tunnelId===state.resTunnel); state.resFace=first?first.id:(faces[0]?faces[0].id:''); render(); };
    const rf = $('#res-face'); if (rf) rf.onchange = ()=>{ state.resFace=rf.value; render(); };
    $$('[data-process-index]').forEach(b=>b.onclick=()=>{state.selectedProcess=+b.dataset.processIndex;state.mobilePage='process-form';render();});
    $$('[data-toggle-interruption]').forEach(b=>b.onclick=()=>{state.interruptionEnabled=b.dataset.toggleInterruption==='true';render();});
    $$('[data-toggle-cross]').forEach(b=>b.onclick=()=>{state.crossEnabled=b.dataset.toggleCross==='true';render();});
    $$('[data-remove-interruption]').forEach(b=>b.onclick=()=>{state.interruptions.splice(+b.dataset.removeInterruption,1);render();});
    $$('[data-remove-cross]').forEach(b=>b.onclick=()=>{state.crosses.splice(+b.dataset.removeCross,1);render();});
    $$('[data-org]').forEach(b=>b.onclick=()=>{state.selectedOrgId=b.dataset.org;render();});
    $$('[data-org-toggle]').forEach(b=>b.onclick=(e)=>{e.stopPropagation();state.orgCollapsed[b.dataset.orgToggle]=!state.orgCollapsed[b.dataset.orgToggle];render();});
    $$('[data-admin-group]').forEach(b=>b.onclick=()=>{state.openGroups[b.dataset.adminGroup]=!state.openGroups[b.dataset.adminGroup];render();});
    $$('[data-org-project-flag]').forEach(b=>b.onclick=()=>{syncOrgForm();state.orgForm.isProjectDept=(b.dataset.orgProjectFlag==='true');render();});
    $$('[data-link-org]').forEach(b=>b.onclick=()=>selectLinkOrg(b.dataset.linkOrg));
    const orgTypeSel = $('#org-type'); if (orgTypeSel) orgTypeSel.onchange = ()=>{syncOrgForm();state.orgForm.type=orgTypeSel.value;render();};
    $$('[data-tunnel]').forEach(b=>b.onclick=()=>{state.selectedTunnelId=b.dataset.tunnel;render();});
    const ts = $('#tunnel-search'); if (ts) { ts.oninput = ()=>{ state.tunnelSearch = ts.value; state.searchFocus = true; render(); }; if (state.searchFocus) { ts.focus(); const v=ts.value; try{ts.setSelectionRange(v.length,v.length);}catch(_){} } }
    $$('[data-action]').forEach(b=>b.onclick=(e)=>{e.stopPropagation();handleAction(b.dataset.action,b,e);});
    $$('[data-mp-action]').forEach(b=>b.onclick=(e)=>{e.stopPropagation();handleMpAction(b.dataset.mpAction,b,e);});
    stopLiveClock();
    state.searchFocus = false;
    state.templateSearchFocus = false;
    state.referGroupSearchFocus = false;
    state.reasonSearchFocus = false;
    state.groupReasonSearchFocus = false;
    state.personnelSearchFocus = false;
  }

  /* 小程序端 · 循环详情动作处理 */
  function mpResetRuntime(){
    state.mpSheet=null; state.mpConfirmOpen=false; state.mpInterrupts=[]; state.mpTemps=[];
    state.mpSkipped={}; state.mpRunningTask=null; state.mpProgress=null; state.mpActs={};
    state.mpBaseKey=null; state.mpBaseTs=null; state.mpIntStart=null; state.mpIntEnd=null; state.mpIntReason=''; state.mpTempName='';
  }
  function handleMpAction(action,el,e) {
    if(action==='cycle-pick'){
      const nc=cycles.find(x=>x.id===el.dataset.cycle);
      if(nc){ state.selectedCycle=nc; mpResetRuntime(); state.mobilePage='cycle-detail'; render(); }
    }
    if(action==='open-int'){ state.mpSheet='interrupt'; state.mpIntStart=null; state.mpIntEnd=null; state.mpIntReason=''; render(); }
    if(action==='open-temp'){ state.mpSheet='temp'; state.mpTempName=''; render(); }
    if(action==='close-sheet'){ state.mpSheet=null; render(); }
    if(action==='close-confirm'){ state.mpConfirmOpen=false; render(); }
    if(action==='int-cat'){ state.mpIntCat=el.dataset.cat; state.mpIntReason=''; render(); }
    if(action==='int-reason'){ state.mpIntReason=el.dataset.r; render(); }
    if(action==='int-start'){ state.mpIntStart=Date.now(); state.mpIntEnd=null; render(); }
    if(action==='int-end'){ if(state.mpIntStart) state.mpIntEnd=Date.now(); render(); }
    if(action==='int-add'){
      if(!state.mpIntStart||!state.mpIntEnd||!state.mpIntReason){ showToast('请先选择原因并记录起止时间'); return; }
      state.mpInterrupts.push({cat:state.mpIntCat, reason:state.mpIntReason, startText:mpClock(state.mpIntStart), endText:mpClock(state.mpIntEnd), min:Math.max(1,Math.round((state.mpIntEnd-state.mpIntStart)/60000))});
      state.mpSheet=null; render(); setTimeout(()=>showToast('已添加中断记录'),50);
    }
    if(action==='temp-name'){ state.mpTempName=el.dataset.name; render(); }
    if(action==='temp-add'){
      if(!state.mpTempName){ showToast('请选择临时工序'); return; }
      const inp=$('#mp-temp-std'); const std=inp?Math.max(5,Math.round(+inp.value||30)):30;
      state.mpTemps.push({name:state.mpTempName, std, act:null, status:'running'});
      state.mpSheet=null; render(); setTimeout(()=>showToast('已添加临时工序「'+state.mpTempName+'」'),50);
    }
    if(action==='task-start'){
      const i=+el.dataset.index;
      state.mpRunningTask={index:i, startTs:Date.now()}; state.mpProgress=i; render();
      setTimeout(()=>showToast('工序已开始计时'),50);
    }
    if(action==='task-end'){
      const i=+el.dataset.index; const data=mpExec(state.selectedCycle);
      if(data.current && data.current.index===i && data.current.elapsed>0){
        state.mpActs[i]=Math.round(data.current.elapsed); state.mpRunningTask=null;
        state.mpProgress=(state.mpProgress!=null?state.mpProgress:state.selectedCycle.progress)+1;
        render(); setTimeout(()=>showToast('工序已结束，实际用时 '+mpFmtMin(state.mpActs[i])),50);
      }
    }
    if(action==='task-skip'){
      const i=+el.dataset.index;
      state.mpSkipped[i]=true;
      if(state.mpRunningTask && state.mpRunningTask.index===i) state.mpRunningTask=null;
      state.mpProgress=(state.mpProgress!=null?state.mpProgress:state.selectedCycle.progress)+1;
      render(); setTimeout(()=>showToast('工序已跳过'),50);
    }
    if(action==='confirm-finish'){ state.mpConfirmOpen=true; render(); }
  }

  function handleAction(action,el,e) {
    if(action==='close-overlays'){state.detailPanel=false;state.orgModalOpen=false;state.linkModalOpen=false;state.tunnelModalOpen=false;state.faceModalOpen=false;state.faceDetailId=null;state.projectPickerOpen=false;state.templateModalOpen=false;state.mainProcessModalOpen=false;state.referGroupModalOpen=false;state.groupPreviewOpen=false;state.referConfirmOpen=false;state.standardModalOpen=false;state.syncStdModalOpen=false;state.confirmOpen=false;state.cycleBlockModalOpen=false;state.reasonModalOpen=false;state.monthlyModalOpen=false;state.resModalOpen=false;state.resCopyConfirm=false;state.personnelModalOpen=false;state.personnelImportOpen=false;state.equipmentModalOpen=false;state.equipmentImportOpen=false;state.cycleModalOpen=false;state.cycleSummaryId=null;state.cycleConfirmOpen=false;state.anaDrillOpen=false;state.anaDrill=null;state.corrConfirmOpen=false;state.corrLogId=null;state.groupReasonModalOpen=false;state.groupReasonStopOpen=false;state.groupTemplateModalOpen=false;state.groupMainModalOpen=false;state.groupReferModalOpen=false;state.logDetailId=null;render();}
    if(action==='reset'){Object.assign(state,{platform:'mobile',mobilePage:'home',mobileTab:'home',adminPage:'overview',groupPage:'overview',interruptionEnabled:true,crossEnabled:true,interruptions:[{cause:'03.其他工序交叉',minutes:35,detail:'二衬钢筋转运占用运输通道'}],crosses:[{process:'仰拱施工',start:'2026-08-06T09:10',end:'2026-08-06T10:30',impact:45}]});state.selectedTemplateId='tp-iv-std';state.groupTemplateId='gt-0001';state.gtRole='admin';state.selectedPlanId='sp-1';state.selectedReasonCat='GZ';state.groupReasonCat='GZ';state.monthlyMonth='2026-08';state.monthlyTunnel='全部';state.monthlyFace='全部';state.resMonth='2026-08';state.resTunnel='t-hongzhai';state.resFace='f-hz-in';state.resTab='personnel';state.personnelFilter={subcontractor:'',keyword:'',idcard:'',team:'',status:''};state.personnelPage=1;state.equipmentFilter={keyword:'',type:'',status:''};state.equipmentPage=1;state.templateModalOpen=false;state.mainProcessModalOpen=false;state.referGroupModalOpen=false;state.groupPreviewOpen=false;state.referConfirmOpen=false;state.standardModalOpen=false;state.syncStdModalOpen=false;state.stdEditMode=false;state.confirmOpen=false;state.cycleBlockModalOpen=false;state.reasonModalOpen=false;state.monthlyModalOpen=false;state.resModalOpen=false;state.resCopyConfirm=false;state.personnelModalOpen=false;state.groupReasonModalOpen=false;state.groupReasonStopOpen=false;state.groupTemplateModalOpen=false;state.groupMainModalOpen=false;state.groupReferModalOpen=false;state.personnelImportOpen=false;state.equipmentModalOpen=false;state.equipmentImportOpen=false;state.cycleFilters={tunnel:'全部',face:'全部',rock:'全部',status:'全部',startDate:'2026-08-01',endDate:'2026-08-31',keyword:''};state.cyclePage=1;state.cycleModalOpen=false;state.cycleModalMode='add';state.cycleEditId=null;state.cycleForm={};state.cycleSummaryId=null;state.cycleDetailId=null;state.cycleConfirmOpen=false;state.cycleConfirmId=null;state.cycleConfirmInput='';state.anaTab='interrupt';state.anaRankMode='duration';state.anaFilters={startDate:'2026-08-01',endDate:'2026-08-31',tunnel:'全部',face:'全部',rock:'全部',main:'全部',sub:'全部'};state.anaDrillOpen=false;state.anaDrill=null;state.corrTab='list';state.corrFilters={keyword:'',tunnel:'全部',face:'全部',rock:'全部',startDate:'2026-08-01',endDate:'2026-08-31'};state.corrPage=1;state.corrDetailId=null;state.corrType='info';state.corrSubKey=null;state.corrIntKey=null;state.corrForm={};state.corrReason='';state.corrConfirmOpen=false;state.corrLogFilters={keyword:'',type:'全部',operator:'全部',startDate:'',endDate:''};state.corrLogId=null;pendingConfirm=null;render();}
    if(action==='add-template'){openTemplateModal('add');}
    if(action==='edit-template'){openTemplateModal('edit',state.selectedTemplateId);}
    if(action==='delete-template'){deleteTemplate(el.dataset.templateId);}
    if(action==='save-template'){saveTemplate();}
    if(action==='close-template-modal'){state.templateModalOpen=false;state.templateForm={};render();}
    if(action==='add-main'){if(!state.selectedTemplateId){showToast('请先选择左侧模板');return;}openMainProcessModal('add');}
    if(action==='edit-main'){openMainProcessModal('edit',el.dataset.mp);}
    if(action==='delete-main'){deleteMainProcess(el.dataset.mp);}
    if(action==='save-main'){saveMainProcess();}
    if(action==='close-main-modal'){state.mainProcessModalOpen=false;state.mpForm={mainKey:'',subs:[],customSubs:[]};render();}
    if(action==='set-mp-key'){state.mpForm.mainKey=el.dataset.key;state.mpForm.subs=[];state.mpForm.customSubs=[];render();}
    if(action==='toggle-sub'){const o=el.dataset.sub;const arr=state.mpForm.subs;const i=arr.indexOf(o);if(i>=0)arr.splice(i,1);else arr.push(o);render();}
    if(action==='add-custom-sub'){const n=$('#custom-sub-name');const r=$('#custom-sub-remark');if(!n){return;}const name=n.value.trim();const remark=(r?r.value:'').trim();if(!name){showToast('请输入子工序名称');return;}const allStd=Object.values(STD_SUBS).reduce((a,b)=>a.concat(b),[]);if(allStd.some(s=>s===name||s.indexOf(name)>=0||name.indexOf(s)>=0)){showToast('系统已有相似工序，建议优先选择标准工序');}state.mpForm.customSubs.push({name,remark});render();}
    if(action==='remove-custom-sub'){state.mpForm.customSubs.splice(+el.dataset.ci,1);render();}
    if(action==='move-main'){moveMain(el.dataset.dir,el.dataset.mp);}
    if(action==='move-sub'){moveSub(el.dataset.dir,el.dataset.mp,el.dataset.sub);}
    if(action==='toggle-template-status'){toggleTemplateStatus();}
    if(action==='open-refer'){state.referSelectedId=null;state.referGroupModalOpen=true;render();}
    if(action==='close-refer'){state.referGroupModalOpen=false;state.referGroupSearch='';render();}
    if(action==='select-refer-group'){state.referSelectedId=el.dataset.referId;render();}
    if(action==='preview-group'){state.referSelectedId=el.dataset.referId;state.groupPreviewOpen=true;render();}
    if(action==='close-group-preview'){state.groupPreviewOpen=false;render();}
    if(action==='preview-refer-this'){state.groupPreviewOpen=false;state.referConfirmOpen=true;state.referProjectName='';render();}
    if(action==='open-refer-confirm'){if(!state.referSelectedId){showToast('请先选择一个集团模板');return;}state.referConfirmOpen=true;state.referProjectName='';render();}
    if(action==='close-refer-confirm'){state.referConfirmOpen=false;render();}
    if(action==='confirm-refer-copy'){confirmReferCopy();}
    if(action==='preview-src'){state.referSelectedId=el.dataset.srcId;state.groupPreviewOpen=true;render();}
    if(action==='add-standard'){openStandardModal('add');}
    if(action==='edit-standard'){openStdEdit();}
    if(action==='cancel-std-edit'){cancelStdEdit();}
    if(action==='save-std-inline'){saveStdInline();}
    if(action==='open-sync-std'){state.syncStdModalOpen=true;render();}
    if(action==='close-sync-std'){state.syncStdModalOpen=false;render();}
    if(action==='confirm-sync-std'){confirmSyncStd();}
    if(action==='confirm-cancel'){state.confirmOpen=false;pendingConfirm=null;render();}
    if(action==='confirm-ok'){const cb=pendingConfirm;state.confirmOpen=false;pendingConfirm=null;render();if(cb)cb();}
    if(action==='close-cycle-block'){state.cycleBlockModalOpen=false;render();}
    if(action==='go-standard'){state.cycleBlockModalOpen=false;state.platform='admin';state.adminPage='standards';render();}
    if(action==='delete-standard'){deleteStandard(el.dataset.planId);}
    if(action==='toggle-standard'){toggleStandard();}
    if(action==='save-standard'){saveStandard();}
    if(action==='close-standard-modal'){state.standardModalOpen=false;state.standardForm={templateId:'',rock:'IV级',advance:'',status:'启用',remark:'',durations:{}};render();}
    if(action==='add-reason'){openReasonModal('add');}
    if(action==='edit-reason'){openReasonModal('edit',el.dataset.reasonId);}
    if(action==='view-reason'){openReasonModal('view',el.dataset.reasonId);}
    if(action==='delete-reason'){deleteReason(el.dataset.reasonId);}
    if(action==='save-reason'){saveReason();}
    if(action==='close-reason-modal'){state.reasonModalOpen=false;state.reasonForm={};render();}
    if(action==='gr-add-reason'){openGroupReasonModal('add');}
    if(action==='gr-edit-reason'){openGroupReasonModal('edit',el.dataset.grId);}
    if(action==='gr-save-reason'){saveGroupReason();}
    if(action==='gr-close-reason'){state.groupReasonModalOpen=false;state.groupReasonForm={};render();}
    if(action==='gr-delete-reason'){deleteGroupReason(el.dataset.grId);}
    if(action==='gr-toggle-reason'){toggleGroupReason(el.dataset.grId);}
    if(action==='gr-stop-cancel'){state.groupReasonStopOpen=false;state.groupReasonStopId=null;render();}
    if(action==='gr-stop-confirm'){const r=groupReasons.find(x=>x.id===state.groupReasonStopId);if(r){r.status='停用';logGroupReasonOp('停用','停用标准原因 '+r.code+' '+r.name);}state.groupReasonStopOpen=false;state.groupReasonStopId=null;render();showToast('已停用，新中断记录不再可选');}
    if(action==='add-monthly'){openMonthlyModal('add');}
    if(action==='edit-monthly'){openMonthlyModal('edit',el.dataset.mpId);}
    if(action==='delete-monthly'){deleteMonthly(el.dataset.mpId);}
    if(action==='save-monthly'){saveMonthly();}
    if(action==='close-monthly-modal'){state.monthlyModalOpen=false;state.monthlyForm={};render();}
    if(action==='res-add'){openResModal(el.dataset.kind,'add');}
    if(action==='res-edit'){openResModal(el.dataset.kind,'edit',el.dataset.resId);}
    if(action==='res-del'){deleteRes(el.dataset.kind,el.dataset.resId);}
    if(action==='save-res'){saveRes();}
    if(action==='close-res-modal'){state.resModalOpen=false;state.resForm={};render();}
    if(action==='res-copy'){resCopy();}
    if(action==='res-copy-cancel'){state.resCopyConfirm=false;state.resCopySrc=null;render();}
    if(action==='res-copy-confirm'){resCopyConfirm();}
    if(action==='search-personnel'){state.personnelPage=1;render();}
    if(action==='reset-personnel'){state.personnelFilter={subcontractor:'',keyword:'',idcard:'',team:'',status:''};state.personnelPage=1;render();}
    if(action==='search-equipment'){state.equipmentPage=1;render();}
    if(action==='reset-equipment'){state.equipmentFilter={keyword:'',type:'',status:''};state.equipmentPage=1;render();}
    if(action==='open-personnel-modal'){openPersonnelModal('add');}
    if(action==='close-personnel-modal'){state.personnelModalOpen=false;state.personnelForm={};render();}
    if(action==='save-personnel'){savePersonnel();}
    if(action==='edit-personnel'){openPersonnelModal('edit',el.dataset.pid);}
    if(action==='delete-personnel'){const p=personnel.find(x=>x.id===el.dataset.pid); if(!p){return;} if(!confirm(`确认删除人员「${p.name}（${p.code}）」？`)){return;} const di=personnel.findIndex(x=>x.id===el.dataset.pid); if(di>=0){personnel.splice(di,1); showToast('人员已删除'); render();}}
    if(action==='import-personnel'){state.personnelImportOpen=true;render();}
    if(action==='open-new-cycle'){openNewCycle();}
    if(action==='close-cycle-modal'){state.cycleModalOpen=false;state.cycleForm={};state.cycleEditId=null;render();}
    if(action==='close-cycle-summary'){state.cycleSummaryId=null;render();}
    if(action==='save-cycle-draft'){saveCycleDraft();}
    if(action==='save-cycle-start'){saveCycleStart();}
    if(action==='open-cycle-edit'){openCycleEdit(el.dataset.cid);}
    if(action==='start-cycle'){startDraftCycle(el.dataset.cid);}
    if(action==='delete-cycle'){deleteCycle(el.dataset.cid);}
    if(action==='view-cycle'){state.cycleDetailId=el.dataset.cid;state.cycleConfirmOpen=false;render();}
    if(action==='confirm-cycle'){state.cycleConfirmId=el.dataset.cid;state.cycleConfirmOpen=true;state.cycleConfirmInput=state.cycleConfirmInput||'';render();}
    if(action==='close-confirm-cycle'){state.cycleConfirmOpen=false;render();}
    if(action==='confirm-cycle-submit'){confirmCycleSubmit();}
    if(action==='back-cycle-list'){state.cycleDetailId=null;render();}
    if(action==='cycle-refresh'){render();showToast('已刷新，获取小程序端最新现场写实数据');}
    if(action==='ana-tab'){state.anaTab=el.dataset.tab;render();}
    if(action==='ana-rank'){state.anaRankMode=el.dataset.mode;render();}
    if(action==='ana-drill'){state.anaDrill={type:el.dataset.type,main:el.dataset.main||'',sub:el.dataset.sub||'',code:el.dataset.code||''};state.anaDrillOpen=true;render();}
    if(action==='close-ana-drill'){state.anaDrillOpen=false;state.anaDrill=null;render();}
    if(action==='ana-cycle-goto'){state.anaDrillOpen=false;state.anaDrill=null;state.cycleDetailId=el.dataset.cid;render();}
    if(action==='corr-tab'){state.corrTab=el.dataset.tab;render();}
    if(action==='search-corr'){state.corrPage=1;render();}
    if(action==='reset-corr'){state.corrFilters={keyword:'',tunnel:'全部',face:'全部',rock:'全部',startDate:'2026-08-01',endDate:'2026-08-31'};state.corrPage=1;render();}
    if(action==='corr-page'){const pg=el.dataset.pg; if(pg==='prev'&&state.corrPage>1)state.corrPage--; if(pg==='next')state.corrPage++; render();}
    if(action==='open-corr'){const c=projectCycles.find(x=>x.id===el.dataset.cid); if(c){state.corrDetailId=c.id;state.corrType='info';state.corrSubKey=null;state.corrIntKey=null;state.corrForm={rock:c.rock,advance:c.actualAdvance};state.corrReason='';render();}}
    if(action==='back-corr-list'){state.corrDetailId=null;state.corrConfirmOpen=false;state.corrForm={};state.corrReason='';render();}
    if(action==='corr-type'){state.corrType=el.dataset.type;state.corrSubKey=null;state.corrIntKey=null;const c=projectCycles.find(x=>x.id===state.corrDetailId);state.corrForm=(el.dataset.type==='info'&&c)?{rock:c.rock,advance:c.actualAdvance}:{};render();}
    if(action==='corr-select-sub'){const c=projectCycles.find(x=>x.id===state.corrDetailId); if(c){const item=corrFlatSubs(c).find(x=>x.key===el.dataset.key); if(item){state.corrSubKey=el.dataset.key;state.corrForm={start:item.sub.start,end:item.sub.end};render();}}}
    if(action==='corr-select-int'){const c=projectCycles.find(x=>x.id===state.corrDetailId); if(c){const found=corrFindInterrupt(c,el.dataset.key); if(found){state.corrIntKey=el.dataset.key;state.corrForm={cat:found.it.cat,reason:found.it.reason,start:found.it.start,end:found.it.end,detail:found.it.detail||''};render();}}}
    if(action==='corr-confirm-open'){const c=projectCycles.find(x=>x.id===state.corrDetailId); if(c){const r=corrCollect(c); if(!r.ok){showToast(r.msg);return;} state.corrConfirmOpen=true;render();}}
    if(action==='corr-confirm-cancel'){state.corrConfirmOpen=false;render();}
    if(action==='corr-confirm-apply'){applyCorrection();}
    if(action==='corr-log-view'){state.corrLogId=el.dataset.rid;render();}
    if(action==='close-corr-log'){state.corrLogId=null;render();}
    if(action==='search-logs'){state.logPage=1;render();}
    if(action==='reset-logs'){state.logFilters={module:'全部',type:'全部',operator:'全部',startDate:'2026-08-01',endDate:'2026-08-31',keyword:''};state.logPage=1;render();}
    if(action==='log-page'){const pg=el.dataset.pg; if(pg==='prev'&&state.logPage>1)state.logPage--; if(pg==='next')state.logPage++; render();}
    if(action==='log-view'){state.logDetailId=el.dataset.lid;render();}
    if(action==='close-log-detail'){state.logDetailId=null;render();}
    if(action==='enter-cycle'){state.cycleDetailId=el.dataset.cid;render();}
    if(action==='view-progress'){state.cycleDetailId=el.dataset.cid;render();}
    if(action==='ov-period'){state.ovPeriod=el.dataset.period;render();}
    if(action==='ov-int-rank'){state.ovIntRank=el.dataset.mode;render();}
    if(action==='ov-low-rank'){state.ovLowRank=el.dataset.mode;render();}
    if(action==='ov-more-int'){state.adminPage='analysis';state.anaTab='interrupt';state.anaFilters=Object.assign({},state.anaFilters,{face:state.ovTrendFace==='全部'?'全部':state.ovTrendFace,tunnel:'全部'});render();}
    if(action==='ov-more-low'){state.adminPage='analysis';state.anaTab='loweff';state.anaFilters=Object.assign({},state.anaFilters,{face:state.ovTrendFace==='全部'?'全部':state.ovTrendFace,tunnel:'全部'});render();}
    if(action==='ov-drill-int'){state.adminPage='analysis';state.anaTab='interrupt';state.anaFilters=Object.assign({},state.anaFilters,{face:state.ovTrendFace==='全部'?'全部':state.ovTrendFace,tunnel:'全部'});render();}
    if(action==='ov-drill-low'){state.adminPage='analysis';state.anaTab='loweff';state.anaFilters=Object.assign({},state.anaFilters,{face:state.ovTrendFace==='全部'?'全部':state.ovTrendFace,tunnel:'全部'});render();}
    if(action==='ov-drill-face'){state.adminPage='cycles';state.cycleFilters=Object.assign({},state.cycleFilters,{face:el.dataset.face,tunnel:'全部',status:'全部'});state.cyclePage=1;render();}
    if(action==='ov-drill-cycle'){state.adminPage='cycles';state.cycleDetailId=el.dataset.cid;render();}
    if(action==='cycle-page'){const pg=el.dataset.pg; if(pg==='prev'&&state.cyclePage>1)state.cyclePage--; if(pg==='next')state.cyclePage++; render();}
    if(action==='close-import-personnel'){state.personnelImportOpen=false;render();}
    if(action==='confirm-import-personnel'){const f=$('#import-file'); if(!f||!f.value){showToast('请先选择 Excel 文件');return;} state.personnelImportOpen=false; showToast('导入成功（示例）'); render();}
    if(action==='view-equipment'){const e=equipment.find(x=>x.id===el.dataset.eid); if(e){showToast(`${e.name}（${e.code}）查看功能待完善`);}}
    if(action==='edit-equipment'){openEquipmentModal('edit',el.dataset.eid);}
    if(action==='delete-equipment'){const e=equipment.find(x=>x.id===el.dataset.eid); if(!e){return;} if(!confirm(`确认删除设备「${e.name}（${e.code}）」？`)){return;} const di=equipment.findIndex(x=>x.id===el.dataset.eid); if(di>=0){equipment.splice(di,1); showToast('设备已删除'); render();}}
    if(action==='open-equipment-modal'){openEquipmentModal('add');}
    if(action==='close-equipment-modal'){state.equipmentModalOpen=false;state.equipmentForm={};render();}
    if(action==='save-equipment'){saveEquipment();}
    if(action==='import-equipment'){state.equipmentImportOpen=true;render();}
    if(action==='close-import-equipment'){state.equipmentImportOpen=false;render();}
    if(action==='confirm-import-equipment'){const f=$('#import-equipment-file'); if(!f||!f.value){showToast('请先选择 Excel 文件');return;} state.equipmentImportOpen=false; showToast('导入成功（示例）'); render();}
    if(action==='export-personnel'||action==='export-equipment'){showToast('导出功能待完善');}
    if(action==='page-personnel'){state.personnelPage=+el.dataset.page;render();}
    if(action==='page-equipment'){state.equipmentPage=+el.dataset.page;render();}
    if(action==='gt-role'){state.gtRole=el.dataset.role;render();}
    if(action==='gt-add-template'){openGroupTemplateModal('add');}
    if(action==='gt-edit-template'){openGroupTemplateModal('edit',state.groupTemplateId);}
    if(action==='gt-delete-template'){deleteGroupTemplate(el.dataset.gtId);}
    if(action==='gt-toggle-status'){toggleGroupTemplate(state.groupTemplateId);}
    if(action==='gt-close-template'){state.groupTemplateModalOpen=false;state.groupTemplateForm={};render();}
    if(action==='gt-save-template'){saveGroupTemplate();}
    if(action==='gt-add-main'){if(!state.groupTemplateId){showToast('请先选择左侧模板');return;}openGroupMainModal('add');}
    if(action==='gt-edit-main'){openGroupMainModal('edit',el.dataset.gtMp);}
    if(action==='gt-delete-main'){deleteGroupMain(el.dataset.gtMp);}
    if(action==='gt-move-main'){moveGroupMain(el.dataset.dir,el.dataset.gtMp);}
    if(action==='gt-move-sub'){moveGroupSub(el.dataset.dir,el.dataset.gtMp,el.dataset.gtSub);}
    if(action==='gt-save-main'){saveGroupMain();}
    if(action==='gt-close-main'){state.groupMainModalOpen=false;state.groupMpForm={mainKey:'',subs:[],customSubs:[]};render();}
    if(action==='gt-set-mp-key'){state.groupMpForm.mainKey=el.dataset.key;state.groupMpForm.subs=[];state.groupMpForm.customSubs=[];render();}
    if(action==='gt-toggle-sub'){const o=el.dataset.sub;const arr=state.groupMpForm.subs;const i=arr.indexOf(o);if(i>=0)arr.splice(i,1);else arr.push(o);render();}
    if(action==='gt-add-custom-sub'){const n=$('#gt-custom-name');const r=$('#gt-custom-remark');if(!n){return;}const name=n.value.trim();const remark=(r?r.value:'').trim();if(!name){showToast('请输入子工序名称');return;}const allStd=Object.values(STD_SUBS).reduce((a,b)=>a.concat(b),[]);if(allStd.some(s=>s===name||s.indexOf(name)>=0||name.indexOf(s)>=0)){showToast('系统已有相似工序，建议优先选择标准工序');}state.groupMpForm.customSubs.push({name,remark});render();}
    if(action==='gt-remove-custom-sub'){state.groupMpForm.customSubs.splice(+el.dataset.ci,1);render();}
    if(action==='gt-refer'){const cur=groupTemplates.find(t=>t.id===state.groupTemplateId);const proj=projects.find(p=>p.id===state.currentProjectId);state.groupReferName='';state.groupReferModalOpen=true;render();setTimeout(()=>{const inp=$('#gt-refer-name');if(inp)inp.value=(proj?proj.name:'当前项目')+'标准钻爆模板';},0);}
    if(action==='gt-close-refer'){state.groupReferModalOpen=false;render();}
    if(action==='gt-confirm-refer'){confirmGroupRefer();}
    if(action==='mobile-back'){state.mobilePage=state.mobilePage==='process-form'?'cycle-detail':'home';render();}
    if(action==='view-cycle'){state.selectedCycle=cycles.find(c=>c.id===el.dataset.cycle)||cycles[0];mpResetRuntime();state.mobilePage='cycle-detail';render();}
    if(action==='continue-cycle'){state.selectedCycle=cycles.find(c=>c.id===el.dataset.cycle)||cycles[0];mpResetRuntime();state.mobilePage='cycle-detail';render();}
    if(action==='create-cycle'){
      const block=startCycleBlock();
      if(block){state.cycleBlockModalOpen=true;state.cycleBlockMsg=block;render();return;}
      state.selectedCycle=cycles[0];state.mobilePage='cycle-detail';render();setTimeout(()=>showToast('循环已创建，已生成工序并复制最新标准用时快照'),50);
    }
    if(action==='add-interruption'){state.interruptions.push({cause:'02.工序衔接',minutes:0,detail:''});render();}
    if(action==='add-cross'){state.crosses.push({process:'中心水沟施工',start:'',end:'',impact:0});render();}
    if(action==='save-draft'){showToast('已保存草稿，可在“我的—草稿箱”继续编辑');}
    if(action==='submit-process'){state.mobilePage='cycle-detail';render();setTimeout(()=>showToast('工序记录提交成功'),50);}
    if(action==='finish-cycle'){state.mpConfirmOpen=false;state.mobilePage='cycles';state.mobileTab='cycles';render();setTimeout(()=>showToast('施工循环已完成并进入统计分析'),50);}
    if(action==='open-cycle-detail'){state.selectedCycle=cycles.find(c=>c.id===el.dataset.cycle)||cycles[0];state.detailPanel=true;render();}
    if(action==='close-detail'){state.detailPanel=false;render();}
    if(action==='open-org-modal'){const pid=el.dataset.orgParent||'hq';const parent=organizations.find(o=>o.id===pid);state.orgModalMode='add';state.orgParentId=pid;state.orgForm={parentId:pid,name:'',type:allowedChildTypes(parent?parent.type:'company')[0],isProjectDept:false,status:'enabled',inStatistics:true,sort:10,remark:''};state.orgModalOpen=true;render();}
    if(action==='open-org-edit'){const id=el.dataset.orgId;const o=organizations.find(x=>x.id===id);if(!o)return;state.orgModalMode='edit';state.orgEditId=id;state.orgParentId=o.parentId;state.orgForm={parentId:o.parentId,name:o.name,type:o.type,isProjectDept:o.isProjectDept,status:o.status,inStatistics:o.inStatistics,sort:o.sort,remark:o.remark||''};state.orgModalOpen=true;render();}
    if(action==='close-org-modal'){state.orgModalOpen=false;render();}
    if(action==='save-org'){saveOrg();}
    if(action==='delete-org'){deleteOrg(el.dataset.orgId);}
    if(action==='open-link-modal'){state.linkProjectId=el.dataset.project;state.linkModalOpen=true;render();}
    if(action==='close-link-modal'){state.linkModalOpen=false;render();}
    if(action==='unlink-project'){const p=projects.find(x=>x.id===el.dataset.project);if(p){p.orgId='';p.orgPath='';showToast('已解除项目部关联');render();}}
    if(action==='open-project-picker'){state.projectPickerOpen=!state.projectPickerOpen;render();}
    if(action==='select-project'){state.currentProjectId=el.dataset.project;state.projectPickerOpen=false;state.selectedTunnelId=null;state.tunnelSearch='';render();}
    if(action==='add-tunnel'){openTunnelModal('add');}
    if(action==='edit-tunnel'){openTunnelModal('edit',el.dataset.tunnelId);}
    if(action==='close-tunnel-modal'){state.tunnelModalOpen=false;state.tunnelForm={};render();}
    if(action==='save-tunnel'){saveTunnel();}
    if(action==='delete-tunnel'){deleteTunnel(el.dataset.tunnelId);}
    if(action==='add-face'){if(!state.selectedTunnelId){showToast('请先在左侧选择隧道');return;}openFaceModal('add');}
    if(action==='edit-face'){openFaceModal('edit',el.dataset.faceId);}
    if(action==='close-face-modal'){state.faceModalOpen=false;state.faceForm={};render();}
    if(action==='save-face'){saveFace();}
    if(action==='view-face'){state.faceDetailId=el.dataset.faceId;render();}
    if(action==='close-face-detail'){state.faceDetailId=null;render();}
    if(action==='delete-face'){deleteFace(el.dataset.faceId);}
    if(action==='set-method'){syncFaceForm();state.faceForm.method=el.dataset.method;render();}
    if(action==='toggle-feature'){syncFaceForm();const o=el.dataset.feature;const arr=state.faceForm.features||(state.faceForm.features=[]);const i=arr.indexOf(o);if(i>=0)arr.splice(i,1);else arr.push(o);render();}
  }

  render();
  if('serviceWorker' in navigator && location.protocol.startsWith('http')) navigator.serviceWorker.register('sw.js').catch(()=>{});
})();
