// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateQuotaRequest extends $dara.Model {
  /**
   * @remarks
   * The billing method. Valid values: payasyougo (pay-as-you-go) and subscription (subscription).
   * 
   * This parameter is required.
   * 
   * @example
   * payasyougo
   */
  chargeType?: string;
  /**
   * @remarks
   * The commodity code. For example, on the Alibaba Cloud China site, the commodity code is odps for pay-as-you-go and odpsplus for subscription. On the Alibaba Cloud International site, the commodity code is odps_intl for pay-as-you-go and odpsplus_intl for subscription.
   * 
   * This parameter is required.
   * 
   * @example
   * odps
   */
  commodityCode?: string;
  /**
   * @remarks
   * The commodity specifications of the quota.
   * 
   * >Notice: 
   * 
   * - Required only when the billing method is subscription.
   * The minimum value for cu is 50.
   * ord_time supports month and year.
   * 
   * - commodityData cannot be modified after the quota is created. To modify the specifications, use the MaxCompute console.
   * 
   * @example
   * {"CU":50,"ord_time":"1:Month","autoRenew":false}
   */
  commodityData?: string;
  /**
   * @remarks
   * >Notice: Required only when the billing method is subscription.</notice>
   * 
   * @example
   * MyQuota
   */
  partNickName?: string;
  static names(): { [key: string]: string } {
    return {
      chargeType: 'chargeType',
      commodityCode: 'commodityCode',
      commodityData: 'commodityData',
      partNickName: 'partNickName',
    };
  }

  static types(): { [key: string]: any } {
    return {
      chargeType: 'string',
      commodityCode: 'string',
      commodityData: 'string',
      partNickName: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

