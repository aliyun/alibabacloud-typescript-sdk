// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetDataTrendRequest extends $dara.Model {
  /**
   * @remarks
   * The security data type. Valid values:
   * - **HC_NEW**: the number of new baseline risks
   * - **HC_OPERATE**: the number of handled baseline risks
   * - **VUL_NEW**: the number of new vulnerability risks
   * - **VUL_OPERATE**: the number of handled vulnerability risks
   * - **SUSP_NEW**: the number of new alerts
   * - **SUSP_OPERATE**: the number of handled alerts
   * 
   * > You can specify multiple values separated by commas (,). Example: HC_NEW,VUL_NEW.
   * 
   * This parameter is required.
   * 
   * @example
   * HC_NEW,HC_OPERATE
   */
  bizTypes?: string;
  /**
   * @remarks
   * The end timestamp of the query. Unit: milliseconds.
   * 
   * > The value of StartTimestamp must be earlier than the value of EndTimestamp. Otherwise, the API returns HTTP 400 and the error code -101.
   * 
   * This parameter is required.
   * 
   * @example
   * 1721923200000
   */
  endTimestamp?: number;
  /**
   * @remarks
   * The interval for querying data. Unit: milliseconds.
   * 
   * > The minimum value is 1000. A maximum of 100 data points are returned. Excess data points are not returned.
   * 
   * This parameter is required.
   * 
   * @example
   * 86400000
   */
  interval?: number;
  /**
   * @remarks
   * The Alibaba Cloud account ID of member accounts in the resource folder.
   * > You can invoke the [DescribeMonitorAccounts](~~DescribeMonitorAccounts~~) operation to obtain this parameter.
   * 
   * @example
   * 127608589417****
   */
  resourceDirectoryAccountId?: number;
  /**
   * @remarks
   * The start timestamp of the query. Unit: milliseconds.
   * 
   * This parameter is required.
   * 
   * @example
   * 1687334501000
   */
  startTimestamp?: number;
  static names(): { [key: string]: string } {
    return {
      bizTypes: 'BizTypes',
      endTimestamp: 'EndTimestamp',
      interval: 'Interval',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
      startTimestamp: 'StartTimestamp',
    };
  }

  static types(): { [key: string]: any } {
    return {
      bizTypes: 'string',
      endTimestamp: 'number',
      interval: 'number',
      resourceDirectoryAccountId: 'number',
      startTimestamp: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

