// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { Lock } from "./Lock";


export class GetDeploymentDraftLockResponseBody extends $dara.Model {
  /**
   * @remarks
   * The data structure of the edit lock.
   */
  data?: Lock;
  /**
   * @remarks
   * - If the value of the success parameter is false, an error code is returned.
   *  
   * - If the value of the success parameter is true, null is returned.
   * 
   * @example
   * ""
   */
  errorCode?: string;
  /**
   * @remarks
   * - If the value of the success parameter is false, an error message is returned.
   * 
   * - If the value of the success parameter is true, null is returned.
   * 
   * @example
   * ""
   */
  errorMessage?: string;
  /**
   * @remarks
   * The business status code. If the value is not empty and is not 200, the request fails.
   * 
   * @example
   * 200
   */
  httpCode?: number;
  /**
   * @remarks
   * The ID of the request.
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
      data: Lock,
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

