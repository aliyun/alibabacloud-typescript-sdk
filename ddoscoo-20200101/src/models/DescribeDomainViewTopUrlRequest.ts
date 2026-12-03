// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeDomainViewTopUrlRequest extends $dara.Model {
  /**
   * @remarks
   * The domain name of the website service.
   * 
   * > The domain name must have a website service forwarding rule configured. You can invoke [DescribeDomains](https://help.aliyun.com/document_detail/91724.html) to query all domain names that are added to Anti-DDoS Pro and Anti-DDoS Premium.
   * 
   * @example
   * www.aliyun.com
   */
  domain?: string;
  /**
   * @remarks
   * The end of the time range to query. Specify a UNIX timestamp. Unit: seconds.
   * > The value must be on the exact minute.
   * 
   * This parameter is required.
   * 
   * @example
   * 1583683200
   */
  endTime?: number;
  /**
   * @remarks
   * The step size for returning data, in seconds. This parameter specifies the interval at which a result is returned. The supported step size varies based on the query time range (determined by **StartTime** and **EndTime**). Recommended settings:
   * 
   * - Query time range of up to 1 hour: minimum step size of 60 seconds, maximum not exceeding the query time range.
   * - Query time range of more than 1 hour but up to 6 hours: minimum step size of 600 seconds, maximum not exceeding the query time range.
   * - Query time range of more than 6 hours but up to 24 hours: minimum step size of 1800 seconds, maximum not exceeding the query time range.
   * - Query time range of more than 24 hours but up to 7 days: minimum step size of 3600 seconds, maximum not exceeding the query time range.
   * - Query time range of more than 7 days but up to 15 days: minimum step size of 14400 seconds, maximum not exceeding the query time range.
   * - Query time range of more than 15 days: minimum step size of 43200 seconds, maximum not exceeding the query time range.
   * 
   * @example
   * 60
   */
  inerval?: number;
  /**
   * @remarks
   * The ID of the resource group to which the Anti-DDoS Pro or Anti-DDoS Premium instance belongs in Resource Management. This parameter is empty by default, which indicates that the instance belongs to the default resource group.
   * 
   * @example
   * default
   */
  resourceGroupId?: string;
  /**
   * @remarks
   * The beginning of the time range to query. Specify a UNIX timestamp. Unit: seconds.
   * > The value must be on the exact minute.
   * 
   * This parameter is required.
   * 
   * @example
   * 1582992000
   */
  startTime?: number;
  /**
   * @remarks
   * The number of URLs to return. Valid values: **1** to **100**.
   * 
   * This parameter is required.
   * 
   * @example
   * 5
   */
  top?: number;
  static names(): { [key: string]: string } {
    return {
      domain: 'Domain',
      endTime: 'EndTime',
      inerval: 'Inerval',
      resourceGroupId: 'ResourceGroupId',
      startTime: 'StartTime',
      top: 'Top',
    };
  }

  static types(): { [key: string]: any } {
    return {
      domain: 'string',
      endTime: 'number',
      inerval: 'number',
      resourceGroupId: 'string',
      startTime: 'number',
      top: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

