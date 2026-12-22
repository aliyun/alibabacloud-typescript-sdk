// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class Promotion extends $dara.Model {
  /**
   * @remarks
   * The product code.
   * 
   * @example
   * ecs
   */
  productCode?: string;
  /**
   * @remarks
   * The coupon description.
   * 
   * @example
   * 5 CNY coupon (valid until August 11, 2023)
   */
  promotionDesc?: string;
  /**
   * @remarks
   * The coupon name.
   * 
   * @example
   * 5 CNY coupon
   */
  promotionName?: string;
  /**
   * @remarks
   * The coupon code.
   * 
   * @example
   * youhui_quan
   */
  promotionOptionCode?: string;
  /**
   * @remarks
   * The coupon number.
   * 
   * This parameter is required.
   * 
   * @example
   * ABC123
   */
  promotionOptionNo?: string;
  static names(): { [key: string]: string } {
    return {
      productCode: 'ProductCode',
      promotionDesc: 'PromotionDesc',
      promotionName: 'PromotionName',
      promotionOptionCode: 'PromotionOptionCode',
      promotionOptionNo: 'PromotionOptionNo',
    };
  }

  static types(): { [key: string]: any } {
    return {
      productCode: 'string',
      promotionDesc: 'string',
      promotionName: 'string',
      promotionOptionCode: 'string',
      promotionOptionNo: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

