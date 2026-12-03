// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ModifyPortRequest extends $dara.Model {
  /**
   * @remarks
   * The origin server port. Valid values: **0** to **65535**.
   * 
   * This parameter is required.
   * 
   * @example
   * 55
   */
  backendPort?: string;
  /**
   * @remarks
   * The forwarding port. Valid values: **0** to **65535**.
   * 
   * This parameter is required.
   * 
   * @example
   * 55
   */
  frontendPort?: string;
  /**
   * @remarks
   * The type of the forwarding protocol. Valid values:
   * 
   * - **tcp**: TCP protocol.
   * 
   * - **udp**: UDP protocol.
   * 
   * This parameter is required.
   * 
   * @example
   * tcp
   */
  frontendProtocol?: string;
  /**
   * @remarks
   * The ID of the Anti-DDoS Proxy instance to which the port forwarding rule belongs.
   * 
   * > You can call [DescribeInstanceIds](https://help.aliyun.com/document_detail/157459.html) to query the IDs of all Anti-DDoS Proxy instances.
   * 
   * This parameter is required.
   * 
   * @example
   * ddoscoo-cn-st21zbyq****
   */
  instanceId?: string;
  /**
   * @remarks
   * Indicates whether the traffic diversion switch is on. Valid values:
   * 
   * - **0**: off.
   * 
   * - **1**: on.
   * 
   * @example
   * 0
   */
  proxyEnable?: number;
  /**
   * @remarks
   * The IP addresses of origin servers.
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

