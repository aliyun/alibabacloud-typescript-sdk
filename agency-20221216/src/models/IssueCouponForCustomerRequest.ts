// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class IssueCouponForCustomerRequest extends $dara.Model {
  /**
   * @remarks
   * The language parameter. Valid values:
   * - zh-CN: Chinese.
   * - en-US: English.
   * Default value: none.
   * 
   * @example
   * zh-CN
   */
  acceptLanguage?: string;
  /**
   * @remarks
   * The reason for applying for the coupon. Maximum length: 500 characters. Example: Apply for a coupon for customer XXX.
   * 
   * @example
   * Approve a coupon for customer XXX, who is XXXX
   */
  applicationReason?: string;
  /**
   * @remarks
   * The coupon template ID.
   * 
   * This parameter is required.
   * 
   * @example
   * 5075915
   */
  couponTemplateId?: number;
  /**
   * @remarks
   * Specifies whether to use the POC privilege quota. Valid values:
   * - true: Uses the POC privilege quota. If all submitted accounts are marked as approval-exempt, the current coupon application skips the approval process, and the POC privilege quota in your partner benefit package is deducted.
   * - false: Does not use the POC privilege quota. The POC coupon benefit quota remains unchanged regardless of the approval-exempt status of the submitted accounts. In this case, the application follows the standard coupon application approval process.
   * 
   * @example
   * true
   * 
   * @deprecated
   */
  isUseBenefit?: boolean;
  /**
   * @remarks
   * The list of UIDs, separated by commas (,). Example: 111,2222.
   * 
   * This parameter is required.
   * 
   * @example
   * 111,2222
   */
  uidlist?: string;
  static names(): { [key: string]: string } {
    return {
      acceptLanguage: 'AcceptLanguage',
      applicationReason: 'ApplicationReason',
      couponTemplateId: 'CouponTemplateId',
      isUseBenefit: 'IsUseBenefit',
      uidlist: 'Uidlist',
    };
  }

  static types(): { [key: string]: any } {
    return {
      acceptLanguage: 'string',
      applicationReason: 'string',
      couponTemplateId: 'number',
      isUseBenefit: 'boolean',
      uidlist: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

