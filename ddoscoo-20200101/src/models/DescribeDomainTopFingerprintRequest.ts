// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeDomainTopFingerprintRequest extends $dara.Model {
  /**
   * @remarks
   * The domain name of the website service.
   * > The domain name must have a traffic forwarding rule configured for the website service. You can call the [DescribeDomains](https://help.aliyun.com/document_detail/91724.html) operation to query all domain names.
   * 
   * @example
   * example.aliyundoc.com
   */
  domain?: string;
  /**
   * @remarks
   * The end time of the query. The time is in the UNIX timestamp format. Unit: seconds.
   * > The time must be an exact minute.
   * 
   * This parameter is required.
   * 
   * @example
   * 1723552200
   */
  endTime?: number;
  /**
   * @remarks
   * The step size of the returned data. Unit: seconds. This parameter specifies the interval at which a result is returned.
   * 
   * This parameter is required.
   * 
   * @example
   * 60
   */
  interval?: number;
  /**
   * @remarks
   * The number of entries to return.
   * 
   * This parameter is required.
   * 
   * @example
   * 10
   */
  limit?: number;
  /**
   * @remarks
   * The source of the queried data. Valid values:
   * - **block**: statistics on blocked access sources.
   * - **visit**: statistics on normal access sources.
   * 
   * @example
   * block
   */
  queryType?: string;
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
   * The start time of the query. The time is in the UNIX timestamp format. Unit: seconds.
   * > The time must be an exact minute.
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
      limit: 'Limit',
      queryType: 'QueryType',
      region: 'Region',
      startTime: 'StartTime',
    };
  }

  static types(): { [key: string]: any } {
    return {
      domain: 'string',
      endTime: 'number',
      interval: 'number',
      limit: 'number',
      queryType: 'string',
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

