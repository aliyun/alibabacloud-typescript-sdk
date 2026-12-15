// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class Partition extends $dara.Model {
  /**
   * @remarks
   * The creation time.
   * 
   * @example
   * 1747120676378
   */
  createdAt?: number;
  /**
   * @remarks
   * The creator.
   * 
   * @example
   * acs:ram::[accountId]:root
   */
  createdBy?: string;
  /**
   * @remarks
   * Indicates whether the marking is completed.
   * 
   * @example
   * true
   */
  done?: boolean;
  /**
   * @remarks
   * The number of files.
   * 
   * @example
   * 1
   */
  fileCount?: number;
  /**
   * @remarks
   * The file size.
   * 
   * @example
   * 1
   */
  fileSizeInBytes?: number;
  /**
   * @remarks
   * The latest file creation time.
   * 
   * @example
   * 1741701564261
   */
  lastFileCreationTime?: number;
  /**
   * @remarks
   * The extended options.
   * 
   * @example
   * {}
   */
  options?: { [key: string]: string };
  /**
   * @remarks
   * The number of records.
   * 
   * @example
   * 1
   */
  recordCount?: number;
  /**
   * @remarks
   * The key-value pairs of partition values.
   * 
   * @example
   * {"year":"2025"}
   */
  spec?: { [key: string]: any };
  /**
   * @remarks
   * The storage class transition status.
   * 
   * @example
   * COMPLETE
   */
  storageAction?: string;
  /**
   * @remarks
   * The storage action parameters.
   * 
   * @example
   * {"storage-lifecycle.restore-state.duration-day":"1"}
   */
  storageActionParams?: { [key: string]: string };
  /**
   * @remarks
   * The storage class transition time.
   * 
   * @example
   * 1758189669915
   */
  storageActionTimestamp?: number;
  /**
   * @remarks
   * The storage class.
   * 
   * @example
   * STANDARD
   */
  storageClass?: string;
  /**
   * @remarks
   * The storage class refresh status.
   * 
   * @example
   * CONFIRMED
   */
  storageRefreshStatus?: string;
  /**
   * @remarks
   * The total number of buckets.
   * 
   * @example
   * 1
   */
  totalBuckets?: number;
  /**
   * @remarks
   * The update time.
   * 
   * @example
   * 1744970111419
   */
  updatedAt?: number;
  /**
   * @remarks
   * The updater.
   * 
   * @example
   * acs:ram::[accountId]:root
   */
  updatedBy?: string;
  static names(): { [key: string]: string } {
    return {
      createdAt: 'createdAt',
      createdBy: 'createdBy',
      done: 'done',
      fileCount: 'fileCount',
      fileSizeInBytes: 'fileSizeInBytes',
      lastFileCreationTime: 'lastFileCreationTime',
      options: 'options',
      recordCount: 'recordCount',
      spec: 'spec',
      storageAction: 'storageAction',
      storageActionParams: 'storageActionParams',
      storageActionTimestamp: 'storageActionTimestamp',
      storageClass: 'storageClass',
      storageRefreshStatus: 'storageRefreshStatus',
      totalBuckets: 'totalBuckets',
      updatedAt: 'updatedAt',
      updatedBy: 'updatedBy',
    };
  }

  static types(): { [key: string]: any } {
    return {
      createdAt: 'number',
      createdBy: 'string',
      done: 'boolean',
      fileCount: 'number',
      fileSizeInBytes: 'number',
      lastFileCreationTime: 'number',
      options: { 'type': 'map', 'keyType': 'string', 'valueType': 'string' },
      recordCount: 'number',
      spec: { 'type': 'map', 'keyType': 'string', 'valueType': 'any' },
      storageAction: 'string',
      storageActionParams: { 'type': 'map', 'keyType': 'string', 'valueType': 'string' },
      storageActionTimestamp: 'number',
      storageClass: 'string',
      storageRefreshStatus: 'string',
      totalBuckets: 'number',
      updatedAt: 'number',
      updatedBy: 'string',
    };
  }

  validate() {
    if(this.options) {
      $dara.Model.validateMap(this.options);
    }
    if(this.spec) {
      $dara.Model.validateMap(this.spec);
    }
    if(this.storageActionParams) {
      $dara.Model.validateMap(this.storageActionParams);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

