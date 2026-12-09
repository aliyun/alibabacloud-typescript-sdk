// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeHanaRestoresRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the backup.
   * 
   * @example
   * 1632754800158
   */
  backupId?: number;
  /**
   * @remarks
   * The instance ID of the SAP HANA instance.
   * 
   * This parameter is required.
   * 
   * @example
   * cl-000b******soejg
   */
  clusterId?: string;
  /**
   * @remarks
   * The name of the database.
   * 
   * @example
   * SYSTEMDB
   */
  databaseName?: string;
  /**
   * @remarks
   * The page number. Pages start from 1. Default value: 1.
   * 
   * @example
   * 1
   */
  pageNumber?: number;
  /**
   * @remarks
   * The number of entries per page. Minimum value: 1. Maximum value: 99. Default value: 10.
   * 
   * @example
   * 10
   */
  pageSize?: number;
  /**
   * @remarks
   * The ID of the resource group.
   * 
   * @example
   * rg-acfm4ebtpkzx7zy
   */
  resourceGroupId?: string;
  /**
   * @remarks
   * The ID of the restore job.
   * 
   * @example
   * r-0007o3vqfukfe92hvf13
   */
  restoreId?: string;
  /**
   * @remarks
   * The status of the restore job. Valid values:
   *   - **RUNNING**: The restore job is running.
   *   - **COMPLETE**: The restore job is successful.
   *   - **PARTIAL_COMPLETE**: The restore job is partially successful.
   *   - **FAILED**: The restore job failed.
   *   - **CANCELED**: The restore job is canceled.
   *   - **EXPIRED**: The restore job has expired.
   * 
   * @example
   * COMPLETE
   */
  restoreStatus?: string;
  /**
   * @remarks
   * The ID of the backup vault.
   * 
   * @example
   * v-000au6bq******mpu
   */
  vaultId?: string;
  static names(): { [key: string]: string } {
    return {
      backupId: 'BackupId',
      clusterId: 'ClusterId',
      databaseName: 'DatabaseName',
      pageNumber: 'PageNumber',
      pageSize: 'PageSize',
      resourceGroupId: 'ResourceGroupId',
      restoreId: 'RestoreId',
      restoreStatus: 'RestoreStatus',
      vaultId: 'VaultId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      backupId: 'number',
      clusterId: 'string',
      databaseName: 'string',
      pageNumber: 'number',
      pageSize: 'number',
      resourceGroupId: 'string',
      restoreId: 'string',
      restoreStatus: 'string',
      vaultId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

