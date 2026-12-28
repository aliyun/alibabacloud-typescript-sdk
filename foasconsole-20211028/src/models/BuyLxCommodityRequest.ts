// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class BuyLxCommodityRequestBuyLxCommodityRequest extends $dara.Model {
  /**
   * @remarks
   * The commodity name.
   * 
   * @example
   * RESOURCE_UDR
   */
  commodityName?: string;
  /**
   * @remarks
   * The purchase quantity.
   * 
   * This parameter is required.
   * 
   * @example
   * 1
   */
  commodityNum?: number;
  /**
   * @remarks
   * The commodity specifications.
   * 
   * @example
   * 1
   */
  commoditySpec?: string;
  /**
   * @remarks
   * The commodity type.
   * 
   * @example
   * sc_flinkserverlessudr_dp_cn_20230331141844_0883
   */
  commodityType?: string;
  /**
   * @remarks
   * The number of cycles.
   * 
   * @example
   * 1
   */
  duration?: number;
  /**
   * @remarks
   * The billing cycle.
   * 
   * @example
   * Month
   */
  pricingCycle?: string;
  static names(): { [key: string]: string } {
    return {
      commodityName: 'CommodityName',
      commodityNum: 'CommodityNum',
      commoditySpec: 'CommoditySpec',
      commodityType: 'CommodityType',
      duration: 'Duration',
      pricingCycle: 'PricingCycle',
    };
  }

  static types(): { [key: string]: any } {
    return {
      commodityName: 'string',
      commodityNum: 'number',
      commoditySpec: 'string',
      commodityType: 'string',
      duration: 'number',
      pricingCycle: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class BuyLxCommodityRequest extends $dara.Model {
  /**
   * @remarks
   * The request parameters for purchasing Lingxiao resources.
   */
  buyLxCommodityRequest?: BuyLxCommodityRequestBuyLxCommodityRequest;
  static names(): { [key: string]: string } {
    return {
      buyLxCommodityRequest: 'BuyLxCommodityRequest',
    };
  }

  static types(): { [key: string]: any } {
    return {
      buyLxCommodityRequest: BuyLxCommodityRequestBuyLxCommodityRequest,
    };
  }

  validate() {
    if(this.buyLxCommodityRequest && typeof (this.buyLxCommodityRequest as any).validate === 'function') {
      (this.buyLxCommodityRequest as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

