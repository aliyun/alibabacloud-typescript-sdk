// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ReplaceDataPermissionUserGranularityRowsResponseBody extends $dara.Model {
  /**
   * @remarks
   * The number of authorization rows added in this overwrite operation compared to the original set.
   * 
   * @example
   * 1
   */
  addedCount?: number;
  /**
   * @remarks
   * The number of authorization rows for the user at this granularity after the overwrite operation.
   * 
   * @example
   * 2
   */
  currentRowCount?: number;
  /**
   * @remarks
   * The ID of the business system user corresponding to this overwrite operation.
   * 
   * @example
   * emp_001
   */
  customerUserId?: string;
  /**
   * @remarks
   * The unique identifier of the permission granularity corresponding to this overwrite operation.
   * 
   * @example
   * dpgran_01j8example001
   */
  granularityId?: string;
  /**
   * @remarks
   * The number of authorization rows for the user at this granularity before the overwrite operation.
   * 
   * @example
   * 1
   */
  previousRowCount?: number;
  /**
   * @remarks
   * The number of authorization rows removed in this overwrite operation compared to the original set.
   * 
   * @example
   * 0
   */
  removedCount?: number;
  /**
   * @remarks
   * The unique identifier of the request. It is used to associate the request with server logs.
   * 
   * @example
   * 0A1B2C3D-4E5F-6789-ABCD-EF0123456789
   */
  requestId?: string;
  /**
   * @remarks
   * Indicates whether the request is successful. A value of true indicates success. If the request fails, an error response is returned.
   * 
   * @example
   * true
   */
  success?: boolean;
  static names(): { [key: string]: string } {
    return {
      addedCount: 'AddedCount',
      currentRowCount: 'CurrentRowCount',
      customerUserId: 'CustomerUserId',
      granularityId: 'GranularityId',
      previousRowCount: 'PreviousRowCount',
      removedCount: 'RemovedCount',
      requestId: 'RequestId',
      success: 'Success',
    };
  }

  static types(): { [key: string]: any } {
    return {
      addedCount: 'number',
      currentRowCount: 'number',
      customerUserId: 'string',
      granularityId: 'string',
      previousRowCount: 'number',
      removedCount: 'number',
      requestId: 'string',
      success: 'boolean',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

