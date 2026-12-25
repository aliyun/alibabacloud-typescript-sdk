// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ClearCategoryMountedTablesResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The ID of the cleared category.
   * 
   * @example
   * FC-0F46B2A2E4FA22AF
   */
  categoryId?: number;
  /**
   * @remarks
   * The name of the cleared category.
   * 
   * @example
   * Sample category
   */
  categoryName?: string;
  /**
   * @remarks
   * The number of mount relationships cleared. If DryRun is set to true, this value indicates the number of mount relationships that will be cleared.
   * 
   * @example
   * 1
   */
  clearedRelationCount?: number;
  /**
   * @remarks
   * The number of affected tables after deduplication.
   * 
   * @example
   * 1
   */
  clearedTableCount?: number;
  /**
   * @remarks
   * The sample IDs of the affected tables. A maximum of 200 IDs are returned.
   */
  clearedTableIds?: number[];
  /**
   * @remarks
   * Indicates whether the dry run mode is enabled.
   * 
   * @example
   * True
   */
  dryRun?: boolean;
  /**
   * @remarks
   * The number of categories scanned in this operation, including the specified category and all its descendant categories.
   * 
   * @example
   * 1
   */
  scannedCategoryCount?: number;
  static names(): { [key: string]: string } {
    return {
      categoryId: 'CategoryId',
      categoryName: 'CategoryName',
      clearedRelationCount: 'ClearedRelationCount',
      clearedTableCount: 'ClearedTableCount',
      clearedTableIds: 'ClearedTableIds',
      dryRun: 'DryRun',
      scannedCategoryCount: 'ScannedCategoryCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      categoryId: 'number',
      categoryName: 'string',
      clearedRelationCount: 'number',
      clearedTableCount: 'number',
      clearedTableIds: { 'type': 'array', 'itemType': 'number' },
      dryRun: 'boolean',
      scannedCategoryCount: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.clearedTableIds)) {
      $dara.Model.validateArray(this.clearedTableIds);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ClearCategoryMountedTablesResponseBody extends $dara.Model {
  /**
   * @remarks
   * The clearing results.
   * 
   * This parameter is required.
   */
  data?: ClearCategoryMountedTablesResponseBodyData;
  /**
   * @remarks
   * The error code.
   * 
   * @example
   * UnknownError
   */
  errorCode?: string;
  /**
   * @remarks
   * The error message.
   * 
   * @example
   * UnknownError
   */
  errorMessage?: string;
  /**
   * @remarks
   * Id of the request
   * 
   * @example
   * 0C1CB646-1DE4-4AD0-B4A4-7D47DD52E931
   */
  requestId?: string;
  /**
   * @remarks
   * Indicates whether the request is successful. Valid values:
   * - **true**: The request is successful.
   * - **false**: The request fails.
   * 
   * @example
   * true
   */
  success?: boolean;
  static names(): { [key: string]: string } {
    return {
      data: 'Data',
      errorCode: 'ErrorCode',
      errorMessage: 'ErrorMessage',
      requestId: 'RequestId',
      success: 'Success',
    };
  }

  static types(): { [key: string]: any } {
    return {
      data: ClearCategoryMountedTablesResponseBodyData,
      errorCode: 'string',
      errorMessage: 'string',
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

