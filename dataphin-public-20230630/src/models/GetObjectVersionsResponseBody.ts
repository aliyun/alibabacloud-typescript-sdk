// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetObjectVersionsResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The version comment.
   * 
   * @example
   * Supplement payment criteria
   */
  comment?: string;
  /**
   * @remarks
   * Indicates whether the version is published.
   * 
   * @example
   * true
   */
  existPublished?: boolean;
  /**
   * @remarks
   * The creation time.
   * 
   * @example
   * 2026-12-18 10:00:00
   */
  gmtCreate?: string;
  /**
   * @remarks
   * The last modification time.
   * 
   * @example
   * 2026-12-18 10:15:00
   */
  gmtModified?: string;
  /**
   * @remarks
   * The version record ID.
   * 
   * @example
   * 902
   */
  id?: number;
  /**
   * @remarks
   * The ID of the object to which the version belongs.
   * 
   * @example
   * 223528
   */
  modelId?: number;
  /**
   * @remarks
   * The object type.
   * 
   * @example
   * ATOM_INDEX
   */
  oneDataType?: string;
  /**
   * @remarks
   * The ID of the tenant to which the object belongs.
   * 
   * @example
   * 10001
   */
  tenantId?: number;
  /**
   * @remarks
   * The ID of the version operator.
   * 
   * @example
   * 10001
   */
  userId?: string;
  /**
   * @remarks
   * The name of the version operator.
   * 
   * @example
   * Sample user
   */
  userName?: string;
  /**
   * @remarks
   * The object version number.
   * 
   * @example
   * 1
   */
  version?: string;
  static names(): { [key: string]: string } {
    return {
      comment: 'Comment',
      existPublished: 'ExistPublished',
      gmtCreate: 'GmtCreate',
      gmtModified: 'GmtModified',
      id: 'Id',
      modelId: 'ModelId',
      oneDataType: 'OneDataType',
      tenantId: 'TenantId',
      userId: 'UserId',
      userName: 'UserName',
      version: 'Version',
    };
  }

  static types(): { [key: string]: any } {
    return {
      comment: 'string',
      existPublished: 'boolean',
      gmtCreate: 'string',
      gmtModified: 'string',
      id: 'number',
      modelId: 'number',
      oneDataType: 'string',
      tenantId: 'number',
      userId: 'string',
      userName: 'string',
      version: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetObjectVersionsResponseBody extends $dara.Model {
  /**
   * @remarks
   * The error code. A value of OK indicates that the request is successful.
   * 
   * @example
   * OK
   */
  code?: string;
  /**
   * @remarks
   * The version list.
   */
  data?: GetObjectVersionsResponseBodyData[];
  /**
   * @remarks
   * The HTTP status code returned by the backend.
   * 
   * @example
   * 200
   */
  httpStatusCode?: number;
  /**
   * @remarks
   * The error message.
   * 
   * @example
   * successful
   */
  message?: string;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * 75DD06F8-1661-5A6E-B0A6-7E23133BDC60
   */
  requestId?: string;
  /**
   * @remarks
   * Indicates whether the request is successful.
   */
  success?: boolean;
  static names(): { [key: string]: string } {
    return {
      code: 'Code',
      data: 'Data',
      httpStatusCode: 'HttpStatusCode',
      message: 'Message',
      requestId: 'RequestId',
      success: 'Success',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'string',
      data: { 'type': 'array', 'itemType': GetObjectVersionsResponseBodyData },
      httpStatusCode: 'number',
      message: 'string',
      requestId: 'string',
      success: 'boolean',
    };
  }

  validate() {
    if(Array.isArray(this.data)) {
      $dara.Model.validateArray(this.data);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

