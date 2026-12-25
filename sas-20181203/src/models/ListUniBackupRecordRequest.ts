// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListUniBackupRecordRequest extends $dara.Model {
  /**
   * @remarks
   * The region where the anti-ransomware backup service is deployed.
   * 
   * This parameter is required.
   * 
   * @example
   * cn-shanghai
   */
  backupRegionId?: string;
  /**
   * @remarks
   * The Settings for the page number of the current page during paging in a paged query. Default value: **1**.
   * 
   * @example
   * 1
   */
  currentPage?: number;
  /**
   * @remarks
   * The identification information of the server protected by the anti-ransomware policy to query. You can enter the IP address or instance ID of the server.
   * 
   * @example
   * 1.1.XX.XX
   */
  machineRemark?: string;
  /**
   * @remarks
   * The maximum number of entries to return per page during paging in a paged query.
   * 
   * @example
   * 20
   */
  pageSize?: number;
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

