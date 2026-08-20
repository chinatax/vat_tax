export interface ComicPanelData {
  id: number;
  stageName: string;
  title: string;
  subtitle: string;
  imageSrc: string;
  character: {
    name: string;
    role: string;
    avatarEmoji: string;
    quote: string;
  };
  buyer: {
    name: string;
    role: string;
  };
  story: string;
  priceWithoutTax: number;
  valueAdded: number;
  taxRate: number;
  outputTax: number; // 销项税
  inputTax: number;  // 进项税
  taxPaidToGov: number; // 实缴税额 = 销项 - 进项
  totalPaidByBuyer: number; // 买方支付含税价
  taxBurdenOnMerchant: number; // 商家自身净税负 = 0
  insights: string[];
  speechBubbles: {
    speaker: string;
    text: string;
    position: 'left' | 'right' | 'top' | 'bottom';
  }[];
}

export interface PresetIndustry {
  id: string;
  name: string;
  icon: string;
  description: string;
  taxRate: number;
  stages: {
    role: string;
    action: string;
    cost: number;
    price: number;
  }[];
}
