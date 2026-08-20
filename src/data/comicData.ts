import { ComicPanelData, PresetIndustry } from '../types';

import panel1Img from '../assets/images/vat_comic_panel_1_1787235308959.jpg';
import panel2Img from '../assets/images/vat_comic_panel_2_1787235324200.jpg';
import panel3Img from '../assets/images/vat_comic_panel_3_1787235339121.jpg';
import panel4Img from '../assets/images/vat_comic_panel_4_1787235353440.jpg';
import panel5Img from '../assets/images/vat_comic_panel_5_1787235370304.jpg';

export const COMIC_PANELS: ComicPanelData[] = [
  {
    id: 1,
    stageName: '第一幕 · 原料起点',
    title: '棉花出田：税收接力棒的诞生',
    subtitle: '农夫老张 ➔ 纺纱厂王厂长',
    imageSrc: panel1Img,
    character: {
      name: '农夫老张',
      role: '原材料供应商',
      avatarEmoji: '🌾',
      quote: '“棉花卖了100块，多收的13块税我直接替国家收下交上去啦！”'
    },
    buyer: {
      name: '王厂长',
      role: '纺纱织布厂老板'
    },
    story: '在阳光明媚的棉花田，农夫老张辛苦采摘了优质原棉，以 100 元的价格（不含税）卖给纺纱厂。按照 13% 的增值税率，老张开具发票，额外收取 13 元销项税，总共收款 113 元。老张因为没有上游进项抵扣，便把这 13 元税款如数上缴税务局。',
    priceWithoutTax: 100,
    valueAdded: 100,
    taxRate: 13,
    outputTax: 13,
    inputTax: 0,
    taxPaidToGov: 13,
    totalPaidByBuyer: 113,
    taxBurdenOnMerchant: 0,
    insights: [
      '老张净收入依然是 100 元，13 元税款只是经他手代收代缴。',
      '王厂长支付的 113 元中，有 13 元被记作「进项税额」，这是一张合法的抵扣凭证！'
    ],
    speechBubbles: [
      { speaker: '农夫老张', text: '王厂长，棉花100元，加13%增值税共113元，发票给您！', position: 'left' },
      { speaker: '王厂长', text: '没问题！这13元是进项税，回头我找下一家抵扣去~', position: 'right' }
    ]
  },
  {
    id: 2,
    stageName: '第二幕 · 工业增值',
    title: '纺纱织布：神奇的进项抵扣',
    subtitle: '纺纱厂王厂长 ➔ 成衣厂李设计师',
    imageSrc: panel2Img,
    character: {
      name: '王厂长',
      role: '纺织加工厂老板',
      avatarEmoji: '🧵',
      quote: '“我把棉花织成布卖200元，上道垫的13块税全拿回来了，我只对增值部分交13块！”'
    },
    buyer: {
      name: '李设计师',
      role: '成衣制造厂厂长'
    },
    story: '王厂长开动织布机，将棉花纺成了高档布匹，以 200 元（不含税）卖给成衣厂，商品增值了 100 元。王厂长开票收取 26 元销项税（200 × 13%），成衣厂支付 226 元。王厂长申报纳税时，用销项税 26 元减去之前垫付的进项税 13 元，只向国库实缴 13 元！',
    priceWithoutTax: 200,
    valueAdded: 100,
    taxRate: 13,
    outputTax: 26,
    inputTax: 13,
    taxPaidToGov: 13,
    totalPaidByBuyer: 226,
    taxBurdenOnMerchant: 0,
    insights: [
      '王厂长收了成衣厂 26 元税，扣除之前垫给老张的 13 元，刚好把差额 13 元交国库。',
      '王厂长自身的增值税税负为 0！垫付的资金通过向后开票 100% 收回。'
    ],
    speechBubbles: [
      { speaker: '王厂长', text: '成衣厂李厂长，布料200元，销项税26元，共226元！', position: 'left' },
      { speaker: '李设计师', text: '收到！26元税票我收好，做成衣服卖给零售店时接着抵！', position: 'right' }
    ]
  },
  {
    id: 3,
    stageName: '第三幕 · 精工成衣',
    title: '设计成衣：税款接力继续下传',
    subtitle: '成衣厂李设计师 ➔ 潮牌店小陈',
    imageSrc: panel3Img,
    character: {
      name: '李设计师',
      role: '成衣制造设计师',
      avatarEmoji: '✂️',
      quote: '“夹克设计出炉批发300元，向零售店收39元税，抵扣前道26元后，我实缴13元！”'
    },
    buyer: {
      name: '小陈',
      role: '潮牌服饰店店长'
    },
    story: '李设计师经过巧妙剪裁与缝制，把布料制成了当季热销的潮流夹克，以 300 元（不含税）批发给服装店小陈（又增值 100 元）。李设计师向小陈开票收取 39 元销项税（300 × 13%），小陈付款 339 元。李设计师申报增值税：39元销项 - 26元进项 = 实缴 13 元。',
    priceWithoutTax: 300,
    valueAdded: 100,
    taxRate: 13,
    outputTax: 39,
    inputTax: 26,
    taxPaidToGov: 13,
    totalPaidByBuyer: 339,
    taxBurdenOnMerchant: 0,
    insights: [
      '李设计师不仅收回了之前付给王厂长的 26 元税款，还把新产生的税款转交给了下一棒。',
      '到目前为止，国库累计收到：13 + 13 + 13 = 39 元，全部由流通中的接力棒垫付。'
    ],
    speechBubbles: [
      { speaker: '李设计师', text: '小陈店长，这批夹克批发价300元，含税339元！', position: 'left' },
      { speaker: '小陈', text: '太好看了！39元税我记进项账上，上架卖给顾客！', position: 'right' }
    ]
  },
  {
    id: 4,
    stageName: '第四幕 · 终端零售',
    title: '潮店销售：终点站消费者登场',
    subtitle: '潮牌店小陈 ➔ 消费者小明',
    imageSrc: panel4Img,
    character: {
      name: '小陈',
      role: '精品服饰零售商',
      avatarEmoji: '🏬',
      quote: '“挂牌零售400元加税52元，小明结账452元。我抵扣39元后，实缴13元！”'
    },
    buyer: {
      name: '小明',
      role: '普通终端消费者'
    },
    story: '小陈把夹克陈列在最显眼的橱窗中，顾客小明一眼相中。零售不含税价 400 元，加上 13% 增值税 52 元，小明刷卡支付 452 元。小陈去税务局纳税：销项 52 元 - 进项 39 元 = 实缴 13 元。小陈垫付的 39 元进项税被小明一次性全部填平！',
    priceWithoutTax: 400,
    valueAdded: 100,
    taxRate: 13,
    outputTax: 52,
    inputTax: 39,
    taxPaidToGov: 13,
    totalPaidByBuyer: 452,
    taxBurdenOnMerchant: 0,
    insights: [
      '小陈实缴 13 元，自身税负依然为 0 元！',
      '关键转折：小明买衣服是自己穿，不是企业经营，无法向任何人开销项发票去抵扣！接力棒停在小明手里！'
    ],
    speechBubbles: [
      { speaker: '小陈', text: '小明同学，夹克400元加52元税，一共452元，刷卡还是扫码？', position: 'left' },
      { speaker: '小明', text: '滴~ 扫码支付452元！衣服真帅，包装带走！', position: 'right' }
    ]
  },
  {
    id: 5,
    stageName: '第五幕 · 终极大揭秘',
    title: '真相大白：谁才是真正的买单人？',
    subtitle: '增值税接力赛全景盘点',
    imageSrc: panel5Img,
    character: {
      name: '小明 & 税精灵',
      role: '终极税负承担者 & 经济学裁判',
      avatarEmoji: '👑',
      quote: '“原来农夫、工厂和老板们只是代收代缴的传球手，全链条 52 元税全是我一个人出的！”'
    },
    buyer: {
      name: '全社会终端消费者',
      role: '税收最终贡献者'
    },
    story: '税务局大盘点：农夫交了 13 元，织布厂交了 13 元，成衣厂交了 13 元，零售店交了 13 元，国库总共实收 52 元（恰好等于 400 × 13%）。但是！中间每一家企业通过「销项 - 进项」的抵扣链条，把税款全额转移给了下一家。最终这 52 元税款分毫不差全部出自小明的钱包！',
    priceWithoutTax: 400,
    valueAdded: 400,
    taxRate: 13,
    outputTax: 52,
    inputTax: 0,
    taxPaidToGov: 52,
    totalPaidByBuyer: 452,
    taxBurdenOnMerchant: 0,
    insights: [
      '国库总税收 = 13 + 13 + 13 + 13 = 52 元。',
      '企业实际承担税额 = 0 元（企业只是“法定纳税人”和代征代扣中介）。',
      '消费者实际承担税额 = 52 元（消费者是真正的“负税人”）。',
      '这就是增值税的本质：环环征税、环环抵扣、层层转嫁，终端终结！'
    ],
    speechBubbles: [
      { speaker: '全体商家', text: '谢谢小明！我们虽然跑了趟税务局，但一分钱税没多亏！', position: 'left' },
      { speaker: '小明', text: '原来买衣服不仅支持了实体经济，还为国家贡献了52元增值税！', position: 'right' }
    ]
  }
];

export const PRESET_INDUSTRIES: PresetIndustry[] = [
  {
    id: 'shirt',
    name: '一件时尚夹克',
    icon: '🧥',
    description: '从棉花原料 ➔ 纺织面料 ➔ 成衣制造 ➔ 专柜零售',
    taxRate: 13,
    stages: [
      { role: '棉农种植', action: '采摘原棉', cost: 0, price: 100 },
      { role: '纺纱织造', action: '纺线织布', cost: 100, price: 200 },
      { role: '服装剪裁', action: '缝制夹克', cost: 200, price: 300 },
      { role: '精品专卖', action: '橱窗零售', cost: 300, price: 400 }
    ]
  },
  {
    id: 'bread',
    name: '一块法式面包',
    icon: '🥖',
    description: '从小麦农田 ➔ 面粉加工 ➔ 烘焙制作 ➔ 咖啡馆零售',
    taxRate: 9,
    stages: [
      { role: '麦农耕种', action: '收割小麦', cost: 0, price: 5 },
      { role: '面粉磨坊', action: '磨制特等面粉', cost: 5, price: 10 },
      { role: '烘焙工坊', action: '发酵烤制面包', cost: 10, price: 20 },
      { role: '咖啡面包店', action: '包装售卖给顾客', cost: 20, price: 30 }
    ]
  },
  {
    id: 'phone',
    name: '一台智能手机',
    icon: '📱',
    description: '从芯片硅料 ➔ 零组件制造 ➔ 整机组装 ➔ 数码专卖店',
    taxRate: 13,
    stages: [
      { role: '硅晶提炼', action: '制造高纯晶圆', cost: 0, price: 500 },
      { role: '精密元件', action: '生产芯片与屏幕', cost: 500, price: 1500 },
      { role: '整机制造', action: '组装智能手机', cost: 1500, price: 2500 },
      { role: '数码旗舰店', action: '专柜零售销售', cost: 2500, price: 4000 }
    ]
  },
  {
    id: 'coffee',
    name: '一杯现磨咖啡',
    icon: '☕',
    description: '从咖啡庄园 ➔ 烘焙工坊 ➔ 浓缩萃取 ➔ 顾客品尝',
    taxRate: 6,
    stages: [
      { role: '咖啡庄园', action: '采摘咖啡鲜果', cost: 0, price: 4 },
      { role: '精选烘焙', action: '烘焙熟豆拼配', cost: 4, price: 10 },
      { role: '冷链分销', action: '配送至门店', cost: 10, price: 16 },
      { role: '精品咖啡吧', action: '现磨现萃零售', cost: 16, price: 28 }
    ]
  }
];

export const CORE_PRINCIPLES = [
  {
    title: '什么是“纳税人”与“负税人”的区别？',
    summary: '法律上的交税人 ≠ 真正掏钱的买单人',
    content: '在增值税制度中，企业是“法定纳税人”（负责把税款计算、申报并代缴至国库），而消费者是“实际负税人”（税款已经被隐藏并打包进最终销售价中，由消费者的消费行为全额承担）。'
  },
  {
    title: '为什么叫“增值”税？而不是营业税？',
    summary: '只对“多做出来的价值”征税，彻底消除了重复征税',
    content: '过去传统的全额营业税每转手一次就对总金额征一次税，造成严重的“税上加税”。增值税采用「销项税 - 进项税」的环环抵扣机制，每个环节只对本阶段新增的价值（增值额）缴税。'
  },
  {
    title: '为什么企业热衷于索要“增值税发票”？',
    summary: '发票就是真金白银的“抵扣券”',
    content: '因为企业每拿到一张合规的进项发票，就可以在卖出商品缴纳销项税时，全额抵减应缴税款。如果没有进项发票，企业就得为上游环节的税额自掏腰包补齐。'
  },
  {
    title: '为什么中国大部分消费小票上看不到税额？',
    summary: '“价税合一” vs “价税分离”',
    content: '我国在零售端通常采用“价税合计”标价（如标价 113 元即代表 100 元商品 + 13 元增值税），方便普通大众直接结算。欧美部分国家（如美国部分消费税）采用“价税分离”标价，结账时再另加税款。无论哪种形式，消费者都实实在在地承担了税负。'
  }
];
