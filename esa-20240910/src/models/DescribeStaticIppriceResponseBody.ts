// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeStaticIPPriceResponseBodyPriceModelRuleRuleList extends $dara.Model {
  name?: string;
  ruleDescId?: number;
  static names(): { [key: string]: string } {
    return {
      name: 'Name',
      ruleDescId: 'RuleDescId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      name: 'string',
      ruleDescId: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeStaticIPPriceResponseBodyPriceModelRule extends $dara.Model {
  ruleList?: DescribeStaticIPPriceResponseBodyPriceModelRuleRuleList[];
  static names(): { [key: string]: string } {
    return {
      ruleList: 'RuleList',
    };
  }

  static types(): { [key: string]: any } {
    return {
      ruleList: { 'type': 'array', 'itemType': DescribeStaticIPPriceResponseBodyPriceModelRuleRuleList },
    };
  }

  validate() {
    if(Array.isArray(this.ruleList)) {
      $dara.Model.validateArray(this.ruleList);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeStaticIPPriceResponseBodyPriceModel extends $dara.Model {
  /**
   * @remarks
   * The currency. Valid values:
   * 
   * - JPY: Japanese yen
   * 
   * - USD: US dollar
   * 
   * - CNY: Chinese yuan
   * 
   * @example
   * CNY
   */
  currency?: string;
  /**
   * @remarks
   * The discount amount of the order.
   * 
   * @example
   * 40
   */
  discountPrice?: number;
  /**
   * @remarks
   * The final price of the order, which is the actual transaction price.
   * 
   * @example
   * 60
   */
  price?: number;
  rule?: DescribeStaticIPPriceResponseBodyPriceModelRule;
  /**
   * @remarks
   * The original price of the order, which is equal to the actual transaction price plus the discount amount.
   * 
   * @example
   * 100
   */
  totalPrice?: number;
  static names(): { [key: string]: string } {
    return {
      currency: 'Currency',
      discountPrice: 'DiscountPrice',
      price: 'Price',
      rule: 'Rule',
      totalPrice: 'TotalPrice',
    };
  }

  static types(): { [key: string]: any } {
    return {
      currency: 'string',
      discountPrice: 'number',
      price: 'number',
      rule: DescribeStaticIPPriceResponseBodyPriceModelRule,
      totalPrice: 'number',
    };
  }

  validate() {
    if(this.rule && typeof (this.rule as any).validate === 'function') {
      (this.rule as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeStaticIPPriceResponseBody extends $dara.Model {
  /**
   * @remarks
   * The pricing information.
   */
  priceModel?: DescribeStaticIPPriceResponseBodyPriceModel;
  /**
   * @remarks
   * Id of the request
   * 
   * @example
   * EEEBE525-F576-1196-8DAF-2D70CA3F4D2F
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      priceModel: 'PriceModel',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      priceModel: DescribeStaticIPPriceResponseBodyPriceModel,
      requestId: 'string',
    };
  }

  validate() {
    if(this.priceModel && typeof (this.priceModel as any).validate === 'function') {
      (this.priceModel as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

