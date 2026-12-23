// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DatabaseSummary extends $dara.Model {
  /**
   * @remarks
   * The time when the database was created.
   */
  createdAt?: number;
  /**
   * @remarks
   * The name of the database.
   */
  databaseName?: string;
  /**
   * @remarks
   * The date when the storage overview data was updated.
   */
  generatedDate?: string;
  /**
   * @remarks
   * The storage location.
   */
  location?: string;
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
   * The total number of tables.
   */
  tableCount?: number;
  /**
   * @remarks
   * The total number of files.
   */
  totalFileCount?: number;
  /**
   * @remarks
   * The storage capacity.
   */
  totalFileSizeInBytes?: number;
  totalMetaFileCount?: number;
  totalMetaSizeInBytes?: number;
  static names(): { [key: string]: string } {
    return {
      createdAt: 'createdAt',
      databaseName: 'databaseName',
      generatedDate: 'generatedDate',
      location: 'location',
      objTypeArchiveSize: 'objTypeArchiveSize',
      objTypeColdArchiveSize: 'objTypeColdArchiveSize',
      objTypeIaSize: 'objTypeIaSize',
      objTypeStandardSize: 'objTypeStandardSize',
      partitionCount: 'partitionCount',
      tableCount: 'tableCount',
      totalFileCount: 'totalFileCount',
      totalFileSizeInBytes: 'totalFileSizeInBytes',
      totalMetaFileCount: 'totalMetaFileCount',
      totalMetaSizeInBytes: 'totalMetaSizeInBytes',
    };
  }

  static types(): { [key: string]: any } {
    return {
      createdAt: 'number',
      databaseName: 'string',
      generatedDate: 'string',
      location: 'string',
      objTypeArchiveSize: 'number',
      objTypeColdArchiveSize: 'number',
      objTypeIaSize: 'number',
      objTypeStandardSize: 'number',
      partitionCount: 'number',
      tableCount: 'number',
      totalFileCount: 'number',
      totalFileSizeInBytes: 'number',
      totalMetaFileCount: 'number',
      totalMetaSizeInBytes: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

