// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpsertDataPermissionGranularityRowsResponseBody extends $dara.Model {
  /**
   * @remarks
   * The unique identifier of the permission granularity corresponding to this write operation.
   * 
   * @example
   * dpgran_01j8example001
   */
  granularityId?: string;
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
   * Indicates whether the request is successful. A value of true indicates a successful response. If the request fails, an error response is returned.
   * 
   * @example
   * true
   */
  success?: boolean;
  /**
   * @remarks
   * The total number of authorization data rows in the managed authorization table after this write operation is completed.
   * 
   * @example
   * 25
   */
  totalCount?: number;
  /**
   * @remarks
   * The number of authorization data rows that are successfully inserted or updated in this request.
   * 
   * @example
   * 2
   */
  upsertedCount?: number;
  static names(): { [key: string]: string } {
    return {
      granularityId: 'GranularityId',
      requestId: 'RequestId',
      success: 'Success',
      totalCount: 'TotalCount',
      upsertedCount: 'UpsertedCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      granularityId: 'string',
      requestId: 'string',
      success: 'boolean',
      totalCount: 'number',
      upsertedCount: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

