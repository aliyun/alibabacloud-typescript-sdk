// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeSyncAssetTaskLogDetailRequest extends $dara.Model {
  /**
   * @remarks
   * The page number of the page to return. Default value: 1.
   * 
   * @example
   * 1
   */
  currentPage?: number;
  /**
   * @remarks
   * The timestamp of the end time.
   * 
   * @example
   * 1668064495000
   */
  endTime?: number;
  /**
   * @remarks
   * Specifies the maximum number of entries to return on each page in a paged query. The default page size for paging is 20. If this parameter is left empty, 20 entries are returned by default. We recommend that you specify a value for this parameter.
   * 
   * @example
   * 20
   */
  pageSize?: number;
  /**
   * @remarks
   * The ID of the member accounts in the resource folder (Alibaba Cloud account). You can invoke the [DescribeMonitorAccounts](~~DescribeMonitorAccounts~~) operation to obtain the value of this parameter.
   * 
   * @example
   * 127608589417****
   */
  resourceDirectoryAccountId?: number;
  /**
   * @remarks
   * The ID of the IDC scan task to query. You can call the [DescribeSyncAssetTaskList](https://help.aliyun.com/document_detail/141932.html) operation to obtain the ID of the abnormal task. This parameter is required. If you do not specify this parameter, the API returns HTTP 400 and the error code -101.
   * 
   * @example
   * 7e9565f537146fdf6bfb4e01f6f08818
   */
  rootTaskId?: string;
  /**
   * @remarks
   * The timestamp of the start time.
   * 
   * @example
   * 1644027670
   */
  startTime?: number;
  /**
   * @remarks
   * The name of the task.
   * 
   * @example
   * IDC_PROBE_SCAN-TEST_001
   */
  taskName?: string;
  static names(): { [key: string]: string } {
    return {
      currentPage: 'CurrentPage',
      endTime: 'EndTime',
      pageSize: 'PageSize',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
      rootTaskId: 'RootTaskId',
      startTime: 'StartTime',
      taskName: 'TaskName',
    };
  }

  static types(): { [key: string]: any } {
    return {
      currentPage: 'number',
      endTime: 'number',
      pageSize: 'number',
      resourceDirectoryAccountId: 'number',
      rootTaskId: 'string',
      startTime: 'number',
      taskName: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

