// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListDoctorJobsRequestEndRange extends $dara.Model {
  /**
   * @remarks
   * The end of the task end time range. The value is a UNIX timestamp in milliseconds.
   * 
   * @example
   * 1666865137099
   */
  endTime?: number;
  /**
   * @remarks
   * The start of the task end time range. The value is a UNIX timestamp in milliseconds.
   * 
   * @example
   * 1679135111960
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

export class ListDoctorJobsRequestStartRange extends $dara.Model {
  /**
   * @remarks
   * The end of the task submission time range. The value is a UNIX timestamp in milliseconds.
   * 
   * @example
   * 1683340662020
   */
  endTime?: number;
  /**
   * @remarks
   * The start of the task submission time range. The value is a UNIX timestamp in milliseconds.
   * 
   * @example
   * 1683340662016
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

export class ListDoctorJobsRequest extends $dara.Model {
  /**
   * @remarks
   * The IDs of the tasks submitted to YARN. This parameter is used to filter the task list.
   * 
   * @example
   * ["application_1643475036865_******"]
   */
  appIds?: string[];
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
   * The end time range. This parameter is used to filter tasks whose end time falls within the specified range.
   */
  endRange?: ListDoctorJobsRequestEndRange;
  /**
   * @remarks
   * The maximum number of entries to return per page.
   * 
   * @example
   * 20
   */
  maxResults?: number;
  /**
   * @remarks
   * The pagination token that specifies the position to start the query.
   * 
   * @example
   * DD6B1B2A-5837-5237-ABE4-FF0C89568980
   */
  nextToken?: string;
  /**
   * @remarks
   * The field by which to sort the results. Valid values:
   * 
   * - vcoreSeconds: the CPU usage of the task.
   * - memSeconds: the memory usage of the task.
   * 
   * @example
   * vcoreSeconds
   */
  orderBy?: string;
  /**
   * @remarks
   * The sort order. Valid values:
   * 
   * - ASC: ascending order.
   * - DESC: descending order.
   * 
   * @example
   * ASC
   */
  orderType?: string;
  /**
   * @remarks
   * The list of YARN queues to which the tasks were submitted. This parameter is used to filter the task list.
   * 
   * @example
   * ["DW"]
   */
  queues?: string[];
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
   * The start time range. This parameter is used to filter tasks whose start time falls within the specified range.
   */
  startRange?: ListDoctorJobsRequestStartRange;
  /**
   * @remarks
   * The list of compute engines used for the tasks submitted to YARN. This parameter is used to filter the task list.
   * 
   * @example
   * ["SPARK"]
   */
  types?: string[];
  /**
   * @remarks
   * The list of users who submitted the tasks. This parameter is used to filter the task list.
   * 
   * @example
   * ["DW"]
   */
  users?: string[];
  static names(): { [key: string]: string } {
    return {
      appIds: 'AppIds',
      clusterId: 'ClusterId',
      endRange: 'EndRange',
      maxResults: 'MaxResults',
      nextToken: 'NextToken',
      orderBy: 'OrderBy',
      orderType: 'OrderType',
      queues: 'Queues',
      regionId: 'RegionId',
      startRange: 'StartRange',
      types: 'Types',
      users: 'Users',
    };
  }

  static types(): { [key: string]: any } {
    return {
      appIds: { 'type': 'array', 'itemType': 'string' },
      clusterId: 'string',
      endRange: ListDoctorJobsRequestEndRange,
      maxResults: 'number',
      nextToken: 'string',
      orderBy: 'string',
      orderType: 'string',
      queues: { 'type': 'array', 'itemType': 'string' },
      regionId: 'string',
      startRange: ListDoctorJobsRequestStartRange,
      types: { 'type': 'array', 'itemType': 'string' },
      users: { 'type': 'array', 'itemType': 'string' },
    };
  }

  validate() {
    if(Array.isArray(this.appIds)) {
      $dara.Model.validateArray(this.appIds);
    }
    if(this.endRange && typeof (this.endRange as any).validate === 'function') {
      (this.endRange as any).validate();
    }
    if(Array.isArray(this.queues)) {
      $dara.Model.validateArray(this.queues);
    }
    if(this.startRange && typeof (this.startRange as any).validate === 'function') {
      (this.startRange as any).validate();
    }
    if(Array.isArray(this.types)) {
      $dara.Model.validateArray(this.types);
    }
    if(Array.isArray(this.users)) {
      $dara.Model.validateArray(this.users);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

