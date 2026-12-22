// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListDoctorApplicationsRequest extends $dara.Model {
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
   * The date and time in ISO 8601 format. Example: 2023-01-01 represents January 1, 2023.
   * 
   * This parameter is required.
   * 
   * @example
   * 2023-01-01
   */
  dateTime?: string;
  /**
   * @remarks
   * The maximum number of records to return per request.
   * 
   * @example
   * 20
   */
  maxResults?: number;
  /**
   * @remarks
   * The token that marks the starting position for reading.
   * 
   * @example
   * DD6B1B2A-5837-5237-ABE4-FF0C89568980
   */
  nextToken?: string;
  /**
   * @remarks
   * The sort field. Valid values:
   * 1. startTime: the task start time
   * 2. endTime: the task end time
   * 3. vcoreUtilization: the task CPU utilization
   * 4. memUtilization: the task memory utilization
   * 5. vcoreSeconds: the task CPU usage
   * 6. memSeconds: the task memory usage
   * 7. score: the task score
   * 
   * @example
   * score
   */
  orderBy?: string;
  /**
   * @remarks
   * The sort direction. Valid values:
   * 
   * - ASC: ascending order
   * 
   * - DESC: descending order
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
   * The list of engines used for the tasks submitted to YARN. This parameter is used to filter the task list.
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
      dateTime: 'DateTime',
      maxResults: 'MaxResults',
      nextToken: 'NextToken',
      orderBy: 'OrderBy',
      orderType: 'OrderType',
      queues: 'Queues',
      regionId: 'RegionId',
      types: 'Types',
      users: 'Users',
    };
  }

  static types(): { [key: string]: any } {
    return {
      appIds: { 'type': 'array', 'itemType': 'string' },
      clusterId: 'string',
      dateTime: 'string',
      maxResults: 'number',
      nextToken: 'string',
      orderBy: 'string',
      orderType: 'string',
      queues: { 'type': 'array', 'itemType': 'string' },
      regionId: 'string',
      types: { 'type': 'array', 'itemType': 'string' },
      users: { 'type': 'array', 'itemType': 'string' },
    };
  }

  validate() {
    if(Array.isArray(this.appIds)) {
      $dara.Model.validateArray(this.appIds);
    }
    if(Array.isArray(this.queues)) {
      $dara.Model.validateArray(this.queues);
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

