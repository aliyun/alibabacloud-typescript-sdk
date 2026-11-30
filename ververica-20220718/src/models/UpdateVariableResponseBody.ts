// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { Variable } from "./Variable";


export class UpdateVariableResponseBody extends $dara.Model {
  /**
   * @remarks
   * The detailed information about access denial. This field is returned when the user does not have the required permissions to perform the operation.
   * 
   * @example
   * “”
   */
  accessDeniedDetail?: string;
  /**
   * @remarks
   * The structure of the updated variable.
   */
  data?: Variable;
  /**
   * @remarks
   * The business error code. This field is not empty when success is false and is empty when success is true.
   * 
   * @example
   * ""
   */
  errorCode?: string;
  /**
   * @remarks
   * The business error message. This field is not empty when success is false and is empty when success is true.
   * 
   * @example
   * ""
   */
  errorMessage?: string;
  /**
   * @remarks
   * The business status code. The value is always 200. The success field indicates whether the request was successful.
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
   * 1EF03B0C-F44F-47AD-BB48-D002D0F7B8C9
   */
  requestId?: string;
  /**
   * @remarks
   * Indicates whether the request was successful.
   * 
   * @example
   * true
   */
  success?: boolean;
  static names(): { [key: string]: string } {
    return {
      accessDeniedDetail: 'accessDeniedDetail',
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
      accessDeniedDetail: 'string',
      data: Variable,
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

