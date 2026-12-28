// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class BatchSaveDataPermissionCustomerIdentitiesResponseBodySyncResult extends $dara.Model {
  /**
   * @remarks
   * The database execution account. The name of the database execution account involved in this synchronization. This can be an empty string during batch synchronization.
   * 
   * @example
   * ada_u_01j8example001
   */
  engineUser?: string;
  /**
   * @remarks
   * The synchronization failure summary. The desensitized diagnostic summary when synchronization fails. This is an empty string when synchronization is successful.
   * 
   * @example
   * connection timeout
   */
  error?: string;
  /**
   * @remarks
   * Indicates whether the data was successfully synchronized to the managed identity mapping table of the current database.
   * 
   * @example
   * true
   */
  synced?: boolean;
  static names(): { [key: string]: string } {
    return {
      engineUser: 'EngineUser',
      error: 'Error',
      synced: 'Synced',
    };
  }

  static types(): { [key: string]: any } {
    return {
      engineUser: 'string',
      error: 'string',
      synced: 'boolean',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class BatchSaveDataPermissionCustomerIdentitiesResponseBody extends $dara.Model {
  /**
   * @remarks
   * The cleared count. The number of records for which the existing binding relationship was cleared in this request.
   * 
   * @example
   * 1
   */
  clearedCount?: number;
  /**
   * @remarks
   * The request ID. The unique identifier of the request, used to correlate the request with server logs.
   * 
   * @example
   * 0A1B2C3D-4E5F-6789-ABCD-EF0123456789
   */
  requestId?: string;
  /**
   * @remarks
   * Indicates whether the request is successful.
   * 
   * @example
   * true
   */
  success?: boolean;
  /**
   * @remarks
   * The database synchronization result. The execution receipt for synchronizing the data to the managed identity mapping table of the current database after writing.
   * 
   * @example
   * {"Synced":true,"EngineUser":"ada_u_01j8example001","Error":""}
   */
  syncResult?: BatchSaveDataPermissionCustomerIdentitiesResponseBodySyncResult;
  /**
   * @remarks
   * The unchanged count. The number of records that were skipped because the target value was the same as the original value in this request.
   * 
   * @example
   * 0
   */
  unchangedCount?: number;
  /**
   * @remarks
   * The updated count. The number of records for which the business system user ID was added or updated in this request.
   * 
   * @example
   * 2
   */
  updatedCount?: number;
  static names(): { [key: string]: string } {
    return {
      clearedCount: 'ClearedCount',
      requestId: 'RequestId',
      success: 'Success',
      syncResult: 'SyncResult',
      unchangedCount: 'UnchangedCount',
      updatedCount: 'UpdatedCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      clearedCount: 'number',
      requestId: 'string',
      success: 'boolean',
      syncResult: BatchSaveDataPermissionCustomerIdentitiesResponseBodySyncResult,
      unchangedCount: 'number',
      updatedCount: 'number',
    };
  }

  validate() {
    if(this.syncResult && typeof (this.syncResult as any).validate === 'function') {
      (this.syncResult as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

