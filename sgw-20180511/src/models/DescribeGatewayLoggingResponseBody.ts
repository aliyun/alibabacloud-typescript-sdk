// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeGatewayLoggingResponseBody extends $dara.Model {
  /**
   * @remarks
   * The status code. The status code 200 indicates that the request was successful.
   * 
   * @example
   * 200
   */
  code?: string;
  /**
   * @remarks
   * The logging status of the gateway. Valid values:
   * 
   * *   None: Logging is not configured for the gateway.
   * *   Enabled: Logging is enabled.
   * *   Disabled: Logging is disabled.
   * 
   * @example
   * Enabled
   */
  gatewayLoggingStatus?: string;
  /**
   * @remarks
   * The returned message.
   * 
   * @example
   * successful
   */
  message?: string;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * 17D08346-BD08-4107-BFBC-01A6AAD5F5FB
   */
  requestId?: string;
  /**
   * @remarks
   * The Logstore name.
   * 
   * @example
   * alex***
   */
  slsLogstore?: string;
  /**
   * @remarks
   * The project name.
   * 
   * @example
   * 123***
   */
  slsProject?: string;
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
      code: 'Code',
      gatewayLoggingStatus: 'GatewayLoggingStatus',
      message: 'Message',
      requestId: 'RequestId',
      slsLogstore: 'SlsLogstore',
      slsProject: 'SlsProject',
      success: 'Success',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'string',
      gatewayLoggingStatus: 'string',
      message: 'string',
      requestId: 'string',
      slsLogstore: 'string',
      slsProject: 'string',
      success: 'boolean',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

