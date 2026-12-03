// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribePortFlowListRequest extends $dara.Model {
  /**
   * @remarks
   * The end time of the query. Specify the value as a UNIX timestamp. Unit: seconds.
   * 
   * > The value must be on the minute.
   * 
   * This parameter is required.
   * 
   * @example
   * 1583683200
   */
  endTime?: number;
  /**
   * @remarks
   * The ID of the Anti-DDoS Pro and Anti-DDoS Premium instance.
   * 
   * This parameter is required.
   * 
   * @example
   * ddoscoo-cn-mp91j1ao****
   */
  instanceIds?: string[];
  /**
   * @remarks
   * The interval at which data is returned. Unit: seconds. The supported interval values vary based on the query time range (determined by **StartTime** and **EndTime**). Recommended settings:
   * 
   * - Query time range ≤ 1 hour: minimum interval of 60 seconds, maximum not exceeding the query time range.
   * - Query time range > 1 hour and ≤ 6 hours: minimum interval of 600 seconds, maximum not exceeding the query time range.
   * - Query time range > 6 hours and ≤ 24 hours: minimum interval of 1800 seconds, maximum not exceeding the query time range.
   * - Query time range > 24 hours and ≤ 7 days: minimum interval of 3600 seconds, maximum not exceeding the query time range.
   * - Query time range > 7 days and ≤ 15 days: minimum interval of 14400 seconds, maximum not exceeding the query time range.
   * - Query time range > 15 days: minimum interval of 43200 seconds, maximum not exceeding the query time range.
   * 
   * This parameter is required.
   * 
   * @example
   * 1000
   */
  interval?: number;
  /**
   * @remarks
   * The ID of the resource group to which the Anti-DDoS Pro and Anti-DDoS Premium instance belongs in Resource Management. By default, this parameter is empty, which indicates that the instance belongs to the default resource group.
   * 
   * For more information about resource groups, see [Create a resource group](https://help.aliyun.com/document_detail/94485.html).
   * 
   * @example
   * rg-acfm2pz25js****
   */
  resourceGroupId?: string;
  /**
   * @remarks
   * The start time of the query. Specify the value as a UNIX timestamp. Unit: seconds.
   * 
   * > The value must be on the minute.
   * 
   * This parameter is required.
   * 
   * @example
   * 1582992000
   */
  startTime?: number;
  static names(): { [key: string]: string } {
    return {
      endTime: 'EndTime',
      instanceIds: 'InstanceIds',
      interval: 'Interval',
      resourceGroupId: 'ResourceGroupId',
      startTime: 'StartTime',
    };
  }

  static types(): { [key: string]: any } {
    return {
      endTime: 'number',
      instanceIds: { 'type': 'array', 'itemType': 'string' },
      interval: 'number',
      resourceGroupId: 'string',
      startTime: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.instanceIds)) {
      $dara.Model.validateArray(this.instanceIds);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

