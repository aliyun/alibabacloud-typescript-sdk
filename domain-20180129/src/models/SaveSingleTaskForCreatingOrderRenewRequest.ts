// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class SaveSingleTaskForCreatingOrderRenewRequest extends $dara.Model {
  /**
   * @remarks
   * The voucher number.
   * 
   * @example
   * 123123
   */
  couponNo?: string;
  /**
   * @remarks
   * The current expiration time of the domain name. The value is the number of milliseconds between 00:00:00 UTC on January 1, 1970 and the current expiration time of the domain name.
   * 
   * This parameter is required.
   * 
   * @example
   * 1522080000000
   */
  currentExpirationDate?: number;
  /**
   * @remarks
   * The domain name to be renewed.
   * 
   * This parameter is required.
   * 
   * @example
   * example.com
   */
  domainName?: string;
  /**
   * @remarks
   * The language of the error message returned by the API operation. Valid values:
   * - **zh**: Chinese.
   * - **en**: English.
   * 
   * Default value: **en**.
   * 
   * @example
   * en
   */
  lang?: string;
  /**
   * @remarks
   * Specifies whether to allow the renewal of premium domain names.
   */
  permitPremiumRenew?: boolean;
  /**
   * @remarks
   * The coupon number.
   * 
   * @example
   * 123132
   */
  promotionNo?: string;
  /**
   * @remarks
   * The renewal period in years. Valid values: **1** to **10**.
   * 
   * This parameter is required.
   * 
   * @example
   * 1
   */
  subscriptionDuration?: number;
  /**
   * @remarks
   * Specifies whether to use a voucher. Valid values:
   * 
   * - **false**: No.
   * - **true**: Yes.
   * 
   * @example
   * false
   */
  useCoupon?: boolean;
  /**
   * @remarks
   * Specifies whether to use a coupon. Valid values:
   * 
   * - **false**: No.
   * - **true**: Yes.
   * 
   * @example
   * false
   */
  usePromotion?: boolean;
  /**
   * @remarks
   * The IP address of the user. You can set this parameter to **127.0.0.1**.
   * 
   * @example
   * 127.0.0.1
   */
  userClientIp?: string;
  static names(): { [key: string]: string } {
    return {
      couponNo: 'CouponNo',
      currentExpirationDate: 'CurrentExpirationDate',
      domainName: 'DomainName',
      lang: 'Lang',
      permitPremiumRenew: 'PermitPremiumRenew',
      promotionNo: 'PromotionNo',
      subscriptionDuration: 'SubscriptionDuration',
      useCoupon: 'UseCoupon',
      usePromotion: 'UsePromotion',
      userClientIp: 'UserClientIp',
    };
  }

  static types(): { [key: string]: any } {
    return {
      couponNo: 'string',
      currentExpirationDate: 'number',
      domainName: 'string',
      lang: 'string',
      permitPremiumRenew: 'boolean',
      promotionNo: 'string',
      subscriptionDuration: 'number',
      useCoupon: 'boolean',
      usePromotion: 'boolean',
      userClientIp: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

