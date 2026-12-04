// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class QueryParentTunnelMetricRequest extends $dara.Model {
  /**
   * @remarks
   * The list of grouping dimensions. Supported values are quota and project. The project dimension is only applicable to the slot usage of the default Tunnel.
   */
  groupList?: string[];
  /**
   * @remarks
   * The sampling interval in seconds. Valid values: 60, 300, and 900. If this parameter is explicitly specified, the maximum query span is 3 days. If this parameter is omitted, the interval is automatically selected based on the duration.
   * 
   * @example
   * 60
   */
  interval?: number;
  /**
   * @remarks
   * The level-1 Tunnel quota selection. Set this parameter to default to query the default Tunnel. If this parameter is omitted, the summary of exclusive Tunnels is queried.
   * 
   * @example
   * default
   */
  parentQuotaNickname?: string;
  /**
   * @remarks
   * The end time of the query, represented as a UNIX timestamp in seconds. The value must be greater than startTime.
   * 
   * This parameter is required.
   * 
   * @example
   * 1767229200
   */
  endTime?: number;
  /**
   * @remarks
   * The start time of the query, represented as a UNIX timestamp in seconds. The maximum query span is 7 days.
   * 
   * This parameter is required.
   * 
   * @example
   * 1767225600
   */
  startTime?: number;
  /**
   * @remarks
   * The aggregation method within the sampling window. Valid values:
   * - max: the maximum value.
   * - avg: the average value.
   * Default value: max.
   * 
   * @example
   * max
   */
  strategy?: string;
  static names(): { [key: string]: string } {
    return {
      groupList: 'groupList',
      interval: 'interval',
      parentQuotaNickname: 'parentQuotaNickname',
      endTime: 'endTime',
      startTime: 'startTime',
      strategy: 'strategy',
    };
  }

  static types(): { [key: string]: any } {
    return {
      groupList: { 'type': 'array', 'itemType': 'string' },
      interval: 'number',
      parentQuotaNickname: 'string',
      endTime: 'number',
      startTime: 'number',
      strategy: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.groupList)) {
      $dara.Model.validateArray(this.groupList);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

