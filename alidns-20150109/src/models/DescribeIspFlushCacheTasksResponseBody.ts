// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeIspFlushCacheTasksResponseBodyIspFlushCacheTasks extends $dara.Model {
  /**
   * @remarks
   * The time when the task was created. The time is displayed in UTC in the yyyy-MM-ddTHH:mmZ format.
   * 
   * @example
   * 2024-06-14T00:00Z
   */
  createTime?: string;
  /**
   * @remarks
   * The timestamp when the task was created, in milliseconds.
   * 
   * @example
   * 1718323200000
   */
  createTimestamp?: number;
  /**
   * @remarks
   * The domain name that is refreshed by the task.
   * 
   * @example
   * example.com
   */
  domainName?: string;
  /**
   * @remarks
   * The ID of the cache refresh instance to which the task belongs.
   * 
   * @example
   * instance-123
   */
  instanceId?: string;
  /**
   * @remarks
   * The name of the cache refresh instance to which the task belongs.
   * 
   * @example
   * updated-name
   */
  instanceName?: string;
  /**
   * @remarks
   * The ISP refreshed by the task. A value of TELECOM indicates China Telecom.
   * 
   * @example
   * TELECOM
   */
  isp?: string;
  /**
   * @remarks
   * The ID of the cache refresh task.
   * 
   * @example
   * 123
   */
  taskId?: string;
  /**
   * @remarks
   * The status of the task. Valid values: EXECUTING, SUCCESSFUL, and FAILED.
   * 
   * @example
   * EXECUTING
   */
  taskStatus?: string;
  static names(): { [key: string]: string } {
    return {
      createTime: 'CreateTime',
      createTimestamp: 'CreateTimestamp',
      domainName: 'DomainName',
      instanceId: 'InstanceId',
      instanceName: 'InstanceName',
      isp: 'Isp',
      taskId: 'TaskId',
      taskStatus: 'TaskStatus',
    };
  }

  static types(): { [key: string]: any } {
    return {
      createTime: 'string',
      createTimestamp: 'number',
      domainName: 'string',
      instanceId: 'string',
      instanceName: 'string',
      isp: 'string',
      taskId: 'string',
      taskStatus: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeIspFlushCacheTasksResponseBody extends $dara.Model {
  /**
   * @remarks
   * The list of cache refresh tasks that match the query conditions.
   */
  ispFlushCacheTasks?: DescribeIspFlushCacheTasksResponseBodyIspFlushCacheTasks[];
  /**
   * @remarks
   * The current page number.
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
   * 20
   */
  pageSize?: number;
  /**
   * @remarks
   * The unique ID of the request.
   * 
   * @example
   * 536E9CAD-DB30-4647-AC87-AA5CC38C5382
   */
  requestId?: string;
  /**
   * @remarks
   * The total number of entries that match the query conditions.
   * 
   * @example
   * 1
   */
  totalItems?: number;
  /**
   * @remarks
   * The total number of pages that match the query conditions.
   * 
   * @example
   * 1
   */
  totalPages?: number;
  static names(): { [key: string]: string } {
    return {
      ispFlushCacheTasks: 'IspFlushCacheTasks',
      pageNumber: 'PageNumber',
      pageSize: 'PageSize',
      requestId: 'RequestId',
      totalItems: 'TotalItems',
      totalPages: 'TotalPages',
    };
  }

  static types(): { [key: string]: any } {
    return {
      ispFlushCacheTasks: { 'type': 'array', 'itemType': DescribeIspFlushCacheTasksResponseBodyIspFlushCacheTasks },
      pageNumber: 'number',
      pageSize: 'number',
      requestId: 'string',
      totalItems: 'number',
      totalPages: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.ispFlushCacheTasks)) {
      $dara.Model.validateArray(this.ispFlushCacheTasks);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

