// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class OperateOdpsCatalogResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The body string returned by the catalog. The specific structure is determined by the target API operation.
   * 
   * @example
   * {"semanticSpecs":[]}
   */
  body?: string;
  /**
   * @remarks
   * The HTTP response headers returned by the catalog. The key is the header name and the value is the corresponding string.
   * 
   * @example
   * {"Content-Type":"application/json; charset=utf-8"}
   */
  headers?: { [key: string]: string };
  /**
   * @remarks
   * The HTTP status text of the catalog response. This field can be empty if the response does not provide a status text.
   * 
   * @example
   * OK
   */
  message?: string;
  /**
   * @remarks
   * The HTTP status code returned by the catalog API operation.
   * 
   * @example
   * 200
   */
  statusCode?: number;
  static names(): { [key: string]: string } {
    return {
      body: 'body',
      headers: 'headers',
      message: 'message',
      statusCode: 'statusCode',
    };
  }

  static types(): { [key: string]: any } {
    return {
      body: 'string',
      headers: { 'type': 'map', 'keyType': 'string', 'valueType': 'string' },
      message: 'string',
      statusCode: 'number',
    };
  }

  validate() {
    if(this.headers) {
      $dara.Model.validateMap(this.headers);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class OperateOdpsCatalogResponseBody extends $dara.Model {
  /**
   * @remarks
   * The response returned when the catalog API operation is successfully executed, including the HTTP status code, status text, response headers, and body.
   */
  data?: OperateOdpsCatalogResponseBodyData;
  /**
   * @remarks
   * The error code returned when the request fails.
   * 
   * @example
   * AccessDenied
   */
  errorCode?: string;
  /**
   * @remarks
   * The error message returned when the request fails.
   * 
   * @example
   * Access denied.
   */
  errorMsg?: string;
  /**
   * @remarks
   * The HTTP status code in the API result. You can omit this field when the call is successful. For the status code of the catalog, see data.statusCode.
   * 
   * @example
   * 403
   */
  httpCode?: number;
  /**
   * @remarks
   * The unique identifier of the API request, which can be used to troubleshoot call issues.
   * 
   * @example
   * 3B5C4DB9-6E9F-4D68-9BA1-4E516A7B42CE
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      data: 'data',
      errorCode: 'errorCode',
      errorMsg: 'errorMsg',
      httpCode: 'httpCode',
      requestId: 'requestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      data: OperateOdpsCatalogResponseBodyData,
      errorCode: 'string',
      errorMsg: 'string',
      httpCode: 'number',
      requestId: 'string',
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

