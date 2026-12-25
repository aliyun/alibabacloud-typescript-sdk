// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListBackupRecordRequest extends $dara.Model {
  /**
   * @remarks
   * The end time of the backup. The time is a timestamp in milliseconds.
   * 
   * @example
   * 1699600611000
   */
  backupEndTime?: number;
  /**
   * @remarks
   * The start time of the backup. The time is a timestamp in milliseconds.
   * 
   * @example
   * 1699514211000
   */
  backupStartTime?: number;
  /**
   * @remarks
   * The page number of the returned page. Default value: **1**.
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
   * 192.168.XX.XX
   */
  machineRemark?: string;
  /**
   * @remarks
   * The maximum number of entries to return on each page in a paging query. Default value: 20. If you leave this parameter empty, 20 entries are returned by default.
   * > Do not leave the PageSize parameter empty.
   * 
   * @example
   * 20
   */
  pageSize?: number;
  /**
   * @remarks
   * The ID of the member accounts in the resource folder (Alibaba Cloud account).
   * > You can invoke the [DescribeMonitorAccounts](~~DescribeMonitorAccounts~~) operation to obtain the value of this parameter.
   * 
   * @example
   * 127608589417****
   */
  resourceDirectoryAccountId?: number;
  /**
   * @remarks
   * The list of backup task statuses. Valid values:
   * - **BACKUP_COMPLETE**: Backup succeeded.
   * - **BACKUP_FAILED**: Backup failed.
   * - **PARTIAL_COMPLETE**: Backup partially succeeded.
   */
  statusList?: string[];
  static names(): { [key: string]: string } {
    return {
      backupEndTime: 'BackupEndTime',
      backupStartTime: 'BackupStartTime',
      currentPage: 'CurrentPage',
      machineRemark: 'MachineRemark',
      pageSize: 'PageSize',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
      statusList: 'StatusList',
    };
  }

  static types(): { [key: string]: any } {
    return {
      backupEndTime: 'number',
      backupStartTime: 'number',
      currentPage: 'number',
      machineRemark: 'string',
      pageSize: 'number',
      resourceDirectoryAccountId: 'number',
      statusList: { 'type': 'array', 'itemType': 'string' },
    };
  }

  validate() {
    if(Array.isArray(this.statusList)) {
      $dara.Model.validateArray(this.statusList);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

