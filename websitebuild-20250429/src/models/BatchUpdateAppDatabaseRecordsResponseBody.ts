// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class BatchUpdateAppDatabaseRecordsResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The number of records that were successfully updated.
   * 
   * @example
   * 1
   */
  affectedCount?: number;
  /**
   * @remarks
   * The list of records that failed to update, including the original sequence number, record identifier, and failure cause.
   */
  failedItems?: { [key: string]: any }[];
  /**
   * @remarks
   * The UUIDs of the records that were successfully updated.
   */
  updatedIds?: string[];
  static names(): { [key: string]: string } {
    return {
      affectedCount: 'AffectedCount',
      failedItems: 'FailedItems',
      updatedIds: 'UpdatedIds',
    };
  }

  static types(): { [key: string]: any } {
    return {
      affectedCount: 'number',
      failedItems: { 'type': 'array', 'itemType': { 'type': 'map', 'keyType': 'string', 'valueType': 'any' } },
      updatedIds: { 'type': 'array', 'itemType': 'string' },
    };
  }

  validate() {
    if(Array.isArray(this.failedItems)) {
      $dara.Model.validateArray(this.failedItems);
    }
    if(Array.isArray(this.updatedIds)) {
      $dara.Model.validateArray(this.updatedIds);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class BatchUpdateAppDatabaseRecordsResponseBody extends $dara.Model {
  /**
   * @remarks
   * The error code returned when the request fails.
   * 
   * @example
   * SITE_ACCESS_DENIED
   */
  code?: string;
  /**
   * @remarks
   * The results of the batch update of site content records.
   */
  data?: BatchUpdateAppDatabaseRecordsResponseBodyData;
  /**
   * @remarks
   * The error message returned when the request fails.
   * 
   * @example
   * You do not have permissions to access the target site
   */
  message?: string;
  /**
   * @remarks
   * The unique identifier of the request. You can use this ID to troubleshoot issues.
   * 
   * @example
   * 2BF206B1-8ACB-48D1-9578-3BEF56881FC9
   */
  requestId?: string;
  /**
   * @remarks
   * Indicates whether the request was successful. For batch operations, also check the processing result of each record.
   * 
   * @example
   * true
   */
  success?: boolean;
  static names(): { [key: string]: string } {
    return {
      code: 'Code',
      data: 'Data',
      message: 'Message',
      requestId: 'RequestId',
      success: 'Success',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'string',
      data: BatchUpdateAppDatabaseRecordsResponseBodyData,
      message: 'string',
      requestId: 'string',
      success: 'boolean',
    };
  }

  validate() {
    if(this.data && typeof (this.data as any).validate === 'function') {
      (this.data as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

