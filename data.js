/* 作品数据：新增作品按字段追加即可 */

const OVERVIEW = [
  { num: "01", title: "校园产出作品", desc: "撰稿 · 排版 · 封面 · 小图 · 信息可视化", target: "#campus" },
  { num: "02", title: "实习产出作品", desc: "综述稿件 · 推送排版 · 采访提纲 · 策划案 · SOP", target: "#internship" },
  { num: "03", title: "个人摄影作品", desc: "活动现场与生活影像胶片集", target: "#photography" },
  { num: "04", title: "数智作品", desc: "可交互数据新闻与知识网页", target: "#digital" }
];

const CAMPUS = {
  writes: {
    heading: "校园撰稿作品",
    intro: "学校官微推文文案，硬新闻与趣味类兼顾。",
    cover: "images/works/write-tweet.jpg",
    coverTall: true,
    type: "撰稿 / 推文文案",
    items: [
      { title: "《别等下次，现在就去做！》", link: "https://mp.weixin.qq.com/s/FDrmVR6apL_yWO4pgGoosg" },
      { title: "《爸妈，我在西大挺好的》", link: "https://mp.weixin.qq.com/s/c7mpKBLzmJVLEE_d9qHcNw" },
      { title: "《追光打卡！遇见不一样的西大》", link: "https://mp.weixin.qq.com/s/l_2ixdplfpSEHTHB34k_DA" },
      { title: "《西大春色，“樱”你而来》", link: "https://mp.weixin.qq.com/s/9TnVeSpt-MUS-uoEoi8g1A" }
    ]
  },
  layouts: {
    heading: "校园排版编辑作品",
    intro: "参与官微多篇推文排版、编辑、校对，单篇最高阅读量 1W+。",
    cover: "images/works/layout-tweet.jpg",
    coverTall: true,
    type: "排版 / 编辑",
    items: [
      { title: "《青春如歌 榜样如光 ｜ 向优秀的 NWUers 学习！》", link: "https://mp.weixin.qq.com/s/mKZ7DvuVr_GJMw9ZcUdLIw" },
      { title: "《佳绩频传！载誉而归的西大人！》", link: "https://mp.weixin.qq.com/s/wvbELzXz3abx4TGmUlQsXg" },
      { title: "《金秋贺重阳 银龄颂初心｜西北大学举办2026年庆祝老年节大会》", link: "https://mp.weixin.qq.com/s/d-DmlZ10fz3j86D1rGs0LQ" },
      { title: "《西北大学获批设立“金丝猴国家保护研究中心”》", link: "https://mp.weixin.qq.com/s/_L4Q8UjyWrkLzu-vdGK17A" },
      { title: "《“文脉永续与复兴之路”黄帝文化学术论坛在西北大学举行》", link: "https://mp.weixin.qq.com/s/39WYHyfjklXbv4nAM9W6hQ" }
    ]
  },
  copies: [
    {
      title: "运动会推文文案",
      type: "文案写作",
      summary: "围绕铅球、标枪、跳高、跳远、啦啦操、观众、裁判、志愿者等场景的多组短句与配文。",
      detail: "sports"
    },
    {
      title: "以樱花为主题的推文文案",
      type: "文案写作",
      summary: "春日樱花主题多组短句与金句。",
      detail: "sakura"
    }
  ],
  covers: [
    { title: "封面设计 · 西大的宝藏社团", type: "封面设计", summary: "黄色喇叭小人 + 橙色小人插画风格。", cover: "images/works/cover-01.jpg" },
    { title: "封面设计 · NWU 学习计划制定表", type: "封面设计", summary: "蓝色书本清单插画。", cover: "images/works/cover-02.jpg" },
    { title: "封面设计 · 西北大学 123 岁生日快乐", type: "封面设计", summary: "米色底 + 校史建筑线稿。", cover: "images/works/cover-03.jpg" },
    { title: "封面设计 · 多少分可以上西北大学", type: "封面设计", summary: "蓝底问号 + 人物漫画。", cover: "images/works/cover-04.jpg" },
    { title: "封面设计 · 用七彩色，开启 NWUers 的旅程", type: "封面设计", summary: "花草拼贴与星星贴纸风格。", cover: "images/works/cover-05.jpg" },
    { title: "封面设计 · 你是哪种 AI 使用者？", type: "封面设计", summary: "小狗喇叭插画 + 草地贴纸风格。", cover: "images/works/cover-06.jpg" }
  ],
  minis: [
    { title: "小图设计 · NWU 宝藏社团", type: "小图设计", summary: "白底贴纸风。", cover: "images/works/mini-01.jpg" },
    { title: "小图设计 · NWU 学习计划制定表", type: "小图设计", summary: "蓝红拼贴风。", cover: "images/works/mini-02.jpg" },
    { title: "小图设计 · 毕业快乐 拨穗礼成 启程未来", type: "小图设计", summary: "绿色人物举手插画。", cover: "images/works/mini-03.jpg" },
    { title: "小图设计 · 西北大学 123 岁生日快乐", type: "小图设计", summary: "红金庆典背景。", cover: "images/works/mini-04.jpg" },
    { title: "小图设计 · 权威发布", type: "小图设计", summary: "蓝黄拼贴风。", cover: "images/works/mini-05.jpg" }
  ],
  infovis: [
    { title: "福建晋江安平桥信息可视化", type: "信息可视化", summary: "历史背景、建造材料、结构工艺、文化符号图解；稿定设计 / 豆包 / 堆友等工具。", cover: "images/works/infovis-01.jpg", coverTall: true },
    { title: "匠心造物：皮影戏的材料与工艺（A3 展板）", type: "信息可视化", summary: "皮影坯料、颜料、骨架、粘合剂、工艺配方图解。", cover: "images/works/infovis-02.jpg", coverTall: true },
    { title: "世界文化遗产——拉萨布达拉宫信息图解", type: "信息可视化", summary: "历史渊源、材料配方、布局体系、装饰符号、工具插图。", cover: "images/works/infovis-03.jpg", coverTall: true }
  ]
};

const SPORTS_COPY = [
  { name: "铅球", lines: ["凝神聚力，奋力一掷", "铅球破空而出", "挥洒满腔少年意气", "在天地间划开一道耀眼轨迹"] },
  { name: "标枪", lines: ["助跑蓄力，疾步向前", "长枪划破长空寂静", "直指云霄远方", "朝气与锋芒在此刻尽显"] },
  { name: "跳高", lines: ["助跑腾空跃横杆", "身姿舒展破长空", "所有向上的勇气", "都是青春的成长剂"] },
  { name: "跳远", lines: ["蹬地发力，一跃而起", "凌空展体", "丈量腾空的每一寸", "触沙瞬间，定格所有拼搏"] },
  { name: "啦啦操", lines: ["舞步飞扬，点燃全场", "身姿灵动，绽放光彩", "她们用脚步为赛场注入心跳"] },
  { name: "观众", lines: ["看台之上呼声如潮", "掌声与呐喊交织成浪", "所有目光紧追赛场身影", "为每一次全力以赴献上敬意"] },
  { name: "导员", lines: ["身影伫立在赛场旁", "牵挂与关怀藏于目光之中", "辅导员们用最温暖的陪伴", "为学子提供安心的依靠"] },
  { name: "接运动员的同学", lines: ["守候在赛场一侧", "用欢呼为挚友加油", "所有的期待与祝福", "都化作赛场上向前的力量"] },
  { name: "裁判", lines: ["哨声不偏不倚", "裁断每一次越界", "让胜负回归纯粹", "用专业守护竞技初心"] },
  { name: "志愿者", lines: ["穿行于阵阵喝彩中", "身影落入每一声“谢谢”", "微光虽小，汇成星河", "温暖每个角落"] },
  { name: "医护人员", lines: ["奔跑的身影奋力向前", "你们始终在身后守候", "细致的照料与关怀", "安抚着每颗担忧的心"] },
  { name: "摄影", lines: ["奔走于赛场各个角落", "聚焦每一个精彩瞬间", "他们用镜头记录荣光", "让每段拼搏都被时光铭记"] }
];

const SAKURA_COPY = {
  lines: [
    "樱粉漫染枝头", "春意悄然蔓延", "只一眼", "便是最美的人间四月天",
    "西大樱开春意盛", "花影伴书声", "一草一木皆含春韵", "樱开正好",
    "春光正盛", "繁花与时光相伴", "处处皆是明朗", "樱花静绽于枝头",
    "不与争春", "只把温柔与诗意悄悄写进春风里", "春光不语", "繁花自开",
    "一眼樱色", "便胜却人间无数风景", "花开满枝", "春意奔涌而来",
    "每一片粉白", "都在诉说春天独有的浪漫", "樱落西大，风转春柔", "花枝向上，捧起整片晴空",
    "花瓣旋舞，铺成一路温柔", "低头是遍地落英，抬头是满目心动", "当樱花盛开时", "春天便有了可触摸的温柔轮廓",
    "樱色漫过道道石阶", "赴一场不期而遇的春日之约", "清风抱满怀，粉樱落衣襟", "远处晕开的淡粉烟霞",
    "倏然绽成眼前繁花烂漫", "春光悄然驻足，赠予满树温柔", "春有来意，光有暖意", "四月与温柔，不期而遇",
    "花梢低垂，香染清风", "阳光穿过花隙，碎作满地星光", "绿叶自花间轻探新叶", "嫩嫩浅浅，素净安然",
    "不与繁花争色", "只静静衬得一树芳华更暖", "樱花静静绽放", "一树素白，干净又柔软",
    "时光悄然驻足，不忍惊扰", "只把春色，轻轻安放", "风止时，花已落满肩头", "不必追问花期长短",
    "这一场盛大的温柔", "足够把整个春天，都开进心里"
  ],
  quotes: [
    "“走过樱花大道，把背影留给百年的风”",
    "“张开双手，留住掌心这捧粉色的春天”",
    "“抬手的一瞬间，春天就落在了指尖”",
    "“在樱花树下翻开书，字里行间都是春风的味道”",
    "“阳光穿过花瓣，在脸上写了一首关于春的诗”"
  ],
  ending: ["快来与西大春日相逢", "不负花开，不负相逢"]
};

const INTERNSHIP = {
  writes: {
    heading: "实习产出 · 撰稿作品",
    intro: "以宏观经济、民营经济、产业与会展类综述稿件为主，累计 50+ 篇。",
    cover: "images/works/intern-write.jpg",
    type: "撰稿 / 综述稿件",
    items: [
      { title: "《西安发布城市更新片区存量资产盘活蓝皮书 梳理 108 处重点资源》", link: "https://mp.weixin.qq.com/s/LJHBHsye3PHhxRq4vxspSA" },
      { title: "《从民企 500 强榜单 看陕西民营经济向“新”而行》", link: "https://mp.weixin.qq.com/s/jIhR65eIgFPcdX28khXdgw" },
      { title: "《第七届西部数字经济博览会月底启幕：锚定数实融合 为民企搭建“出海”跳板》", link: "https://mp.weixin.qq.com/s/xfvbv7shN2y1xPDwdNMWOw" },
      { title: "《十三载守护千年国门 明德·盛荟一周年续写文脉新章》", link: "https://mp.weixin.qq.com/s/dRRf6dLw_YnX0nHVUywaGQ" },
      { title: "《链接资源 共筑未来：2026 银发经济高质量发展大会在西安召开》", link: "https://mp.weixin.qq.com/s/zT9bX_pu3_0HdSRtEbysOw" },
      { title: "《2026 年雁塔、未央、灞桥三区亮出“任务书”：就业、学位、GDP……这些数字与你有关》", link: "https://mp.weixin.qq.com/s/Urz_1buBV8bZW4gq-TIoug" },
      { title: "《第十届丝博会西安开幕 六大展馆集中亮相 多项活动深化丝路合作》", link: "https://mp.weixin.qq.com/s/yjrVRy-E4LZ9GkBnAD6M6g" },
      { title: "《陕西优选资产招商推介会落地榆林 打通央地资源与民营资本对接通道》", link: "https://mp.weixin.qq.com/s/G4G06cVFgvJ__wVg_Um1yg" },
      { title: "《西安三大开发区集中释放利好信号 民营经济迎来多重机遇》", link: "https://mp.weixin.qq.com/s/uJ1VFknZCQTEvkb7LipZ9Q" },
      { title: "《数字丝路论坛再回西安 民营企业站上 AI 出海新风口》", link: "https://mp.weixin.qq.com/s/aeOs_PBvEp-z0nMCpeqrXQ" },
      { title: "《破解产销壁垒 畅通流通链路——洋县农副食品产销对接座谈会在西安召开》", link: "https://mp.weixin.qq.com/s/ZRFJD9xuPWqZKc2L3QcDeA" },
      { title: "《陕西暑期消费季启幕 百企千店共赴“陕味”盛宴》", link: "https://mp.weixin.qq.com/s/2kd4t5aoHDI3gqV4yCvz7A" },
      { title: "《人才引领，以教兴企——石羊商学院雄鹰班第三期收官》", link: "https://mp.weixin.qq.com/s/EOIrM2t9WpcItbzuGHyh1Q" },
      { title: "《未央区工商联举办读书沙龙 聚焦 AI 应用与数字化转型》", link: "https://mp.weixin.qq.com/s/oHLXNgMFE0EQQPcx1dSTpA" },
      { title: "《从思维破局到 AI 实战 大明宫中小微企业数字化营销培训再升级》", link: "https://mp.weixin.qq.com/s/uCAo4u5a-tnA-CRasPaFtQ" },
      { title: "《西安发布 33 项应用场景机会清单 以场景创新撬动民营经济新机遇》", link: "https://mp.weixin.qq.com/s/rDH1K2nETkz5kcsNECTasw" },
      { title: "《西安空港枢纽启动提质增效攻坚 民营企业迎来结构性机遇》", link: "https://mp.weixin.qq.com/s/wSWDrBQuCyzKvqMCZb7PVQ" },
      { title: "《秦岭以北的朱鹮栖息地，何以长出香菇产业标杆》", link: "https://mp.weixin.qq.com/s/rguBkAXQ6YpJesLzFo_Zcw" },
      { title: "《西安老博会 9 月 17 日启幕 银发经济“会展+”效应加速释放》", link: "https://mp.weixin.qq.com/s/D4H3uLo32qt2vNiGGOpuSA" },
      { title: "《一场聚焦 AI 的“必修课”：榆林能源重镇如何跨越数智转型关口》", link: "https://mp.weixin.qq.com/s/M-BwBDy62E0q3Qu0-ZgjYQ" },
      { title: "《陕西省第十七届建材家居博览会开幕》", link: "https://mp.weixin.qq.com/s/cCimE6z4nqA1gQ5I4JBMtQ" },
      { title: "《陕西先进制造产业链专场对接会举行 民营企业参与空间清晰可见》", link: "https://mp.weixin.qq.com/s/UrPXtHJMHZR1LwpkjaM0LQ" },
      { title: "《陕西临港产业专场对接会举行 双枢纽通道能力服务民企出海》", link: "https://mp.weixin.qq.com/s/V6PRGf519l7HoFI2r9_tRQ" },
      { title: "《巴斯夫专场对接会在西安举行 陕西现代化工产业链寻求技术升级》", link: "https://mp.weixin.qq.com/s/3jrSV9LN2ksC0DQ6ZDYVfA" },
      { title: "《投资西安正当时！政企携手共促民营经济高质量发展》", link: "https://mp.weixin.qq.com/s/NUuoKehh5R0VSdBfkIZumg" },
      { title: "《陕西经济联合会赴榆林调研：聚力培育新生代 赋能产业新转型》", link: "https://mp.weixin.qq.com/s/WVNvTrUeJZWnHr_Hx8zAAQ" },
      { title: "《科创成果加速落地 生物制造为杨凌农业发展添动能》", link: "https://mp.weixin.qq.com/s/QoMnE4gpBB_tsFreWPo8IA" },
      { title: "《“一桶油、一块肉”背后的民企担当 石羊集团全产业链成果亮相杨凌农高会》", link: "https://mp.weixin.qq.com/s/67kBiJsv79NG1G9tKrOdng" },
      { title: "《从规模扩张转向结构优化 ｜ 西安开放型经济跑出加速度》", link: "https://mp.weixin.qq.com/s/KOJlFm0MO2MD54XaB11o9A" },
      { title: "《科普与书香同行 西北农林科技大学开展 2026 级新生入学教育活动》", link: "https://mp.weixin.qq.com/s/M7Y70AUqOgI_uJ2ozTKR5Q" },
      { title: "《向海借智 蓄势前行——榆林民营企业家赴青岛学习培训谋高质量发展》", link: "https://mp.weixin.qq.com/s/Rm0QP0Y56NfjYl3988gvdw" }
    ]
  },
  layouts: {
    heading: "实习产出 · 排版编辑作品",
    intro: "实践期间参与的公众号推送排版编辑篇目。",
    type: "排版 / 编辑",
    feature: {
      title: "《陕西省宁夏商会第四届第一次会员大会暨换届大会召开》",
      link: "https://mp.weixin.qq.com/s/6hv0FSVjBl8AXo9WA-5xhw",
      cover: "images/works/intern-layout.jpg",
      coverTall: true
    },
    items: [
      { title: "西安市工商联举办网络大讲堂宣贯《民营经济促进法》及陕西《实施办法》", link: "https://mp.weixin.qq.com/s/ylCMsGy0XXkj9Bh2AY16rw" },
      { title: "《陕西省工商联赴西安骏驰汽车零部件产业园调研 关注民企产业服务与专精特新培育》", link: "https://mp.weixin.qq.com/s/v5Ny8kfaVVPeKjExoWdwIg" },
      { title: "《第六期榆商企业家大讲堂开讲 聚焦企业家心力建设》", link: "https://mp.weixin.qq.com/s/Cn8p0PjPe2dV4FceSTxn5g" },
      { title: "《陕西省首批农业生态产品价值转化项目落地成交 民营农业经营主体尝到生态“变现”甜头》", link: "https://mp.weixin.qq.com/s/YTTDz9fOz1DHFV6gHzyYnw" },
      { title: "《杨陵区工商联汇聚民企力量送温暖 14 家爱心企业情系绛南村“一老一小”》", link: "https://mp.weixin.qq.com/s/WkHCDfG83v5FBm9NViUvQw" },
      { title: "《综合交通运输标准化发展“十五五”规划》发布｜布局低空民用航空陆空协同标准体系（内含规划全文）", link: "https://mp.weixin.qq.com/s/jr66HU4NYx8NU8Zv1ieLKw" },
      { title: "《秦商“科创会客厅”启动 企业技术经理人激励办法发布》", link: "https://mp.weixin.qq.com/s/RHpI6FpEO4O7V3cpAlyK5A" },
      { title: "《陕西出台促消费行动方案 到 2027 年形成 3 个千亿级消费领域》", link: "https://mp.weixin.qq.com/s/Jydmmt-kAGl9J-P3nQ9a4Q" },
      { title: "《陕西“一院一中心”落地 聚焦关键技术攻关》", link: "https://mp.weixin.qq.com/s/Op9cfof7Ct3q9O_vb3E62A" },
      { title: "《西安市工商联召开商协会建设工作推进会暨培训会》", link: "https://mp.weixin.qq.com/s/DCY85L3hQNBzeKBnssJCAg" },
      { title: "《西安区域制度创新指数稳居内陆第一梯队 民营企业闯荡世界更有底气》", link: "https://mp.weixin.qq.com/s/N1KVbCaQzNBiEpuzFU2gHQ" },
      { title: "《排队潮背后，西安首店经济开启“新剧本”》", link: "https://mp.weixin.qq.com/s/GmXtuujsB-u5IRT3X20zkw" },
      { title: "《2026 泰国—陕西投资与合作论坛西安举办｜聚焦区域供应链与数字经济新机遇》", link: "https://mp.weixin.qq.com/s/Ul8L1CrUXE25y5OIED2puA" },
      { title: "《党建引领铸根基 民企同心建新功——西安市举办民营经济人士理想信念教育报告会》", link: "https://mp.weixin.qq.com/s/uuDg9je1CKyTMDvaZefQTw" },
      { title: "《陕西 11 个典型入选全国志愿服务“四个 100”优秀典型名单》", link: "https://mp.weixin.qq.com/s/CUfUOm-CCkPAELQP8a8m2A" },
      { title: "《陕西 750 万名注册志愿者以微光汇聚暖心力量》", link: "https://mp.weixin.qq.com/s/jnxMDStvfY5SdKLMS8FLjA" },
      { title: "《陕西省发展和改革委员会关于征集低空经济应用场景供给和需求清单的通知》", link: "https://mp.weixin.qq.com/s/6lBg16s_ZKwn-CdUnYsLjQ" },
      { title: "《陕西省工商联赴依文集团调研》", link: "https://mp.weixin.qq.com/s/iCc7aCBb4Hilxh2RcuAgxw" },
      { title: "《双平台落地西安培华学院 金融文化赋能工商产业添新载体》", link: "https://mp.weixin.qq.com/s/PWeUqpq-F2DByKAy5IJY_A" },
      { title: "《第 33 届中国杨凌农高会闭幕｜上合组织 27 国参展，签约投资总额 329.3 亿元》", link: "https://mp.weixin.qq.com/s/MgrCtDeFYcRPxQH-tBGytA" },
      { title: "《杨凌农高会推介大会举行 超百亿项目加速向“新”聚集》", link: "https://mp.weixin.qq.com/s/2t8MQZfFTXIGMUCtO9xl0A" },
      { title: "《榆林“榆商大讲堂”聚焦民企资本运作与风险防范》", link: "https://mp.weixin.qq.com/s/bjI9cwcDDAhE4ai6mka8Sw" }
    ]
  },
  interviews: [
    {
      title: "津玖羊（杨宗茂）采访提纲",
      type: "采访提纲",
      summary: "40 余问，分家族史（人物溯源）、产业感情、品牌规划三部分，覆盖童年成长、家族商贸、产业链、品牌特色、份额牧场、电商渠道、礼盒定制与餐饮品牌等。",
      cover: "images/works/interview-01.jpg",
      docKey: "jinjiuyang"
    },
    {
      title: "陕西渭南新易衡二手车市场采访提纲",
      type: "采访提纲",
      summary: "15 问，覆盖入行原因、业务范围、行业认知、品质体现、交易流程、信任建立、行业转型、政策影响、新能源布局与核心竞争力等。",
      cover: "images/works/interview-02.jpg",
      docKey: "xinyiheng"
    },
    {
      title: "AI / 影视创作公司采访提纲",
      type: "采访提纲",
      summary: "7 问，覆盖主营业务、定本投资外包模式、人才培养、历史题材与解说剧方向、AI 创作发展与人才涌入展望。",
      cover: "images/works/interview-03.jpg",
      docKey: "ai-film"
    }
  ],
  plans: [
    {
      title: "商业策划案 · 西安汉港新材料科技有限公司新媒体运营方案",
      type: "商业策划案撰写",
      summary: "围绕企业家个人 IP 打造的新媒体运营方案，涵盖行业与市场分析、品牌现状诊断、内容与账号策略、阶段目标及风险应对等章节。",
      cover: "images/works/plan-hangang.jpg",
      docKey: "plan-hangang",
      docLabel: "查看全文"
    },
    {
      title: "公众号推送 SOP · 宏观陕西推文编辑作业流程",
      type: "推送 SOP 撰写",
      summary: "公众号推文编辑标准化作业流程，明确所需工具材料、分步操作做法与完成判定，覆盖从新建图文到排版校对的全流程。",
      cover: "images/works/sop-macro.jpg",
      docKey: "sop-macro",
      coverTall: true,
      docLabel: "查看全文"
    }
  ]
};

const DIGITAL = [
  {
    title: "可交互数据新闻网页 · 就业地图",
    type: "交互网页 / 数据新闻",
    summary: "围绕毕业生队伍规模、就业地域分布的可交互数据新闻，含趋势折线、柱状图与关键数据卡片。",
    cover: "images/works/works-graduation.jpg",
    link: "https://shuke668.github.io/shuke/graduation.html",
    cta: "在线体验"
  },
  {
    title: "可交互知识讲解网页 · 信息茧房",
    type: "交互网页 / 知识可视化",
    summary: "信息广场、知识板块、算法过滤与回音室效应的可交互讲解页面。",
    cover: "images/works/works-cocoon.jpg",
    link: "https://shuke668.github.io/information-cocoon/",
    cta: "在线体验"
  }
];

const PHOTOS = [
  "images/photo/photo-01.jpg",
  "images/photo/photo-02.jpg",
  "images/photo/photo-03.jpg",
  "images/photo/photo-04.jpg",
  "images/photo/photo-05.jpg",
  "images/photo/photo-06.jpg",
  "images/photo/photo-07.jpg",
  "images/photo/photo-08.jpg",
  "images/photo/photo-09.jpg",
  "images/photo/photo-10.jpg",
  "images/photo/photo-11.jpg",
  "images/photo/photo-12.jpg"
];

const NAV_RAIL = [
  { id: "home", label: "← 作品总览", target: "#works" },
  { id: "campus", label: "01 校园产出作品", target: "#campus" },
  { id: "internship", label: "02 实习产出作品", target: "#internship" },
  { id: "photography", label: "03 个人摄影作品", target: "#photography" },
  { id: "digital", label: "04 数智作品", target: "#digital" }
];

const CRUMB_LABEL = {
  campus: "01 校园产出作品",
  internship: "02 实习产出作品",
  photography: "03 个人摄影作品",
  digital: "04 数智作品"
};
