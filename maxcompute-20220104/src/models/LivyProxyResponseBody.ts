// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class LivyProxyResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The HTTP response body returned by the Livy server, encoded in Base64.
   * 
   * @example
   * eyJpZCI6MCwic3RhdGUiOiJpZGxlIiwia2luZCI6InB5c3BhcmsifQ==
   */
  body?: string;
  /**
   * @remarks
   * The HTTP status code returned by the Livy server.
   * 
   * @example
   * 200
   */
  code?: number;
  /**
   * @remarks
   * The HTTP response headers returned by the Livy server.
   * 
   * @example
   * {"Content-Type":"application/json"}
   */
  headers?: { [key: string]: string };
  static names(): { [key: string]: string } {
    return {
      body: 'body',
      code: 'code',
      headers: 'headers',
    };
  }

  static types(): { [key: string]: any } {
    return {
      body: 'string',
      code: 'number',
      headers: { 'type': 'map', 'keyType': 'string', 'valueType': 'string' },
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

export class LivyProxyResponseBody extends $dara.Model {
  /**
   * @remarks
   * The status code, response headers, and response body returned by the Livy server.
   */
  data?: LivyProxyResponseBodyData;
  /**
   * @remarks
   * The error code returned when the API request fails.
   * 
   * @example
   * Bad Request
   */
  errorCode?: string;
  /**
   * @remarks
   * The error message returned when the API request fails.
   * 
   * @example
   * Invalid request parameter.
   */
  errorMsg?: string;
  /**
   * @remarks
   * The HTTP status code of the API request.
   * 
   * @example
   * 200
   */
  httpCode?: number;
  /**
   * @remarks
   * The unique identifier of the request.
   * 
   * @example
   * 688003E1-D1B4-5468-957E-2FFB3AC8D79B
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
      data: LivyProxyResponseBodyData,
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

