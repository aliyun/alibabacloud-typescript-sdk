// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class TableSummary extends $dara.Model {
  /**
   * @remarks
   * The time when the table was created.
   */
  createdAt?: number;
  /**
   * @remarks
   * The database name.
   */
  databaseName?: string;
  /**
   * @remarks
   * The date when the storage overview data was updated.
   */
  generatedDate?: string;
  /**
   * @remarks
   * The time when the table data was last accessed.
   */
  lastAccessTime?: number;
  lastRequester?: string;
  latestSnapshotDataSizeInBytes?: number;
  objTypeArchiveSize?: number;
  objTypeColdArchiveSize?: number;
  objTypeIaSize?: number;
  objTypeStandardSize?: number;
  /**
   * @remarks
   * The total number of partitions.
   */
  partitionCount?: number;
  /**
   * @remarks
   * The storage location.
   */
  path?: string;
  storageActionParams?: { [key: string]: string };
  storageActionTimestamp?: number;
  storageClass?: string;
  /**
   * @remarks
   * The table name.
   */
  tableName?: string;
  topRequester?: string;
  totalFileAccessNum?: number;
  totalFileAccessNum30d?: number;
  totalFileAccessNum7d?: number;
  /**
   * @remarks
   * The total number of files in the table.
   */
  totalFileCount?: number;
  /**
   * @remarks
   * The storage capacity of the table, in bytes.
   */
  totalFileSizeInBytes?: number;
  totalMetaFileCount?: number;
  totalMetaSizeInBytes?: number;
  /**
   * @remarks
   * Creation timestamp in milliseconds
   */
  unaccessedStdIaPartitionCount180d?: number;
  /**
   * @remarks
   * Creation timestamp in milliseconds
   */
  unaccessedStdPartitionCount30d?: number;
  updatedAt?: number;
  static names(): { [key: string]: string } {
    return {
      createdAt: 'createdAt',
      databaseName: 'databaseName',
      generatedDate: 'generatedDate',
      lastAccessTime: 'lastAccessTime',
      lastRequester: 'lastRequester',
      latestSnapshotDataSizeInBytes: 'latestSnapshotDataSizeInBytes',
      objTypeArchiveSize: 'objTypeArchiveSize',
      objTypeColdArchiveSize: 'objTypeColdArchiveSize',
      objTypeIaSize: 'objTypeIaSize',
      objTypeStandardSize: 'objTypeStandardSize',
      partitionCount: 'partitionCount',
      path: 'path',
      storageActionParams: 'storageActionParams',
      storageActionTimestamp: 'storageActionTimestamp',
      storageClass: 'storageClass',
      tableName: 'tableName',
      topRequester: 'topRequester',
      totalFileAccessNum: 'totalFileAccessNum',
      totalFileAccessNum30d: 'totalFileAccessNum30d',
      totalFileAccessNum7d: 'totalFileAccessNum7d',
      totalFileCount: 'totalFileCount',
      totalFileSizeInBytes: 'totalFileSizeInBytes',
      totalMetaFileCount: 'totalMetaFileCount',
      totalMetaSizeInBytes: 'totalMetaSizeInBytes',
      unaccessedStdIaPartitionCount180d: 'unaccessedStdIaPartitionCount180d',
      unaccessedStdPartitionCount30d: 'unaccessedStdPartitionCount30d',
      updatedAt: 'updatedAt',
    };
  }

  static types(): { [key: string]: any } {
    return {
      createdAt: 'number',
      databaseName: 'string',
      generatedDate: 'string',
      lastAccessTime: 'number',
      lastRequester: 'string',
      latestSnapshotDataSizeInBytes: 'number',
      objTypeArchiveSize: 'number',
      objTypeColdArchiveSize: 'number',
      objTypeIaSize: 'number',
      objTypeStandardSize: 'number',
      partitionCount: 'number',
      path: 'string',
      storageActionParams: { 'type': 'map', 'keyType': 'string', 'valueType': 'string' },
      storageActionTimestamp: 'number',
      storageClass: 'string',
      tableName: 'string',
      topRequester: 'string',
      totalFileAccessNum: 'number',
      totalFileAccessNum30d: 'number',
      totalFileAccessNum7d: 'number',
      totalFileCount: 'number',
      totalFileSizeInBytes: 'number',
      totalMetaFileCount: 'number',
      totalMetaSizeInBytes: 'number',
      unaccessedStdIaPartitionCount180d: 'number',
      unaccessedStdPartitionCount30d: 'number',
      updatedAt: 'number',
    };
  }

  validate() {
    if(this.storageActionParams) {
      $dara.Model.validateMap(this.storageActionParams);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

