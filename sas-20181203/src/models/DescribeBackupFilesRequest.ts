// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeBackupFilesRequest extends $dara.Model {
  /**
   * @remarks
   * The number of the page to return. Default value: **1**, which indicates that the first page is returned.
   * 
   * This parameter is required.
   * 
   * @example
   * 1
   */
  currentPage?: string;
  /**
   * @remarks
   * The settings for the number of backup files to return on each page during paging in a paged query. Default value: **10**, which indicates that 10 backup files are returned on each page.
   * 
   * This parameter is required.
   * 
   * @example
   * 10
   */
  pageSize?: string;
  /**
   * @remarks
   * The path of the backup policy file.
   * 
   * @example
   * “”
   */
  path?: string;
  resourceDirectoryAccountId?: number;
  /**
   * @remarks
   * The hash value of the backup file version.
   * > You can first call the [DescribeUserBackupMachines](~~DescribeUserBackupMachines~~) operation to obtain the server UUID, and then call the [DescribeSnapshots](~~DescribeSnapshots~~) operation to query snapshots. You can obtain this parameter from the Snapshots[].SnapshotHash field in the response.
   * 
   * This parameter is required.
   * 
   * @example
   * a7f26223ef3974c6fac324cd37713ab65ab618859d20b4039192a5da44d77b63
   */
  snapshotHash?: string;
  /**
   * @remarks
   * The UUID of the server protected by the anti-ransomware policy.
   * > You can call the [DescribeUserBackupMachines](~~DescribeUserBackupMachines~~) operation to obtain this parameter.
   * 
   * This parameter is required.
   * 
   * @example
   * 6d5b361f-958d-48a8-a9d2-d6e82c1a****
   */
  uuid?: string;
  static names(): { [key: string]: string } {
    return {
      currentPage: 'CurrentPage',
      pageSize: 'PageSize',
      path: 'Path',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
      snapshotHash: 'SnapshotHash',
      uuid: 'Uuid',
    };
  }

  static types(): { [key: string]: any } {
    return {
      currentPage: 'string',
      pageSize: 'string',
      path: 'string',
      resourceDirectoryAccountId: 'number',
      snapshotHash: 'string',
      uuid: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

