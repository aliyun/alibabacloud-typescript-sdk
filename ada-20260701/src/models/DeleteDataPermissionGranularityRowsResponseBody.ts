// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DeleteDataPermissionGranularityRowsResponseBody extends $dara.Model {
  /**
   * @remarks
   * The actual number of authorization rows deleted from the managed authorization table in this request.
   * 
   * @example
   * 2
   */
  deletedCount?: number;
  /**
   * @remarks
   * The unique identifier of the permission granularity corresponding to this deletion.
   * 
   * @example
   * dpgran_01j8example001
   */
  granularityId?: string;
  /**
   * @remarks
   * The unique identifier of the request, which is used to associate the request with server logs.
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
  /**
   * @remarks
   * The total number of remaining authorization rows in the managed authorization table after this deletion.
   * 
   * @example
   * 23
   */
  totalCount?: number;
  static names(): { [key: string]: string } {
    return {
      deletedCount: 'DeletedCount',
      granularityId: 'GranularityId',
      requestId: 'RequestId',
      success: 'Success',
      totalCount: 'TotalCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      deletedCount: 'number',
      granularityId: 'string',
      requestId: 'string',
      success: 'boolean',
      totalCount: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

