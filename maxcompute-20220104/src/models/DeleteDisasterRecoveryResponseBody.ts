// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DeleteDisasterRecoveryResponseBody extends $dara.Model {
  /**
   * @remarks
   * The returned data. The value is success if the request is processed successfully. This value is also returned if the project passes the tenant ownership check but has no disaster recovery configuration.
   * 
   * @example
   * success
   */
  data?: string;
  /**
   * @remarks
   * The error code returned when the request fails. For example, if you request to disable disaster recovery while it is being initialized, ILLEGAL_REQUEST is returned.
   * 
   * @example
   * ILLEGAL_REQUEST
   */
  errorCode?: string;
  /**
   * @remarks
   * The error message returned when the request fails.
   * 
   * @example
   * Can\"t delete project disaster recovery when it is initialing
   */
  errorMsg?: string;
  /**
   * @remarks
   * The HTTP status code of the request. The value is 200 if the request is successful, or 400 if disaster recovery is being initialized.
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
      data: 'string',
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

