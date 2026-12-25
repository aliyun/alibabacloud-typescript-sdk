// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeGatewayADInfoResponseBody extends $dara.Model {
  /**
   * @remarks
   * The status code. A status code of 200 indicates that the request is successful.
   * 
   * @example
   * 200
   */
  code?: string;
  /**
   * @remarks
   * The domain name used to connect to the AD server.
   * 
   * @example
   * ad.aliyundoc.com
   */
  domainName?: string;
  /**
   * @remarks
   * Indicates whether the AD server is enabled. Valid values:
   * 
   * - true: The AD server is enabled.
   * 
   * - false: The AD server is disabled.
   * 
   * @example
   * true
   */
  isEnabled?: boolean;
  /**
   * @remarks
   * The description of the request result.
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
   * BB2D3121-8271-5DD7-9957-D52433FF****
   */
  requestId?: string;
  /**
   * @remarks
   * The IP address of the AD server.
   * 
   * @example
   * `47.101.**.**`*
   */
  serverIp?: string;
  /**
   * @remarks
   * The call result. Valid values:
   * - true: The request is successful.                                
   * - false: The request failed.
   * 
   * @example
   * true
   */
  success?: boolean;
  /**
   * @remarks
   * The domain administrator username.
   * 
   * @example
   * administrator
   */
  username?: string;
  static names(): { [key: string]: string } {
    return {
      code: 'Code',
      domainName: 'DomainName',
      isEnabled: 'IsEnabled',
      message: 'Message',
      requestId: 'RequestId',
      serverIp: 'ServerIp',
      success: 'Success',
      username: 'Username',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'string',
      domainName: 'string',
      isEnabled: 'boolean',
      message: 'string',
      requestId: 'string',
      serverIp: 'string',
      success: 'boolean',
      username: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

