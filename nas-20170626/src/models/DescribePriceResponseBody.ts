// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribePriceResponseBodyPriceOrderOrderLinesOrderLinesModuleInstanceModuleInstance extends $dara.Model {
  discountFee?: number;
  finalUnitFee?: string;
  moduleCode?: string;
  moduleName?: string;
  originUnitFee?: string;
  payFee?: number;
  priceUnit?: string;
  totalProductFee?: number;
  static names(): { [key: string]: string } {
    return {
      discountFee: 'DiscountFee',
      finalUnitFee: 'FinalUnitFee',
      moduleCode: 'ModuleCode',
      moduleName: 'ModuleName',
      originUnitFee: 'OriginUnitFee',
      payFee: 'PayFee',
      priceUnit: 'PriceUnit',
      totalProductFee: 'TotalProductFee',
    };
  }

  static types(): { [key: string]: any } {
    return {
      discountFee: 'number',
      finalUnitFee: 'string',
      moduleCode: 'string',
      moduleName: 'string',
      originUnitFee: 'string',
      payFee: 'number',
      priceUnit: 'string',
      totalProductFee: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribePriceResponseBodyPriceOrderOrderLinesOrderLinesModuleInstance extends $dara.Model {
  moduleInstance?: DescribePriceResponseBodyPriceOrderOrderLinesOrderLinesModuleInstanceModuleInstance[];
  static names(): { [key: string]: string } {
    return {
      moduleInstance: 'ModuleInstance',
    };
  }

  static types(): { [key: string]: any } {
    return {
      moduleInstance: { 'type': 'array', 'itemType': DescribePriceResponseBodyPriceOrderOrderLinesOrderLinesModuleInstanceModuleInstance },
    };
  }

  validate() {
    if(Array.isArray(this.moduleInstance)) {
      $dara.Model.validateArray(this.moduleInstance);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribePriceResponseBodyPriceOrderOrderLinesOrderLines extends $dara.Model {
  chargeType?: string;
  commodityCode?: string;
  commodityName?: string;
  discountPrice?: number;
  moduleInstance?: DescribePriceResponseBodyPriceOrderOrderLinesOrderLinesModuleInstance;
  totalCostPrice?: number;
  totalPrice?: number;
  static names(): { [key: string]: string } {
    return {
      chargeType: 'ChargeType',
      commodityCode: 'CommodityCode',
      commodityName: 'CommodityName',
      discountPrice: 'DiscountPrice',
      moduleInstance: 'ModuleInstance',
      totalCostPrice: 'TotalCostPrice',
      totalPrice: 'TotalPrice',
    };
  }

  static types(): { [key: string]: any } {
    return {
      chargeType: 'string',
      commodityCode: 'string',
      commodityName: 'string',
      discountPrice: 'number',
      moduleInstance: DescribePriceResponseBodyPriceOrderOrderLinesOrderLinesModuleInstance,
      totalCostPrice: 'number',
      totalPrice: 'number',
    };
  }

  validate() {
    if(this.moduleInstance && typeof (this.moduleInstance as any).validate === 'function') {
      (this.moduleInstance as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribePriceResponseBodyPriceOrderOrderLines extends $dara.Model {
  orderLines?: DescribePriceResponseBodyPriceOrderOrderLinesOrderLines[];
  static names(): { [key: string]: string } {
    return {
      orderLines: 'OrderLines',
    };
  }

  static types(): { [key: string]: any } {
    return {
      orderLines: { 'type': 'array', 'itemType': DescribePriceResponseBodyPriceOrderOrderLinesOrderLines },
    };
  }

  validate() {
    if(Array.isArray(this.orderLines)) {
      $dara.Model.validateArray(this.orderLines);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribePriceResponseBodyPriceOrder extends $dara.Model {
  /**
   * @remarks
   * The currency unit. Valid values:
   * - CNY: Chinese Yuan.
   * - USD: US Dollar.
   * 
   * @example
   * CNY
   */
  currency?: string;
  orderLines?: DescribePriceResponseBodyPriceOrderOrderLines;
  static names(): { [key: string]: string } {
    return {
      currency: 'Currency',
      orderLines: 'OrderLines',
    };
  }

  static types(): { [key: string]: any } {
    return {
      currency: 'string',
      orderLines: DescribePriceResponseBodyPriceOrderOrderLines,
    };
  }

  validate() {
    if(this.orderLines && typeof (this.orderLines as any).validate === 'function') {
      (this.orderLines as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribePriceResponseBodyPriceRulesRules extends $dara.Model {
  name?: string;
  ruleDescId?: number;
  title?: string;
  static names(): { [key: string]: string } {
    return {
      name: 'Name',
      ruleDescId: 'RuleDescId',
      title: 'Title',
    };
  }

  static types(): { [key: string]: any } {
    return {
      name: 'string',
      ruleDescId: 'number',
      title: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribePriceResponseBodyPriceRules extends $dara.Model {
  rules?: DescribePriceResponseBodyPriceRulesRules[];
  static names(): { [key: string]: string } {
    return {
      rules: 'Rules',
    };
  }

  static types(): { [key: string]: any } {
    return {
      rules: { 'type': 'array', 'itemType': DescribePriceResponseBodyPriceRulesRules },
    };
  }

  validate() {
    if(Array.isArray(this.rules)) {
      $dara.Model.validateArray(this.rules);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribePriceResponseBodyPrice extends $dara.Model {
  /**
   * @remarks
   * The order pricing information.
   */
  order?: DescribePriceResponseBodyPriceOrder;
  rules?: DescribePriceResponseBodyPriceRules;
  static names(): { [key: string]: string } {
    return {
      order: 'Order',
      rules: 'Rules',
    };
  }

  static types(): { [key: string]: any } {
    return {
      order: DescribePriceResponseBodyPriceOrder,
      rules: DescribePriceResponseBodyPriceRules,
    };
  }

  validate() {
    if(this.order && typeof (this.order as any).validate === 'function') {
      (this.order as any).validate();
    }
    if(this.rules && typeof (this.rules as any).validate === 'function') {
      (this.rules as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribePriceResponseBody extends $dara.Model {
  /**
   * @remarks
   * The pricing information, including the order price, commodity details, and discount rules.
   */
  price?: DescribePriceResponseBodyPrice;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * D4E5F6A7-B8C9-0123-DEFA-234567890123
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      price: 'Price',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      price: DescribePriceResponseBodyPrice,
      requestId: 'string',
    };
  }

  validate() {
    if(this.price && typeof (this.price as any).validate === 'function') {
      (this.price as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

