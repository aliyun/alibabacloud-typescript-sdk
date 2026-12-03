// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeDomainStatusCodeListRequest extends $dara.Model {
  /**
   * @remarks
   * The domain name of the website service.
   * 
   * > You can invoke [DescribeDomains](https://help.aliyun.com/document_detail/91724.html) to query the domain names of all website services that are added to Anti-DDoS Pro or Anti-DDoS Premium.
   * 
   * @example
   * www.example.com
   */
  domain?: string;
  /**
   * @remarks
   * The end of the time range to query. Specify a UNIX timestamp. Unit: seconds.
   * > The value must be on the exact minute.
   * 
   * @example
   * 1583683200
   */
  endTime?: number;
  /**
   * @remarks
   * The time interval between consecutive data entries returned. Unit: seconds. This parameter specifies how frequently a query result is returned.
   * 
   * This parameter is required.
   * 
   * @example
   * 1000
   */
  interval?: number;
  /**
   * @remarks
   * The source of the query data. Valid values:
   * - **gf**: Anti-DDoS Pro or Anti-DDoS Premium response data.
   * - **upstream**: origin server response data.
   * 
   * This parameter is required.
   * 
   * @example
   * upstream
   */
  queryType?: string;
  /**
   * @remarks
   * The ID of the resource group to which the Anti-DDoS Pro or Anti-DDoS Premium instance belongs in Resource Management. By default, this parameter is empty, which indicates that the instance belongs to the default resource group.
   * 
   * For more information about resource groups, refer to [Create a resource group](https://help.aliyun.com/document_detail/94485.html).
   * 
   * @example
   * rg-acfm2pz25js****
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
  static names(): { [key: string]: string } {
    return {
      domain: 'Domain',
      endTime: 'EndTime',
      interval: 'Interval',
      queryType: 'QueryType',
      resourceGroupId: 'ResourceGroupId',
      startTime: 'StartTime',
    };
  }

  static types(): { [key: string]: any } {
    return {
      domain: 'string',
      endTime: 'number',
      interval: 'number',
      queryType: 'string',
      resourceGroupId: 'string',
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

