// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeRestoreJobsRequest extends $dara.Model {
  /**
   * @remarks
   * The page number of the page to return. Default value: **1**.
   * 
   * This parameter is required.
   * 
   * @example
   * 1
   */
  currentPage?: number;
  /**
   * @remarks
   * The identifier of the server on which the anti-ransomware restoration task is executed, such as the server IP address or server name.
   * 
   * @example
   * 1.1.XX.XX
   */
  machineRemark?: string;
  /**
   * @remarks
   * The number of restoration tasks to return per page in a paging query. Default value: **10**, which indicates that 10 restoration tasks are displayed on each page.
   * 
   * This parameter is required.
   * 
   * @example
   * 10
   */
  pageSize?: number;
  /**
   * @remarks
   * The ID of the member account in the resource directory (Alibaba Cloud account).
   * > You can call the [DescribeMonitorAccounts](~~DescribeMonitorAccounts~~) operation to obtain this parameter.
   * 
   * @example
   * 127608589417****
   */
  resourceDirectoryAccountId?: number;
  /**
   * @remarks
   * The restoration status. Valid values:
   * 
   * - **RUNNING**: The restoration task is running.
   * - **COMPLETE**: The restoration task is completed.
   * - **FAILED**: The restoration task failed.
   * - **CANCELING**: The restoration task is being canceled.
   * - **CANCELED**: The restoration task is canceled.
   * - **PARTIAL_COMPLETE**: The restoration task is partially completed.
   * - **CREATED**: The restoration task is created but not started.
   * - **EXPIRED**: The restoration task is not updated.
   * - **QUEUED**: The restoration task is queued for startup.
   * - **CLIENT_DELETED**: The anti-ransomware client is deleted, and the task failed.
   * 
   * @example
   * RUNNING
   */
  status?: string;
  static names(): { [key: string]: string } {
    return {
      currentPage: 'CurrentPage',
      machineRemark: 'MachineRemark',
      pageSize: 'PageSize',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
      status: 'Status',
    };
  }

  static types(): { [key: string]: any } {
    return {
      currentPage: 'number',
      machineRemark: 'string',
      pageSize: 'number',
      resourceDirectoryAccountId: 'number',
      status: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

