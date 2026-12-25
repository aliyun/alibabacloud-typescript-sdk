// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeTasksResponseBodyTasksSimpleTask extends $dara.Model {
  createdTime?: number;
  messageKey?: string;
  name?: string;
  progress?: number;
  relatedResourceId?: string;
  stateCode?: string;
  taskId?: string;
  updatedTime?: number;
  static names(): { [key: string]: string } {
    return {
      createdTime: 'CreatedTime',
      messageKey: 'MessageKey',
      name: 'Name',
      progress: 'Progress',
      relatedResourceId: 'RelatedResourceId',
      stateCode: 'StateCode',
      taskId: 'TaskId',
      updatedTime: 'UpdatedTime',
    };
  }

  static types(): { [key: string]: any } {
    return {
      createdTime: 'number',
      messageKey: 'string',
      name: 'string',
      progress: 'number',
      relatedResourceId: 'string',
      stateCode: 'string',
      taskId: 'string',
      updatedTime: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeTasksResponseBodyTasks extends $dara.Model {
  simpleTask?: DescribeTasksResponseBodyTasksSimpleTask[];
  static names(): { [key: string]: string } {
    return {
      simpleTask: 'SimpleTask',
    };
  }

  static types(): { [key: string]: any } {
    return {
      simpleTask: { 'type': 'array', 'itemType': DescribeTasksResponseBodyTasksSimpleTask },
    };
  }

  validate() {
    if(Array.isArray(this.simpleTask)) {
      $dara.Model.validateArray(this.simpleTask);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeTasksResponseBody extends $dara.Model {
  /**
   * @remarks
   * The HTTP status code. A status code of 200 indicates that the request is successful.
   * 
   * @example
   * 200
   */
  code?: string;
  /**
   * @remarks
   * The description of the request result.
   * 
   * @example
   * successful
   */
  message?: string;
  /**
   * @remarks
   * The page number of the returned tasks.
   * 
   * @example
   * 1
   */
  pageNumber?: number;
  /**
   * @remarks
   * The number of entries returned per page.
   * 
   * @example
   * 10
   */
  pageSize?: number;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * 8E9C6D43-4603-4F05-BE76-677A05EDFB7A
   */
  requestId?: string;
  /**
   * @remarks
   * Indicates whether the request is successful.
   * 
   * @example
   * true
   */
  success?: boolean;
  tasks?: DescribeTasksResponseBodyTasks;
  /**
   * @remarks
   * The total number of tasks.
   * 
   * @example
   * 1
   */
  totalCount?: number;
  static names(): { [key: string]: string } {
    return {
      code: 'Code',
      message: 'Message',
      pageNumber: 'PageNumber',
      pageSize: 'PageSize',
      requestId: 'RequestId',
      success: 'Success',
      tasks: 'Tasks',
      totalCount: 'TotalCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'string',
      message: 'string',
      pageNumber: 'number',
      pageSize: 'number',
      requestId: 'string',
      success: 'boolean',
      tasks: DescribeTasksResponseBodyTasks,
      totalCount: 'number',
    };
  }

  validate() {
    if(this.tasks && typeof (this.tasks as any).validate === 'function') {
      (this.tasks as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

