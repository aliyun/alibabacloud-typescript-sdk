// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { Deployment } from "./Deployment";


export class CreateDeploymentResponseBody extends $dara.Model {
  /**
   * @remarks
   * The response data.
   * 
   * - If success is true, the created job information is returned.
   * 
   * - If success is false, an empty value is returned.
   */
  data?: Deployment;
  /**
   * @remarks
   * The error code.
   * 
   * - If success is false, the business error code is returned.
   * 
   * - If success is true, an empty value is returned.
   * 
   * @example
   * "400"
   */
  errorCode?: string;
  /**
   * @remarks
   * The error message.
   * 
   * - If success is false, the business error message is returned.
   * 
   * - If success is true, an empty value is returned.
   * 
   * @example
   * "password wrong"
   */
  errorMessage?: string;
  /**
   * @remarks
   * The business status code, which is fixed to 200. The success field indicates whether the request is successful.
   * 
   * @example
   * 200
   */
  httpCode?: number;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * CBC799F0-AS7S-1D30-8A4F-882ED4DD****
   */
  requestId?: string;
  /**
   * @remarks
   * Indicates whether the request is successful.
   * 
   * @example
   * true
   */
  success?: boolean;
  static names(): { [key: string]: string } {
    return {
      data: 'data',
      errorCode: 'errorCode',
      errorMessage: 'errorMessage',
      httpCode: 'httpCode',
      requestId: 'requestId',
      success: 'success',
    };
  }

  static types(): { [key: string]: any } {
    return {
      data: Deployment,
      errorCode: 'string',
      errorMessage: 'string',
      httpCode: 'number',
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

