// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeGatewaySMBSecurityStrategyResponseBody extends $dara.Model {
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
   * 395B1136-982E-4F95-BDCE-7323FFEF499E
   */
  requestId?: string;
  /**
   * @remarks
   * The security level. Valid values:
   * - ClientNegotiated: Client negotiation.
   * - EnforceSigning: Enforced signing.
   * 
   * @example
   * ClientNegotiated
   */
  securityStrategy?: string;
  /**
   * @remarks
   * The SMB encryption level. Valid values:
   * 
   * - ClientNegotiated: Client negotiation.
   * - EnforceEncryption: Enforced encryption (AES-128-CCM).
   * 
   * @example
   * ClientNegotiated
   */
  smbEncryptStrategy?: string;
  /**
   * @remarks
   * Indicates whether the request is successful. Valid values:
   * 
   * - true: Successful.
   * 
   * - false: Failed.
   * 
   * @example
   * true
   */
  success?: boolean;
  static names(): { [key: string]: string } {
    return {
      code: 'Code',
      message: 'Message',
      requestId: 'RequestId',
      securityStrategy: 'SecurityStrategy',
      smbEncryptStrategy: 'SmbEncryptStrategy',
      success: 'Success',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'string',
      message: 'string',
      requestId: 'string',
      securityStrategy: 'string',
      smbEncryptStrategy: 'string',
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

