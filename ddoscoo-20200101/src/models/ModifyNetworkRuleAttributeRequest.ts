// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ModifyNetworkRuleAttributeRequest extends $dara.Model {
  /**
   * @remarks
   * The advanced settings for the port forwarding rule. Specify the settings as a JSON string. The structure is described below.
   * The structure of \`TcpConfig\` is as follows:
   * 
   * - **PersistenceTimeout**: An integer. This parameter is required. The timeout period for session persistence. Unit: seconds. Valid values: **30** to **3600**. The default value is **0**, which disables session persistence.
   * 
   * - **Synproxy**: A string. This parameter is required. The status of the False Source setting for the DDoS mitigation policy. Valid values: \`off\` and \`on\`.
   * 
   * - **NodataConn**: A string. This parameter is required. The status of the Empty Connection setting for the DDoS mitigation policy. Valid values: \`off\` and \`on\`.
   * 
   * - **Sla**: A struct. This parameter is required. The configuration for destination rate limiting. For more information, see the \`Sla\` section below.
   * 
   * - **Slimit**: A struct. This parameter is required. The configuration for source rate limiting. For more information, see the \`Slimit\` section below.
   * 
   * - **PayloadLen**: A struct. This parameter is required. The packet length filter configuration. For more information, see the \`PayloadLen\` section below.
   * 
   * The structure of \`Sla\` is as follows:
   * 
   * - **Cps**: An integer. This parameter is required. The maximum number of new connections per second to a destination IP address. Valid values: 100 to 100,000.
   * 
   * - **Maxconn**: An integer. This parameter is required. The maximum number of concurrent connections to a destination IP address. Valid values: 1,000 to 1,000,000.
   * 
   * - **CpsEnable**: An integer. This parameter is required. Specifies whether to enable the limit on new connections. Valid values: 0 (disabled) and 1 (enabled). The default value is 1.
   * 
   * - **MaxconnEnable**: An integer. This parameter is required. Specifies whether to enable the limit on concurrent connections. Valid values: 0 (disabled) and 1 (enabled). The default value is 1.
   * 
   * The structure of \`Slimit\` is as follows:
   * 
   * - **Cps**: An integer. This parameter is required. The maximum number of new connections per second from a source IP address. Valid values: 1 to 50,000.
   * 
   * - **Maxconn**: An integer. This parameter is required. The maximum number of concurrent connections from a source IP address. Valid values: 1 to 50,000.
   * 
   * - **CpsEnable**: An integer. This parameter is required. Specifies whether to enable the limit on new connections. Valid values: 0 (disabled) and 1 (enabled). The default value is 1.
   * 
   * - **MaxconnEnable**: An integer. This parameter is required. Specifies whether to enable the limit on concurrent connections. Valid values: 0 (disabled) and 1 (enabled). The default value is 1.
   * 
   * - **CpsMode**: An integer. This parameter is required. The mode for the new connection rate limit from a source IP address. Valid values: 1 (off) and 2 (auto).
   * 
   * The structure of \`PayloadLen\` is as follows:
   * 
   * - **Min**: An integer. This parameter is required. The minimum packet length. Valid values: 0 to 1,500.
   * 
   * - **Max**: An integer. This parameter is required. The maximum packet length. Valid values: 0 to 1,500.
   * 
   * This parameter is required.
   * 
   * @example
   * {"Slimit":{"CpsEnable":1,"MaxconnEnable":1,"Cps":1,"Maxconn":1},"Sla":{"CpsEnable":1,"MaxconnEnable":1,"Cps":100,"Maxconn":1000},"PayloadLen":{"Min":0,"Max":1500}}
   */
  config?: string;
  /**
   * @remarks
   * The forwarding protocol. Valid values:
   * 
   * - **tcp**
   * 
   * - **udp**
   * 
   * This parameter is required.
   * 
   * @example
   * tcp
   */
  forwardProtocol?: string;
  /**
   * @remarks
   * The forwarding port.
   * 
   * This parameter is required.
   * 
   * @example
   * 8080
   */
  frontendPort?: number;
  /**
   * @remarks
   * The ID of the Anti-DDoS Pro or Anti-DDoS Premium instance.
   * 
   * > Call [DescribeInstanceIds](https://help.aliyun.com/document_detail/157459.html) to query the IDs of all Anti-DDoS Pro and Anti-DDoS Premium instances.
   * 
   * This parameter is required.
   * 
   * @example
   * ddoscoo-cn-mp91j1ao****
   */
  instanceId?: string;
  /**
   * @remarks
   * The module for Layer 7 port support. The default value is sla. Valid value:
   * 
   * **sla**: Speed Limit for Destination
   * 
   * @example
   * sla
   */
  module?: string;
  static names(): { [key: string]: string } {
    return {
      config: 'Config',
      forwardProtocol: 'ForwardProtocol',
      frontendPort: 'FrontendPort',
      instanceId: 'InstanceId',
      module: 'Module',
    };
  }

  static types(): { [key: string]: any } {
    return {
      config: 'string',
      forwardProtocol: 'string',
      frontendPort: 'number',
      instanceId: 'string',
      module: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

