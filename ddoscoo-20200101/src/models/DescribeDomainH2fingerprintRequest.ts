// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeDomainH2FingerprintRequest extends $dara.Model {
  /**
   * @remarks
   * The domain name of the website service.
   * 
   * > You can invoke [DescribeDomains](https://help.aliyun.com/document_detail/91724.html) to query the domain names of all website services that are added to Anti-DDoS Pro and Anti-DDoS Premium.
   * 
   * @example
   * example.aliyundoc.com
   */
  domain?: string;
  /**
   * @remarks
   * The end time of the query. The value is a UNIX timestamp. Unit: seconds.
   * > The time must be specified in whole minutes.
   * 
   * @example
   * 1726318200
   */
  endTime?: number;
  /**
   * @remarks
   * The number of entries to return.
   * 
   * This parameter is required.
   * 
   * @example
   * 20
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
   * The start time of the query. The value is a UNIX timestamp. Unit: seconds.
   * > The time must be specified in whole minutes.
   * 
   * This parameter is required.
   * 
   * @example
   * 1716435180
   */
  startTime?: number;
  static names(): { [key: string]: string } {
    return {
      domain: 'Domain',
      endTime: 'EndTime',
      limit: 'Limit',
      queryType: 'QueryType',
      startTime: 'StartTime',
    };
  }

  static types(): { [key: string]: any } {
    return {
      domain: 'string',
      endTime: 'number',
      limit: 'number',
      queryType: 'string',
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

