// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeHoneyPotSuspStatisticsRequest extends $dara.Model {
  /**
   * @remarks
   * Specifies the source of the request. Set the value to **honeypot**.
   * 
   * This parameter is required.
   * 
   * @example
   * honeypot
   */
  from?: string;
  /**
   * @remarks
   * Specifies the language of the request and response. Default value: **zh**. Valid values:
   * - **zh**: Chinese
   * - **en**: English
   * 
   * @example
   * zh
   */
  lang?: string;
  /**
   * @remarks
   * The ID of the member account in the resource directory. The member account is an Alibaba Cloud account.
   * > You can call the [DescribeMonitorAccounts](~~DescribeMonitorAccounts~~) operation to obtain the value of this parameter.
   * 
   * @example
   * 127608589417****
   */
  resourceDirectoryAccountId?: number;
  /**
   * @remarks
   * Specifies the time range of the data to query. Unit: days.
   * 
   * This parameter is required.
   * 
   * @example
   * 30
   */
  statisticsDays?: number;
  /**
   * @remarks
   * Specifies the asset type to query. Valid values:
   * - **vpcInstanceId**: VPC-connected instance
   * - **uuid**: server
   * 
   * This parameter is required.
   * 
   * @example
   * vpcInstanceId
   */
  statisticsKeyType?: string;
  static names(): { [key: string]: string } {
    return {
      from: 'From',
      lang: 'Lang',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
      statisticsDays: 'StatisticsDays',
      statisticsKeyType: 'StatisticsKeyType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      from: 'string',
      lang: 'string',
      resourceDirectoryAccountId: 'number',
      statisticsDays: 'number',
      statisticsKeyType: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

