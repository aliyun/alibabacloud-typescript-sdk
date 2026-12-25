// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class SetGatewayDNSRequest extends $dara.Model {
  /**
   * @remarks
   * The IP addresses of the DNS servers. If you specify multiple IP addresses, separate them with commas.
   * 
   * This parameter is required.
   * 
   * @example
   * 100.100.XX.XX,100.100.XX.XX
   */
  dnsServer?: string;
  /**
   * @remarks
   * The gateway ID.
   * 
   * This parameter is required.
   * 
   * @example
   * gw-000c6hshwukkbryp****
   */
  gatewayId?: string;
  securityToken?: string;
  static names(): { [key: string]: string } {
    return {
      dnsServer: 'DnsServer',
      gatewayId: 'GatewayId',
      securityToken: 'SecurityToken',
    };
  }

  static types(): { [key: string]: any } {
    return {
      dnsServer: 'string',
      gatewayId: 'string',
      securityToken: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

