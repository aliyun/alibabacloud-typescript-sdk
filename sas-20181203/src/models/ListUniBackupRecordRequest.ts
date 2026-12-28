// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListUniBackupRecordRequest extends $dara.Model {
  /**
   * @remarks
   * The region where the anti-ransomware backup service is located.
   * 
   * This parameter is required.
   * 
   * @example
   * cn-shanghai
   */
  backupRegionId?: string;
  /**
   * @remarks
   * The page number of the current page for a paged query. You can adjust the paging Settings to specify the page number. Default value: **1**.
   * 
   * @example
   * 1
   */
  currentPage?: number;
  /**
   * @remarks
   * The identification information of the server protected by the anti-ransomware policy that you want to query. You can enter the IP address or instance ID of the server.
   * 
   * @example
   * 1.1.XX.XX
   */
  machineRemark?: string;
  /**
   * @remarks
   * The maximum number of entries to return per page for a paged query. This parameter controls the paging behavior.
   * 
   * @example
   * 20
   */
  pageSize?: number;
  /**
   * @remarks
   * The ID of the member accounts in the Resource Directory folder (Alibaba Cloud account).
   * > You can invoke the [DescribeMonitorAccounts](~~DescribeMonitorAccounts~~) operation to obtain this parameter.
   * 
   * @example
   * 127608589417****
   */
  resourceDirectoryAccountId?: number;
  /**
   * @remarks
   * The backup status. Valid values:
   * - **completed**: Successful.
   * - **error**: Failed.
   * - **canceled**: Canceled.
   * 
   * @example
   * completed
   */
  state?: string;
  static names(): { [key: string]: string } {
    return {
      backupRegionId: 'BackupRegionId',
      currentPage: 'CurrentPage',
      machineRemark: 'MachineRemark',
      pageSize: 'PageSize',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
      state: 'State',
    };
  }

  static types(): { [key: string]: any } {
    return {
      backupRegionId: 'string',
      currentPage: 'number',
      machineRemark: 'string',
      pageSize: 'number',
      resourceDirectoryAccountId: 'number',
      state: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

