// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class PromotionInfo extends $dara.Model {
  /**
   * @remarks
   * The available discount amount.
   * 
   * @example
   * 20.0000
   */
  canPromFee?: string;
  /**
   * @remarks
   * Specifies whether the promotion is selected.
   */
  isSelected?: boolean;
  /**
   * @remarks
   * The promotion description.
   * 
   * @example
   * Sample coupon deduction of 20 CNY
   */
  promotionDesc?: string;
  /**
   * @remarks
   * The promotion name.
   * 
   * @example
   * Sample coupon
   */
  promotionName?: string;
  /**
   * @remarks
   * The promotion option code.
   * 
   * @example
   * youhui_quan
   */
  promotionOptionCode?: string;
  /**
   * @remarks
   * The promotion option number.
   * 
   * @example
   * 83600000001
   */
  promotionOptionNo?: string;
  /**
   * @remarks
   * Indicates whether the promotion is selected.
   */
  selected?: boolean;
  static names(): { [key: string]: string } {
    return {
      canPromFee: 'canPromFee',
      isSelected: 'isSelected',
      promotionDesc: 'promotionDesc',
      promotionName: 'promotionName',
      promotionOptionCode: 'promotionOptionCode',
      promotionOptionNo: 'promotionOptionNo',
      selected: 'selected',
    };
  }

  static types(): { [key: string]: any } {
    return {
      canPromFee: 'string',
      isSelected: 'boolean',
      promotionDesc: 'string',
      promotionName: 'string',
      promotionOptionCode: 'string',
      promotionOptionNo: 'string',
      selected: 'boolean',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

