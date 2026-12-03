// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeDomainTopRefererRequest extends $dara.Model {
  /**
   * @remarks
   * The domain name of the website service.
   * > The domain name must be configured with a traffic forwarding rule for the website service. You can call the [DescribeDomains](https://help.aliyun.com/document_detail/91724.html) operation to query all domain names.
   * 
   * @example
   * example.aliyundoc.com
   */
  domain?: string;
  /**
   * @remarks
   * The end time of the query. The value is a UNIX timestamp in seconds.
   * > The time must be accurate to the minute.
   * 
   * This parameter is required.
   * 
   * @example
   * 1721561100
   */
  endTime?: number;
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
   * - **block**: statistics on blocked access sources
   * - **visit**: statistics on normal access sources
   * 
   * @example
   * block
   */
  queryType?: string;
  /**
   * @remarks
   * The service region. Valid values:
   * - **cn**: the Chinese mainland
   * - **cn-hongkong**: outside the Chinese mainland
   * 
   * This parameter is required.
   * 
   * @example
   * cn
   */
  region?: string;
  /**
   * @remarks
   * The start time of the query. The value is a UNIX timestamp in seconds.
   * > The time must be accurate to the minute.
   * 
   * This parameter is required.
   * 
   * @example
   * 1701991920
   */
  startTime?: number;
  static names(): { [key: string]: string } {
    return {
      domain: 'Domain',
      endTime: 'EndTime',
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

