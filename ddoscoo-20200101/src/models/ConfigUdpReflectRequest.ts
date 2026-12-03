// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ConfigUdpReflectRequest extends $dara.Model {
  /**
   * @remarks
   * The configuration of the UDP reflection attack attack prevention protection policy to add.
   * 
   * This parameter is a string that represents a JSON structure transformed into a character string. The JSON structure contains the following field:
   * 
   * - **UdpSports**: Array type. Required. The UDP reflection source ports to block. Example: `[17,19]`.
   * 
   *     Block the following source ports that are commonly used in UDP reflection attacks:
   * 
   *     - UDP 17: QOTD reflection attacks
   *     - UDP 19: CharGEN reflection attacks
   *     - UDP 69: TFTP reflection attacks
   *     - UDP 111: Portmap reflection attacks
   *     - UDP 123: NTP reflection attacks
   *     - UDP 137: NetBIOS reflection attacks
   *     - UDP 161: SNMPv2 reflection attacks
   *     - UDP 389: CLDAP reflection attacks
   *     - UDP 1194: OpenVPN reflection attacks
   *     - UDP 1900: SSDP reflection attacks
   *     - UDP 3389: RDP reflection attacks
   *     - UDP 11211: Memcached reflection attacks
   * 
   * This parameter is required.
   * 
   * @example
   * {\"UdpSports\":[17,19]}
   */
  config?: string;
  /**
   * @remarks
   * The ID of the Anti-DDoS Pro or Anti-DDoS Premium instance to manage.
   * 
   * > You can invoke [DescribeInstanceIds](https://help.aliyun.com/document_detail/157459.html) to query the IDs of all Anti-DDoS Pro or Anti-DDoS Premium instances.
   * 
   * This parameter is required.
   * 
   * @example
   * ddoscoo-cn-i7m25564****
   */
  instanceId?: string;
  /**
   * @remarks
   * The region ID of the Anti-DDoS Pro or Anti-DDoS Premium instance. Valid values:
   * 
   * - **cn-hangzhou** (default): the Chinese mainland, which indicates an Anti-DDoS Pro instance.
   * - **ap-southeast-1**: outside the Chinese mainland, which indicates an Anti-DDoS Premium instance.
   * 
   * @example
   * cn-hangzhou
   */
  regionId?: string;
  static names(): { [key: string]: string } {
    return {
      config: 'Config',
      instanceId: 'InstanceId',
      regionId: 'RegionId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      config: 'string',
      instanceId: 'string',
      regionId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

