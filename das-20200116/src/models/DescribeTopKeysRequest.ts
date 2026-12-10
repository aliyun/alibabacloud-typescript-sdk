// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeTopKeysRequestFilters extends $dara.Model {
  /**
   * @remarks
   * The filter key, which must be the same as the returned field name.
   * * For hotkey, exact match filtering is supported for tableName, rowKey, and operation, and integer range filtering is supported for qpsMin, qpsMax, throughputMin, throughputMax, rtMin, and rtMax.
   * * For bigcall, exact match filtering is supported for tableName and method, and integer range filtering is supported for blocksReadMin and blocksReadMax.
   * 
   * @example
   * rowKey
   */
  key?: string;
  /**
   * @remarks
   * The filter value. Exact match filtering performs exact string matching. Range filtering requires integers, and the lower limit cannot be greater than the upper limit.
   * 
   * @example
   * user:1001
   */
  value?: string;
  static names(): { [key: string]: string } {
    return {
      key: 'Key',
      value: 'Value',
    };
  }

  static types(): { [key: string]: any } {
    return {
      key: 'string',
      value: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeTopKeysRequest extends $dara.Model {
  /**
   * @remarks
   * The end time of the query. It is a UNIX timestamp in milliseconds. It must be at least 1 second later than StartTime, and the interval between it and StartTime cannot exceed 7 days.
   * 
   * This parameter is required.
   * 
   * @example
   * 1796554800000
   */
  endTime?: number;
  /**
   * @remarks
   * The list of optional filter conditions. The key must be the same as the returned field name, and the value is the filter value. Keys irrelevant to the current type are ignored.
   */
  filters?: DescribeTopKeysRequestFilters[];
  /**
   * @remarks
   * The ID of the Lindorm instance.
   * 
   * This parameter is required.
   * 
   * @example
   * ld-bp********
   */
  instanceId?: string;
  /**
   * @remarks
   * The page number. Pages start from 1. Default value: 1.
   * 
   * @example
   * 1
   */
  pageNo?: number;
  /**
   * @remarks
   * The number of entries to return on each page. Default value: 10. Maximum value: 100.
   * 
   * @example
   * 10
   */
  pageSize?: number;
  /**
   * @remarks
   * The start time of the query. It is a UNIX timestamp in milliseconds. The earliest time can be traced back to 30 days before the current time.
   * 
   * This parameter is required.
   * 
   * @example
   * 1796551200000
   */
  startTime?: number;
  /**
   * @remarks
   * The detail type. Valid values:
   * * hotkey: hotkey details
   * * bigcall: big call details
   * 
   * This parameter is required.
   * 
   * @example
   * hotkey
   */
  type?: string;
  static names(): { [key: string]: string } {
    return {
      endTime: 'EndTime',
      filters: 'Filters',
      instanceId: 'InstanceId',
      pageNo: 'PageNo',
      pageSize: 'PageSize',
      startTime: 'StartTime',
      type: 'Type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      endTime: 'number',
      filters: { 'type': 'array', 'itemType': DescribeTopKeysRequestFilters },
      instanceId: 'string',
      pageNo: 'number',
      pageSize: 'number',
      startTime: 'number',
      type: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.filters)) {
      $dara.Model.validateArray(this.filters);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

