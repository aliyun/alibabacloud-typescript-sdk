// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateAppDatabaseRecordResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The record returned by the operation. The fields depend on the destination table.
   * 
   * @example
   * {"id":"c45ac3e8-e885-4b8f-91c9-b5b9a3103c21","title":"Recycled paper bags","slug":"paper-bag","status":"draft","revision":3}
   */
  record?: { [key: string]: any };
  /**
   * @remarks
   * Indicates whether the record was updated by the request.
   * 
   * @example
   * true
   */
  updated?: boolean;
  static names(): { [key: string]: string } {
    return {
      record: 'Record',
      updated: 'Updated',
    };
  }

  static types(): { [key: string]: any } {
    return {
      record: { 'type': 'map', 'keyType': 'string', 'valueType': 'any' },
      updated: 'boolean',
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

export class UpdateAppDatabaseRecordResponseBody extends $dara.Model {
  /**
   * @remarks
   * The error code returned if the request fails.
   * 
   * @example
   * SITE_ACCESS_DENIED
   */
  code?: string;
  /**
   * @remarks
   * The result of updating the site content record.
   */
  data?: UpdateAppDatabaseRecordResponseBodyData;
  /**
   * @remarks
   * The error message returned if the request fails.
   * 
   * @example
   * You are not authorized to access the destination site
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
   * Indicates whether the request was successful. For batch operations, you must also check the processing result of each record.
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
      data: UpdateAppDatabaseRecordResponseBodyData,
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

