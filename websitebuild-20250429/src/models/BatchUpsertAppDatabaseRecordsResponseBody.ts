// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class BatchUpsertAppDatabaseRecordsResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The number of records that failed to be processed.
   * 
   * @example
   * 0
   */
  failedCount?: number;
  /**
   * @remarks
   * The processing results of individual records. Locate the input record by the original sequence number and determine whether it was successful based on the status.
   */
  results?: { [key: string]: any }[];
  /**
   * @remarks
   * The number of records skipped according to the processing strategy.
   * 
   * @example
   * 1
   */
  skippedCount?: number;
  /**
   * @remarks
   * The number of records that were successfully created or updated.
   * 
   * @example
   * 2
   */
  successCount?: number;
  /**
   * @remarks
   * The total number of records submitted in this batch.
   * 
   * @example
   * 3
   */
  totalCount?: number;
  static names(): { [key: string]: string } {
    return {
      failedCount: 'FailedCount',
      results: 'Results',
      skippedCount: 'SkippedCount',
      successCount: 'SuccessCount',
      totalCount: 'TotalCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      failedCount: 'number',
      results: { 'type': 'array', 'itemType': { 'type': 'map', 'keyType': 'string', 'valueType': 'any' } },
      skippedCount: 'number',
      successCount: 'number',
      totalCount: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.results)) {
      $dara.Model.validateArray(this.results);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class BatchUpsertAppDatabaseRecordsResponseBody extends $dara.Model {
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
   * The results of batch creating or updating site content records.
   */
  data?: BatchUpsertAppDatabaseRecordsResponseBodyData;
  /**
   * @remarks
   * The error message returned when the request fails.
   * 
   * @example
   * No permissions to access the target site
   */
  message?: string;
  /**
   * @remarks
   * The unique identifier of the request, which can be used for troubleshooting.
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
      data: BatchUpsertAppDatabaseRecordsResponseBodyData,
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

