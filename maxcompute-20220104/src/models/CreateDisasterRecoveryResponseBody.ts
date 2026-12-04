// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateDisasterRecoveryResponseBody extends $dara.Model {
  /**
   * @remarks
   * The zone-disaster recovery configuration ID of the project returned after the creation succeeds. The data type is long.
   * 
   * @example
   * 12345
   */
  data?: number;
  /**
   * @remarks
   * The error code returned when the request fails. For example, ILLEGAL_ARGUMENT is returned when the region of the project cannot be determined.
   * 
   * @example
   * ILLEGAL_ARGUMENT
   */
  errorCode?: string;
  /**
   * @remarks
   * The error message returned when the request fails.
   * 
   * @example
   * region parameter is required for project disaster recovery
   */
  errorMsg?: string;
  /**
   * @remarks
   * The HTTP status code of the request. The value is 200 if the creation succeeds.
   * 
   * @example
   * 200
   */
  httpCode?: number;
  /**
   * @remarks
   * The unique identifier of the request. You can provide this value for troubleshooting.
   * 
   * @example
   * 00000000-0000-4000-8000-000000000001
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
      data: 'number',
      errorCode: 'string',
      errorMsg: 'string',
      httpCode: 'number',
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

