// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListDoctorJobsStatsRequestEndRange extends $dara.Model {
  /**
   * @remarks
   * The end of the task end time range. The value is a UNIX timestamp in milliseconds.
   * 
   * @example
   * 1680019200000
   */
  endTime?: number;
  /**
   * @remarks
   * The start of the task end time range. The value is a UNIX timestamp in milliseconds.
   * 
   * @example
   * 1675180800000
   */
  startTime?: number;
  static names(): { [key: string]: string } {
    return {
      endTime: 'EndTime',
      startTime: 'StartTime',
    };
  }

  static types(): { [key: string]: any } {
    return {
      endTime: 'number',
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

export class ListDoctorJobsStatsRequestStartRange extends $dara.Model {
  /**
   * @remarks
   * The end of the task submission time range. The value is a UNIX timestamp in milliseconds.
   * 
   * @example
   * 1666406820000
   */
  endTime?: number;
  /**
   * @remarks
   * The start of the task submission time range. The value is a UNIX timestamp in milliseconds.
   * 
   * @example
   * 1679036826987
   */
  startTime?: number;
  static names(): { [key: string]: string } {
    return {
      endTime: 'EndTime',
      startTime: 'StartTime',
    };
  }

  static types(): { [key: string]: any } {
    return {
      endTime: 'number',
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

export class ListDoctorJobsStatsRequest extends $dara.Model {
  /**
   * @remarks
   * The cluster ID.
   * 
   * This parameter is required.
   * 
   * @example
   * c-b933c5aac8fe****
   */
  clusterId?: string;
  /**
   * @remarks
   * The end time range. This parameter is used to filter tasks whose end time falls within a specified time range.
   */
  endRange?: ListDoctorJobsStatsRequestEndRange;
  /**
   * @remarks
   * The list of grouping fields.
   * 
   * Currently, only the first value is used. Multiple cross-grouping fields will be supported in the future.
   * 
   * @example
   * ["type"]
   */
  groupBy?: string[];
  /**
   * @remarks
   * The maximum number of records to return in a single request.
   * 
   * @example
   * 20
   */
  maxResults?: number;
  /**
   * @remarks
   * The pagination token that specifies the position from which to start reading.
   * 
   * @example
   * DD6B1B2A-5837-5237-ABE4-FF0C89568980
   */
  nextToken?: string;
  /**
   * @remarks
   * The sort field. Valid values:
   * 
   * - vcoreSeconds: The CPU usage of the task.
   * - memSeconds: The memory usage of the task.
   * 
   * @example
   * vcoreSeconds
   */
  orderBy?: string;
  /**
   * @remarks
   * The sort order. Valid values:
   * 
   * - ASC: Ascending order.
   * - DESC: Descending order.
   * 
   * @example
   * ASC
   */
  orderType?: string;
  /**
   * @remarks
   * The region ID.
   * 
   * This parameter is required.
   * 
   * @example
   * cn-hangzhou
   */
  regionId?: string;
  /**
   * @remarks
   * The start time range. This parameter is used to filter tasks whose start time falls within a specified time range.
   */
  startRange?: ListDoctorJobsStatsRequestStartRange;
  static names(): { [key: string]: string } {
    return {
      clusterId: 'ClusterId',
      endRange: 'EndRange',
      groupBy: 'GroupBy',
      maxResults: 'MaxResults',
      nextToken: 'NextToken',
      orderBy: 'OrderBy',
      orderType: 'OrderType',
      regionId: 'RegionId',
      startRange: 'StartRange',
    };
  }

  static types(): { [key: string]: any } {
    return {
      clusterId: 'string',
      endRange: ListDoctorJobsStatsRequestEndRange,
      groupBy: { 'type': 'array', 'itemType': 'string' },
      maxResults: 'number',
      nextToken: 'string',
      orderBy: 'string',
      orderType: 'string',
      regionId: 'string',
      startRange: ListDoctorJobsStatsRequestStartRange,
    };
  }

  validate() {
    if(this.endRange && typeof (this.endRange as any).validate === 'function') {
      (this.endRange as any).validate();
    }
    if(Array.isArray(this.groupBy)) {
      $dara.Model.validateArray(this.groupBy);
    }
    if(this.startRange && typeof (this.startRange as any).validate === 'function') {
      (this.startRange as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

