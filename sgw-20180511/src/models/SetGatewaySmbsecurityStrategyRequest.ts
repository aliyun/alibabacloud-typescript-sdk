// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class SetGatewaySMBSecurityStrategyRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the gateway.
   * 
   * This parameter is required.
   * 
   * @example
   * gw-0001xv7je3580031***
   */
  gatewayId?: string;
  /**
   * @remarks
   * The security level. Valid values:
   * - ClientNegotiated: client negotiation
   * - EnforceSigning: enforced signing
   * 
   * @example
   * EnforceSigning
   */
  securityStrategy?: string;
  securityToken?: string;
  /**
   * @remarks
   * The SMB encryption level. Valid values:
   * 
   * - ClientNegotiated: client negotiation
   * - EnforceEncryption: enforced encryption (AES-128-CCM)
   * 
   * @example
   * EnforceEncryption
   */
  smbEncryptStrategy?: string;
  static names(): { [key: string]: string } {
    return {
      gatewayId: 'GatewayId',
      securityStrategy: 'SecurityStrategy',
      securityToken: 'SecurityToken',
      smbEncryptStrategy: 'SmbEncryptStrategy',
    };
  }

  static types(): { [key: string]: any } {
    return {
      gatewayId: 'string',
      securityStrategy: 'string',
      securityToken: 'string',
      smbEncryptStrategy: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

