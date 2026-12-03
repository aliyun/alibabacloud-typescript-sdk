// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class QueryDataAnalysisGraphResponseBody extends $dara.Model {
  /**
   * @remarks
   * The payload of the graph query result. A full graph query returns an object that contains the ok and data fields. The data field contains the nodes (node list) and edges (edge list) fields. An incremental operation returns the result of the corresponding operation. For example, the datasources operation returns a pagination structure that includes the records, total, size, and page fields, and the domains operation returns a domains list.
   * 
   * @example
   * {"ok":true,"data":{"nodes":[],"edges":[]}}
   */
  data?: any;
  /**
   * @remarks
   * The error code. This field is not returned if the call is successful. If the call fails, a specific error code is returned to help identify the cause of the error.
   * 
   * @example
   * InvalidParameter
   */
  errorCode?: string;
  /**
   * @remarks
   * The error message. This field is not returned if the call is successful. If the call fails, a readable error description is returned.
   * 
   * @example
   * The specified parameter is invalid.
   */
  errorMsg?: string;
  /**
   * @remarks
   * The business status code. This field is not returned if the call is successful. If the call fails, the corresponding HTTP error code is returned, such as 400, 403, 404, or 500.
   * 
   * @example
   * 400
   */
  httpCode?: number;
  /**
   * @remarks
   * Indicates whether the call is successful. A value of true indicates success, and a value of false indicates failure. If the call fails, use the errorCode and errorMsg fields to identify the cause.
   */
  isSuccess?: boolean;
  /**
   * @remarks
   * Indicates whether the graph query is successful. A value of true indicates that the upstream graph service returned a successful result.
   */
  ok?: boolean;
  /**
   * @remarks
   * The request ID. This ID uniquely identifies the request and can be used for troubleshooting and log association.
   * 
   * @example
   * A3F5B7C9-1D2E-4F6A-8B9C-0D1E2F3A4B5C
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      data: 'data',
      errorCode: 'errorCode',
      errorMsg: 'errorMsg',
      httpCode: 'httpCode',
      isSuccess: 'isSuccess',
      ok: 'ok',
      requestId: 'requestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      data: 'any',
      errorCode: 'string',
      errorMsg: 'string',
      httpCode: 'number',
      isSuccess: 'boolean',
      ok: 'boolean',
      requestId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

