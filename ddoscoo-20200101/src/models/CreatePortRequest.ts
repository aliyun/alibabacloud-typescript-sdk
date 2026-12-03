// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreatePortRequest extends $dara.Model {
  /**
   * @remarks
   * The origin server port. Valid values: **0** to **65535**.
   * 
   * @example
   * 55
   */
  backendPort?: string;
  /**
   * @remarks
   * The redirection port. Valid values: **0** to **65535**.
   * 
   * This parameter is required.
   * 
   * @example
   * 55
   */
  frontendPort?: string;
  /**
   * @remarks
   * The forwarding protocol type. Valid values:
   * 
   * - **tcp**: TCP
   * - **udp**: UDP
   * 
   * This parameter is required.
   * 
   * @example
   * tcp
   */
  frontendProtocol?: string;
  /**
   * @remarks
   * The ID of the Anti-DDoS Pro or Anti-DDoS Premium instance to which the port forwarding rule belongs.
   * 
   * > You can call the [DescribeInstanceIds](https://help.aliyun.com/document_detail/157459.html) operation to query the IDs of all Anti-DDoS Pro or Anti-DDoS Premium instances.
   * 
   * This parameter is required.
   * 
   * @example
   * ddoscoo-cn-st21zbyq****
   */
  instanceId?: string;
  /**
   * @remarks
   * The IP forwarding mode. Valid values:
   * 
   * - **v6tov4**: The IP versions of the origin server and the client are the same. IPv4 client requests are forwarded to an IPv4 origin server, and IPv6 client requests are forwarded to an IPv6 origin server.
   * - **fnat**: IPv6 client requests are forwarded to an IPv4 origin server.
   * 
   * @example
   * fnat
   */
  ipMode?: string;
  /**
   * @remarks
   * Specifies whether to enable traffic redirection. Valid values:
   * - **0**: disabled
   * - **1**: enabled
   * 
   * @example
   * 0
   */
  proxyEnable?: number;
  /**
   * @remarks
   * The list of origin IP addresses.
   * 
   * This parameter is required.
   */
  realServers?: string[];
  static names(): { [key: string]: string } {
    return {
      backendPort: 'BackendPort',
      frontendPort: 'FrontendPort',
      frontendProtocol: 'FrontendProtocol',
      instanceId: 'InstanceId',
      ipMode: 'IpMode',
      proxyEnable: 'ProxyEnable',
      realServers: 'RealServers',
    };
  }

  static types(): { [key: string]: any } {
    return {
      backendPort: 'string',
      frontendPort: 'string',
      frontendProtocol: 'string',
      instanceId: 'string',
      ipMode: 'string',
      proxyEnable: 'number',
      realServers: { 'type': 'array', 'itemType': 'string' },
    };
  }

  validate() {
    if(Array.isArray(this.realServers)) {
      $dara.Model.validateArray(this.realServers);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

