// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateNetworkRulesRequest extends $dara.Model {
  /**
   * @remarks
   * The IP forwarding mode. Valid values:
   * 
   * - **v6tov4**: forwards requests from IPv6 clients to IPv4 origin servers.
   * - **fnat**: forwards requests to origin servers that use the same IP version as the clients. Specifically, requests from IPv4 clients are forwarded to IPv4 origin servers, and requests from IPv6 clients are forwarded to IPv6 origin servers.
   * 
   * @example
   * fnat
   */
  ipMode?: string;
  /**
   * @remarks
   * The details of the port forwarding rules, expressed as a string in JSON format. The structure is as follows:
   * - **InstanceId**: String type, required. The Anti-DDoS Pro or Anti-DDoS Premium instance ID.
   * - **Protocol**: String type, required. The forwarding protocol type. Valid values: **tcp** and **udp**.
   * - **FrontendPort**: Integer type, required. The redirection port.
   * - **BackendPort**: Integer type, required. The origin server port.
   * - **RealServers**: JSON array type, required. The IP addresses of the origin server. A maximum of 20 IP addresses are supported.
   * 
   * This parameter is required.
   * 
   * @example
   * [{"InstanceId":"ddoscoo-cn-mp91j1ao****","Protocol":"tcp","FrontendPort":8080,"BackendPort":8080,"RealServers":["1.1.1.1","2.2.2.2"]}]
   */
  networkRules?: string;
  static names(): { [key: string]: string } {
    return {
      ipMode: 'IpMode',
      networkRules: 'NetworkRules',
    };
  }

  static types(): { [key: string]: any } {
    return {
      ipMode: 'string',
      networkRules: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

