// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class SimplyAddInstanceResponseBodyInstance extends $dara.Model {
  /**
   * @remarks
   * The connection endpoint of the instance.
   * 
   * @example
   * 192.168.XXX.XXX
   */
  host?: string;
  /**
   * @remarks
   * The instance ID in DMS.
   * 
   * @example
   * 188****
   */
  instanceId?: string;
  /**
   * @remarks
   * The connection port of the instance.
   * 
   * @example
   * 5432
   */
  port?: string;
  static names(): { [key: string]: string } {
    return {
      host: 'Host',
      instanceId: 'InstanceId',
      port: 'Port',
    };
  }

  static types(): { [key: string]: any } {
    return {
      host: 'string',
      instanceId: 'string',
      port: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class SimplyAddInstanceResponseBody extends $dara.Model {
  /**
   * @remarks
   * The error code. Take note of the following items:
   * 
   * - If the request is successful, the **ErrorCode** parameter is not returned.
   * - If the request fails, the **ErrorCode** parameter is returned. For more information, see **Error codes** below the sample response.
   * 
   * @example
   * 403
   */
  errorCode?: string;
  /**
   * @remarks
   * The error message.
   * 
   * @example
   * UnknownError
   */
  errorMessage?: string;
  /**
   * @remarks
   * The instance details.
   */
  instance?: SimplyAddInstanceResponseBodyInstance;
  /**
   * @remarks
   * The request ID. It is the unique identifier of the request and is used to locate logs and troubleshoot issues.
   * 
   * @example
   * 7FAD400F-7A5C-4193-8F9A-39D86C4F0231
   */
  requestId?: string;
  /**
   * @remarks
   * Indicates whether the request was successful. Valid values:
   * 
   * - **true**: The request was successful.
   * 
   * - **false**: The request failed.
   * 
   * @example
   * true
   */
  success?: boolean;
  static names(): { [key: string]: string } {
    return {
      errorCode: 'ErrorCode',
      errorMessage: 'ErrorMessage',
      instance: 'Instance',
      requestId: 'RequestId',
      success: 'Success',
    };
  }

  static types(): { [key: string]: any } {
    return {
      errorCode: 'string',
      errorMessage: 'string',
      instance: SimplyAddInstanceResponseBodyInstance,
      requestId: 'string',
      success: 'boolean',
    };
  }

  validate() {
    if(this.instance && typeof (this.instance as any).validate === 'function') {
      (this.instance as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

