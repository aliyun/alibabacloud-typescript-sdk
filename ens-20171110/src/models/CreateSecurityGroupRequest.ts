// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateSecurityGroupRequestPermissions extends $dara.Model {
  /**
   * @remarks
   * The description of the security group rule. The description must be 2 to 256 characters in length and cannot start with http:// or https://.
   * 
   * @example
   * testDescription
   */
  description?: string;
  /**
   * @remarks
   * The destination IPv4 CIDR block. You can specify an IP address range in CIDR format or IPv4 format.
   * 
   * @example
   * 0.0.0.0/0
   */
  destCidrIp?: string;
  /**
   * @remarks
   * The authorization direction. Valid values:
   * - egress: outbound.
   * - ingress: inbound.
   * 
   * This parameter is required.
   * 
   * @example
   * ingress
   */
  direction?: string;
  /**
   * @remarks
   * The protocol type. Valid values:
   * - TCP: TCP.
   * - UDP: UDP.
   * - ICMP: ICMP.
   * - ALL: all protocols.
   * 
   * This parameter is required.
   * 
   * @example
   * TCP
   */
  ipProtocol?: string;
  /**
   * @remarks
   * The destination IPv6 address or CIDR block.
   * 
   * @example
   * 2001:db8:1234:1a00::/56
   */
  ipv6DestCidrIp?: string;
  /**
   * @remarks
   * The source IPv6 address or CIDR block.
   * 
   * @example
   * 2001:db8:1234:1a00::/56
   */
  ipv6SourceCidrIp?: string;
  /**
   * @remarks
   * The access permissions. Valid values:
   * - Accept: allow access.
   * - Drop: deny access.
   * 
   * This parameter is required.
   * 
   * @example
   * Accept
   */
  policy?: string;
  /**
   * @remarks
   * The destination port range for the protocol specified in the security group rule. Valid values:
   * - For TCP or UDP: 1 to 65535. Separate the start port and the end port with a forward slash (/). Example: 1/200.
   * - For ICMP: -1/-1.
   * - For ALL: -1/-1.
   * 
   * This parameter is required.
   * 
   * @example
   * 80/80
   */
  portRange?: string;
  /**
   * @remarks
   * The priority of the security group rule. A smaller value indicates a higher priority. Valid values: 1 to 100.
   * 
   * This parameter is required.
   * 
   * @example
   * 1
   */
  priority?: number;
  /**
   * @remarks
   * The source IPv4 CIDR block. You can specify an IP address range in CIDR format or IPv4 format.
   * 
   * @example
   * 0.0.0.0/0
   */
  sourceCidrIp?: string;
  /**
   * @remarks
   * The source port range for the protocol specified in the security group rule. Valid values:
   * - For TCP or UDP: 1 to 65535. Separate the start port and the end port with a forward slash (/). Example: 1/200.
   * - For ICMP: -1/-1.
   * - For ALL: -1/-1.
   * 
   * @example
   * 22/22
   */
  sourcePortRange?: string;
  static names(): { [key: string]: string } {
    return {
      description: 'Description',
      destCidrIp: 'DestCidrIp',
      direction: 'Direction',
      ipProtocol: 'IpProtocol',
      ipv6DestCidrIp: 'Ipv6DestCidrIp',
      ipv6SourceCidrIp: 'Ipv6SourceCidrIp',
      policy: 'Policy',
      portRange: 'PortRange',
      priority: 'Priority',
      sourceCidrIp: 'SourceCidrIp',
      sourcePortRange: 'SourcePortRange',
    };
  }

  static types(): { [key: string]: any } {
    return {
      description: 'string',
      destCidrIp: 'string',
      direction: 'string',
      ipProtocol: 'string',
      ipv6DestCidrIp: 'string',
      ipv6SourceCidrIp: 'string',
      policy: 'string',
      portRange: 'string',
      priority: 'number',
      sourceCidrIp: 'string',
      sourcePortRange: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateSecurityGroupRequest extends $dara.Model {
  /**
   * @remarks
   * The description of the security group. The description must be 2 to 256 characters in length. It must start with a letter or a Chinese character and cannot start with http:// or https://.
   * 
   * @example
   * testDescription
   */
  description?: string;
  /**
   * @remarks
   * The security group rules. Array length: 0 to 200.
   */
  permissions?: CreateSecurityGroupRequestPermissions[];
  /**
   * @remarks
   * The name of the security group. The name must be 2 to 128 characters in length and can contain letters, digits, colons (:), underscores (_), and hyphens (-). It must start with a letter or a Chinese character and cannot start with http:// or https://. Default value: empty.
   * 
   * @example
   * Dcdn1:2_3-4
   */
  securityGroupName?: string;
  static names(): { [key: string]: string } {
    return {
      description: 'Description',
      permissions: 'Permissions',
      securityGroupName: 'SecurityGroupName',
    };
  }

  static types(): { [key: string]: any } {
    return {
      description: 'string',
      permissions: { 'type': 'array', 'itemType': CreateSecurityGroupRequestPermissions },
      securityGroupName: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.permissions)) {
      $dara.Model.validateArray(this.permissions);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

