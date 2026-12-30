// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { PromotionInfo } from "./PromotionInfo";


export class PriceInfoMaxPriceModules extends $dara.Model {
  /**
   * @example
   * 17.0144
   */
  originalAmount?: string;
  /**
   * @example
   * compute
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

export class PriceInfoPriceModules extends $dara.Model {
  originalAmount?: string;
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
  amount?: string;
  name?: string;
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
  currency?: string;
  discountAmount?: string;
  /**
   * @example
   * 52
   */
  maxCu?: number;
  /**
   * @example
   * 0.0000
   */
  maxDiscountAmount?: string;
  /**
   * @example
   * 17.0144
   */
  maxOriginalAmount?: string;
  maxPriceModules?: PriceInfoMaxPriceModules[];
  /**
   * @example
   * 0.0000
   */
  maxTaxAmount?: string;
  /**
   * @example
   * 17.0144
   */
  maxTradeAmount?: string;
  /**
   * @example
   * 24
   */
  minCu?: number;
  optionalPromotions?: PromotionInfo[];
  originalAmount?: string;
  priceModules?: PriceInfoPriceModules[];
  /**
   * @remarks
   * 自动询价返回 UPGRADE、DOWNGRADE、MIXED、EQUAL_PRICE 或 NO_CHANGE。混合升降需拆分提交。
   * 
   * @example
   * UPGRADE
   */
  resizeDirection?: string;
  /**
   * @remarks
   * 按组件或计费项返回方向，例如 query 表示 Query Node。
   * 
   * @example
   * {"query":"UPGRADE"}
   */
  resizeItems?: { [key: string]: string };
  /**
   * @remarks
   * 仅在自动询价可提交时返回。提交相同变配方案时传给 UpdateInstance。
   * 
   * @example
   * 68ae2188-35ca-44a5-8a08-1caecf789d31
   */
  resizePreviewId?: string;
  rules?: PriceInfoRules[];
  taxAmount?: string;
  tradeAmount?: string;
  static names(): { [key: string]: string } {
    return {
      currency: 'currency',
      discountAmount: 'discountAmount',
      maxCu: 'maxCu',
      maxDiscountAmount: 'maxDiscountAmount',
      maxOriginalAmount: 'maxOriginalAmount',
      maxPriceModules: 'maxPriceModules',
      maxTaxAmount: 'maxTaxAmount',
      maxTradeAmount: 'maxTradeAmount',
      minCu: 'minCu',
      optionalPromotions: 'optionalPromotions',
      originalAmount: 'originalAmount',
      priceModules: 'priceModules',
      resizeDirection: 'resizeDirection',
      resizeItems: 'resizeItems',
      resizePreviewId: 'resizePreviewId',
      rules: 'rules',
      taxAmount: 'taxAmount',
      tradeAmount: 'tradeAmount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      currency: 'string',
      discountAmount: 'string',
      maxCu: 'number',
      maxDiscountAmount: 'string',
      maxOriginalAmount: 'string',
      maxPriceModules: { 'type': 'array', 'itemType': PriceInfoMaxPriceModules },
      maxTaxAmount: 'string',
      maxTradeAmount: 'string',
      minCu: 'number',
      optionalPromotions: { 'type': 'array', 'itemType': PromotionInfo },
      originalAmount: 'string',
      priceModules: { 'type': 'array', 'itemType': PriceInfoPriceModules },
      resizeDirection: 'string',
      resizeItems: { 'type': 'map', 'keyType': 'string', 'valueType': 'string' },
      resizePreviewId: 'string',
      rules: { 'type': 'array', 'itemType': PriceInfoRules },
      taxAmount: 'string',
      tradeAmount: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.maxPriceModules)) {
      $dara.Model.validateArray(this.maxPriceModules);
    }
    if(Array.isArray(this.optionalPromotions)) {
      $dara.Model.validateArray(this.optionalPromotions);
    }
    if(Array.isArray(this.priceModules)) {
      $dara.Model.validateArray(this.priceModules);
    }
    if(this.resizeItems) {
      $dara.Model.validateMap(this.resizeItems);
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

