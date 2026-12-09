// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ModifyDBClusterPayTypeRequest extends $dara.Model {
  /**
   * @remarks
   * The cluster ID.
   * 
   * This parameter is required.
   * 
   * @example
   * am-bp11q28kvl688****
   */
  dbClusterId?: string;
  /**
   * @remarks
   * The billing method. Valid values:
   * - **Postpaid**: pay-as-you-go.
   * - **Prepaid**: subscription.
   * 
   * This parameter is required.
   * 
   * @example
   * Prepaid
   */
  payType?: string;
  /**
   * @remarks
   * Specifies the billing cycle of a subscription cluster. Valid values:
   * - **Year**: yearly.
   * - **Month**: monthly.
   * 
   * > This parameter is required when PayType is set to Prepaid.
   * 
   * @example
   * Year
   */
  period?: string;
  /**
   * @remarks
   * The region ID.
   * > You can call the [DescribeRegions](https://help.aliyun.com/document_detail/143074.html) operation to query the region ID.
   * 
   * @example
   * cn-hangzhou
   */
  regionId?: string;
  /**
   * @remarks
   * The subscription duration for a subscription cluster. Valid values:
   * 
   * - When Period is set to Year, valid values are 1, 2, 3, and 5.
   * - When Period is set to Month, valid values are 1 to 11.
   * 
   * > - This parameter is required when PayType is set to Prepaid.
   * > - A longer subscription duration provides a greater discount. Purchasing a one-year subscription is more cost-effective than purchasing a 10-month or 11-month subscription.
   * 
   * @example
   * 1
   */
  usedTime?: string;
  static names(): { [key: string]: string } {
    return {
      dbClusterId: 'DbClusterId',
      payType: 'PayType',
      period: 'Period',
      regionId: 'RegionId',
      usedTime: 'UsedTime',
    };
  }

  static types(): { [key: string]: any } {
    return {
      dbClusterId: 'string',
      payType: 'string',
      period: 'string',
      regionId: 'string',
      usedTime: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

