// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeWebLockFileEventsRequest extends $dara.Model {
  /**
   * @remarks
   * The page number of the returned results. Default value: **1**.
   * 
   * @example
   * 1
   */
  currentPage?: number;
  /**
   * @remarks
   * Specifies whether the web tamper-proofing events to query are handled. Valid values:
   * - **n**: unhandled
   * - **y**: handled
   * 
   * @example
   * n
   */
  dealed?: string;
  /**
   * @remarks
   * The number of tamper-proofing events to return per page in a paged query. Default value: **10**, which indicates that 10 check results are displayed per page during paging.
   * 
   * @example
   * 20
   */
  pageSize?: number;
  /**
   * @remarks
   * The process name.
   * 
   * @example
   * sys_create
   */
  processName?: string;
  /**
   * @remarks
   * The asset name.
   * > Call the [DescribeCloudCenterInstances](~~DescribeCloudCenterInstances~~) operation to query the asset name.
   * 
   * @example
   * test-ecs
   */
  remark?: string;
  /**
   * @remarks
   * The ID of the member accounts in the resource directory folder (Alibaba Cloud account).
   * > Invoke the [DescribeMonitorAccounts](~~DescribeMonitorAccounts~~) operation to obtain this parameter.
   * 
   * @example
   * 127608589417****
   */
  resourceDirectoryAccountId?: number;
  /**
   * @remarks
   * The start timestamp of the query.
   * 
   * @example
   * 1660649981419
   */
  tsBegin?: number;
  /**
   * @remarks
   * The end timestamp of the query.
   * 
   * @example
   * 1660649981419
   */
  tsEnd?: number;
  static names(): { [key: string]: string } {
    return {
      currentPage: 'CurrentPage',
      dealed: 'Dealed',
      pageSize: 'PageSize',
      processName: 'ProcessName',
      remark: 'Remark',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
      tsBegin: 'TsBegin',
      tsEnd: 'TsEnd',
    };
  }

  static types(): { [key: string]: any } {
    return {
      currentPage: 'number',
      dealed: 'string',
      pageSize: 'number',
      processName: 'string',
      remark: 'string',
      resourceDirectoryAccountId: 'number',
      tsBegin: 'number',
      tsEnd: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

