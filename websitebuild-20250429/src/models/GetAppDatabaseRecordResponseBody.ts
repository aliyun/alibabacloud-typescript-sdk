// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetAppDatabaseRecordResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The record returned by this operation. The fields depend on the target table.
   * 
   * @example
   * {"id":"c45ac3e8-e885-4b8f-91c9-b5b9a3103c21","title":"Recycled paper bag","slug":"paper-bag","status":"draft","revision":3}
   */
  record?: { [key: string]: any };
  static names(): { [key: string]: string } {
    return {
      record: 'Record',
    };
  }

  static types(): { [key: string]: any } {
    return {
      record: { 'type': 'map', 'keyType': 'string', 'valueType': 'any' },
    };
  }

  validate() {
    if(this.record) {
      $dara.Model.validateMap(this.record);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetAppDatabaseRecordResponseBody extends $dara.Model {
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
   * The result of querying a single site content record.
   */
  data?: GetAppDatabaseRecordResponseBodyData;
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
   * Indicates whether the request was successful. For batch operations, you should also check the processing result of each record.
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
      data: GetAppDatabaseRecordResponseBodyData,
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

