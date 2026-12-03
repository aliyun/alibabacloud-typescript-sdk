// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ConfigLayer4RuleBakModeRequest extends $dara.Model {
  /**
   * @remarks
   * The back-to-origin mode. Valid values:
   * - **0**: The default back-to-origin mode. Anti-DDoS Pro or Anti-DDoS Premium forwards service traffic to the origin server IP address that you specified when you called [CreateNetworkRules](https://help.aliyun.com/document_detail/157482.html) to create the port forwarding rule.
   * - **1**: The origin redundancy mode. Anti-DDoS Pro or Anti-DDoS Premium forwards service traffic to the primary origin server IP address or secondary origin server IP address that you configured by calling [ConfigLayer4RulePolicy](https://help.aliyun.com/document_detail/312684.html).
   * 
   * This parameter is required.
   * 
   * @example
   * 1
   */
  bakMode?: string;
  /**
   * @remarks
   * The port forwarding rule to configure.
   * 
   * This parameter is a string converted from a JSON array. Each element in the JSON array represents a created port forwarding rule. You can configure up to one port forwarding rule at a time.
   * 
   * > You can call [DescribeNetworkRules](https://help.aliyun.com/document_detail/157484.html) to query all created port forwarding rules.
   * 
   * Each port forwarding rule contains the following fields:
   * 
   * - **InstanceId**: String type. Required. The ID of the Anti-DDoS Pro or Anti-DDoS Premium instance.
   * - **Protocol**: String type. Required. The forwarding protocol type. Valid values: **tcp**, **udp**.
   * - **FrontendPort**: Integer type. Required. The Redirection Port.
   * 
   * This parameter is required.
   * 
   * @example
   * [{\"InstanceId\":\"ddosDip-sg-4hr2b3l****\",\"FrontendPort\":2020,\"Protocol\":\"udp\"}]
   */
  listeners?: string;
  static names(): { [key: string]: string } {
    return {
      bakMode: 'BakMode',
      listeners: 'Listeners',
    };
  }

  static types(): { [key: string]: any } {
    return {
      bakMode: 'string',
      listeners: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

