// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeTasksRequest extends $dara.Model {
  /**
   * @remarks
   * The page number of the task list.
   * - Minimum value: 1.
   * - Default value: 1.
   * 
   * @example
   * 1
   */
  pageNumber?: number;
  /**
   * @remarks
   * The paging Settings for the number of entries per page in a paged query.
   * - Maximum value: 50.
   * - Default value: 10.
   * 
   * @example
   * 10
   */
  pageSize?: number;
  securityToken?: string;
  /**
   * @remarks
   * The ID of the object to which the task belongs. The value can be a gateway ID or an express synchronization group ID.
   * 
   * This parameter is required.
   * 
   * @example
   * sync-0001xv757xl9sn548***
   */
  targetId?: string;
  /**
   * @remarks
   * The task ID. If this parameter is left empty, all tasks are listed.
   * 
   * @example
   * t-0001xv7je357xl9n***
   */
  taskId?: string;
  static names(): { [key: string]: string } {
    return {
      pageNumber: 'PageNumber',
      pageSize: 'PageSize',
      securityToken: 'SecurityToken',
      targetId: 'TargetId',
      taskId: 'TaskId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      pageNumber: 'number',
      pageSize: 'number',
      securityToken: 'string',
      targetId: 'string',
      taskId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

