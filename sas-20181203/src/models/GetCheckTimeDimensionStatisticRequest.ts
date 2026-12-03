// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetCheckTimeDimensionStatisticRequest extends $dara.Model {
  /**
   * @remarks
   * The end time in UNIX timestamp format.
   * 
   * @example
   * 1672285044000
   */
  endTimeStamp?: number;
  /**
   * @remarks
   * The ID of the Alibaba Cloud account to which the member accounts in the resource folder belong.
   * > You can invoke the [DescribeMonitorAccounts](~~DescribeMonitorAccounts~~) operation to obtain this parameter.
   * 
   * @example
   * 1234567890123456
   */
  resourceDirectoryAccountId?: number;
  /**
   * @remarks
   * The start time in UNIX timestamp format.
   * 
   * @example
   * 1672385044000
   */
  startTimeStamp?: number;
  /**
   * @remarks
   * The data statistics type. Valid values:
   * - **CheckPassRate**: The pass rate of check items.
   * - **AssetPassRate**: The pass rate of assets.
   * 
   * @example
   * AssetPassRate
   */
  statisticType?: string;
  /**
   * @remarks
   * The list of cloud providers.
   */
  vendors?: string[];
  static names(): { [key: string]: string } {
    return {
      endTimeStamp: 'EndTimeStamp',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
      startTimeStamp: 'StartTimeStamp',
      statisticType: 'StatisticType',
      vendors: 'Vendors',
    };
  }

  static types(): { [key: string]: any } {
    return {
      endTimeStamp: 'number',
      resourceDirectoryAccountId: 'number',
      startTimeStamp: 'number',
      statisticType: 'string',
      vendors: { 'type': 'array', 'itemType': 'string' },
    };
  }

  validate() {
    if(Array.isArray(this.vendors)) {
      $dara.Model.validateArray(this.vendors);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

