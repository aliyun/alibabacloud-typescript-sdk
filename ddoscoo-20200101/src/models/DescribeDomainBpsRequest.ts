// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeDomainBpsRequest extends $dara.Model {
  /**
   * @remarks
   * The domain name of the website.
   * > A traffic forwarding rule for websites must be configured for the domain name. You can call [DescribeDomains](https://help.aliyun.com/document_detail/91724.html) to query all domain names.
   * 
   * @example
   * www.example.com
   */
  domain?: string;
  /**
   * @remarks
   * The end time of the request data to query. The time is expressed as a UNIX timestamp in seconds.
   * 
   * > The time must be specified in whole minutes.
   * 
   * This parameter is required.
   * 
   * @example
   * 1722339300
   */
  endTime?: number;
  /**
   * @remarks
   * The time granularity of the queried data. Unit: seconds. Valid values: 300, 3600, and 86400. If the time range is less than 3 days, valid values are 300, 3600, and 86400. If the time range is 3 to 31 days, valid values are 3600 and 86400. If the time range is more than 31 days, the valid value is 86400. If this parameter is not specified or an unsupported value is specified, the default value is used.
   * 
   * This parameter is required.
   * 
   * @example
   * 600
   */
  interval?: number;
  /**
   * @remarks
   * The service region. Valid values:
   * - **cn**: the Chinese mainland.
   * - **cn-hongkong**: outside the Chinese mainland.
   * 
   * This parameter is required.
   * 
   * @example
   * cn
   */
  region?: string;
  /**
   * @remarks
   * The start time of the request data to query. The time is expressed as a UNIX timestamp in seconds.
   * 
   * > The time must be specified in whole minutes.
   * 
   * This parameter is required.
   * 
   * @example
   * 1719211800
   */
  startTime?: number;
  static names(): { [key: string]: string } {
    return {
      domain: 'Domain',
      endTime: 'EndTime',
      interval: 'Interval',
      region: 'Region',
      startTime: 'StartTime',
    };
  }

  static types(): { [key: string]: any } {
    return {
      domain: 'string',
      endTime: 'number',
      interval: 'number',
      region: 'string',
      startTime: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

