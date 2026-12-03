// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeOnceTaskRequest extends $dara.Model {
  /**
   * @remarks
   * The number of the page to return. Default value: **1**.
   * 
   * @example
   * 1
   */
  currentPage?: number;
  /**
   * @remarks
   * The timestamp when the root task ended. Unit: milliseconds.
   * 
   * @example
   * 1651766520000
   */
  endTimeQuery?: number;
  /**
   * @remarks
   * The number of client tasks per page in a paged query. Default value: **20**.
   * 
   * @example
   * 20
   */
  pageSize?: number;
  /**
   * @remarks
   * The ID of the member account in the resource directory (Alibaba Cloud account).
   * > You can call the [DescribeMonitorAccounts](~~DescribeMonitorAccounts~~) operation to obtain this parameter.
   * 
   * @example
   * 176618589410****
   */
  resourceDirectoryAccountId?: number;
  /**
   * @remarks
   * The root task ID.
   * > You can call the [DescribeOnceTask](~~DescribeOnceTask~~) operation and specify TaskType to query the root task list. Obtain this parameter from TaskManageResponseList[].TaskId in the response.
   * > You must specify at least one of **TaskType** and **RootTaskId**. If neither is specified, the API returns an HTTP 400 error with the error code -101.
   * 
   * @example
   * bb5d657479bba5e1d308b6c9e85c9174
   */
  rootTaskId?: string;
  /**
   * @remarks
   * The source of the task. Valid values include but are not limited to:
   * - **schedule**: automatic scheduling for vulnerability scanning
   * - **console**: one-click detection in the vulnerability scanning console
   * 
   * @example
   * console
   */
  source?: string;
  /**
   * @remarks
   * The timestamp when the root task started. Unit: milliseconds.
   * 
   * @example
   * 1651737301000
   */
  startTimeQuery?: number;
  /**
   * @remarks
   * The task ID.
   * 
   * @example
   * d7b2acf8d362742123e4a84e1bf8****
   */
  taskId?: string;
  /**
   * @remarks
   * The task type. Valid values:
   * - **VUL_CHECK_TASK**: vulnerability scanning task
   * - **CLIENT_PROBLEM_CHECK**: client task
   * - **CLIENT_DEV_OPS**: cloud O&M task
   * - **ASSET_SECURITY_CHECK**: asset collection task
   * - **ASSET_REFRESH_HOST**: host asset synchronization task
   * > You must specify at least one of **TaskType** and **RootTaskId**. If neither is specified, the API returns an HTTP 400 error with the error code -101.
   * 
   * @example
   * CLIENT_PROBLEM_CHECK
   */
  taskType?: string;
  static names(): { [key: string]: string } {
    return {
      currentPage: 'CurrentPage',
      endTimeQuery: 'EndTimeQuery',
      pageSize: 'PageSize',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
      rootTaskId: 'RootTaskId',
      source: 'Source',
      startTimeQuery: 'StartTimeQuery',
      taskId: 'TaskId',
      taskType: 'TaskType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      currentPage: 'number',
      endTimeQuery: 'number',
      pageSize: 'number',
      resourceDirectoryAccountId: 'number',
      rootTaskId: 'string',
      source: 'string',
      startTimeQuery: 'number',
      taskId: 'string',
      taskType: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

