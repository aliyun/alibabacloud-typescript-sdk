// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { PromotionInfo } from "./PromotionInfo";


export class PriceInfoPriceModules extends $dara.Model {
  /**
   * @remarks
   * The original amount of the module.
   * 
   * @example
   * 100.0000
   */
  originalAmount?: string;
  /**
   * @remarks
   * The type of the pricing module.
   * 
   * @example
   * worker
   */
  type?: string;
  static names(): { [key: string]: string } {
    return {
      originalAmount: 'originalAmount',
      type: 'type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      originalAmount: 'string',
      type: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class PriceInfoRules extends $dara.Model {
  /**
   * @remarks
   * The discount amount for the rule.
   * 
   * @example
   * 20.0000
   */
  amount?: string;
  /**
   * @remarks
   * The name of the discount rule.
   * 
   * @example
   * Sample discount rule
   */
  name?: string;
  /**
   * @remarks
   * The ID of the discount rule.
   * 
   * @example
   * 100001
   */
  ruleId?: string;
  static names(): { [key: string]: string } {
    return {
      amount: 'amount',
      name: 'name',
      ruleId: 'ruleId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      amount: 'string',
      name: 'string',
      ruleId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class PriceInfo extends $dara.Model {
  /**
   * @remarks
   * The currency of the price.
   * 
   * @example
   * CNY
   */
  currency?: string;
  /**
   * @remarks
   * The discount amount.
   * 
   * @example
   * 20.0000
   */
  discountAmount?: string;
  /**
   * @remarks
   * The list of optional promotions.
   */
  optionalPromotions?: PromotionInfo[];
  /**
   * @remarks
   * The original amount.
   * 
   * @example
   * 100.0000
   */
  originalAmount?: string;
  /**
   * @remarks
   * The pricing details by module.
   */
  priceModules?: PriceInfoPriceModules[];
  /**
   * @remarks
   * The list of discount rules.
   */
  rules?: PriceInfoRules[];
  /**
   * @remarks
   * The tax amount.
   * 
   * @example
   * 0.0000
   */
  taxAmount?: string;
  /**
   * @remarks
   * The final transaction amount.
   * 
   * @example
   * 80.0000
   */
  tradeAmount?: string;
  static names(): { [key: string]: string } {
    return {
      currency: 'currency',
      discountAmount: 'discountAmount',
      optionalPromotions: 'optionalPromotions',
      originalAmount: 'originalAmount',
      priceModules: 'priceModules',
      rules: 'rules',
      taxAmount: 'taxAmount',
      tradeAmount: 'tradeAmount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      currency: 'string',
      discountAmount: 'string',
      optionalPromotions: { 'type': 'array', 'itemType': PromotionInfo },
      originalAmount: 'string',
      priceModules: { 'type': 'array', 'itemType': PriceInfoPriceModules },
      rules: { 'type': 'array', 'itemType': PriceInfoRules },
      taxAmount: 'string',
      tradeAmount: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.optionalPromotions)) {
      $dara.Model.validateArray(this.optionalPromotions);
    }
    if(Array.isArray(this.priceModules)) {
      $dara.Model.validateArray(this.priceModules);
    }
    if(Array.isArray(this.rules)) {
      $dara.Model.validateArray(this.rules);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

