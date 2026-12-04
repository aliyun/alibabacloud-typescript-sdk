// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class SwitchCrossRegionReplicationResponseBody extends $dara.Model {
  /**
   * @remarks
   * The value ok returned when the request is processed successfully. This value is returned when the switchover is completed, the project has no replication tasks, or the tasks have already been switched.
   * 
   * @example
   * ok
   */
  data?: string;
  /**
   * @remarks
   * The error code returned when the request fails.
   * 
   * @example
   * NO_PERMISSION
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
   * The HTTP status code of the request. The value is 200 if the request succeeds.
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

