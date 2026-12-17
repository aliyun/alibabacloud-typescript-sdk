// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class AddResolverRuleRequestEdgeDnsClusters extends $dara.Model {
  /**
   * @remarks
   * The ID of the self-managed DNS cluster.
   * 
   * @example
   * ec-1234567890123456789
   */
  clusterId?: string;
  static names(): { [key: string]: string } {
    return {
      clusterId: 'ClusterId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      clusterId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class AddResolverRuleRequestForwardIp extends $dara.Model {
  /**
   * @remarks
   * The IP address of the forwarding destination.
   * > IP addresses in the following CIDR blocks are reserved for the system and cannot be configured as IP addresses of the external DNS system: 100.100.2.136 to 100.100.2.138, and 100.100.2.116 to 100.100.2.118.
   * 
   * This parameter is required.
   * 
   * @example
   * 172.16.XX.XX
   */
  ip?: string;
  /**
   * @remarks
   * The port number of the forwarding destination.
   * 
   * This parameter is required.
   * 
   * @example
   * 8080
   */
  port?: number;
  static names(): { [key: string]: string } {
    return {
      ip: 'Ip',
      port: 'Port',
    };
  }

  static types(): { [key: string]: any } {
    return {
      ip: 'string',
      port: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class AddResolverRuleRequestVpcs extends $dara.Model {
  /**
   * @remarks
   * The ID of the region where the VPC resides.
   * 
   * @example
   * cn-shenzhen
   */
  regionId?: string;
  /**
   * @remarks
   * The ID of the VPC.
   * 
   * @example
   * vpc-bp1abcdefghijklmno
   */
  vpcId?: string;
  /**
   * @remarks
   * The type of the VPC.
   * 
   * @example
   * STANDARD
   */
  vpcType?: string;
  /**
   * @remarks
   * The ID of the user to which the VPC belongs.
   * 
   * @example
   * 1344387
   */
  vpcUserId?: number;
  static names(): { [key: string]: string } {
    return {
      regionId: 'RegionId',
      vpcId: 'VpcId',
      vpcType: 'VpcType',
      vpcUserId: 'VpcUserId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      regionId: 'string',
      vpcId: 'string',
      vpcType: 'string',
      vpcUserId: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class AddResolverRuleRequest extends $dara.Model {
  /**
   * @remarks
   * The list of self-managed DNS clusters associated with the forwarding rule.
   */
  edgeDnsClusters?: AddResolverRuleRequestEdgeDnsClusters[];
  /**
   * @remarks
   * The ID of the outbound endpoint. The outbound endpoint is used to forward DNS query traffic to the IP addresses specified in the destination IP address list.
   * 
   * @example
   * hr****
   */
  endpointId?: string;
  /**
   * @remarks
   * The IP addresses and ports of the external DNS system. The IP addresses and ports of the destination servers to which DNS query traffic is forwarded. You can specify up to **6** IP addresses and ports. Both private and private IP addresses are supported.
   * > If the external DNS server you specify uses a private IP address and the ECS instances in the VPC of the outbound endpoint do not have private IP addresses, activate a NAT gateway and configure SNAT entries for the VPC NAT gateway.
   * 
   * This parameter is required.
   */
  forwardIp?: AddResolverRuleRequestForwardIp[];
  /**
   * @remarks
   * The language of the response. Valid values:
   * 
   * - zh: Chinese.
   * 
   * - en: English.
   * 
   * Default value: en.
   * 
   * @example
   * en
   */
  lang?: string;
  /**
   * @remarks
   * The name of the forwarding rule. Specify a name based on your business requirements and the business meaning.
   * 
   * @example
   * test
   */
  name?: string;
  /**
   * @remarks
   * The type of the forwarding rule. Valid values:
   * - OUTBOUND: Forwards DNS queries to external IP addresses. Currently, this is the only supported value.
   * > You cannot change this value after the forwarding rule is created.
   * 
   * @example
   * OUTBOUND
   */
  type?: string;
  /**
   * @remarks
   * The list of VPCs associated with the forwarding rule.
   */
  vpcs?: AddResolverRuleRequestVpcs[];
  /**
   * @remarks
   * The domain name (zone) for which DNS resolution requests need to be forwarded.
   * 
   * > You cannot change this value after the forwarding rule is created.
   * 
   * This parameter is required.
   * 
   * @example
   * example.com
   */
  zoneName?: string;
  static names(): { [key: string]: string } {
    return {
      edgeDnsClusters: 'EdgeDnsClusters',
      endpointId: 'EndpointId',
      forwardIp: 'ForwardIp',
      lang: 'Lang',
      name: 'Name',
      type: 'Type',
      vpcs: 'Vpcs',
      zoneName: 'ZoneName',
    };
  }

  static types(): { [key: string]: any } {
    return {
      edgeDnsClusters: { 'type': 'array', 'itemType': AddResolverRuleRequestEdgeDnsClusters },
      endpointId: 'string',
      forwardIp: { 'type': 'array', 'itemType': AddResolverRuleRequestForwardIp },
      lang: 'string',
      name: 'string',
      type: 'string',
      vpcs: { 'type': 'array', 'itemType': AddResolverRuleRequestVpcs },
      zoneName: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.edgeDnsClusters)) {
      $dara.Model.validateArray(this.edgeDnsClusters);
    }
    if(Array.isArray(this.forwardIp)) {
      $dara.Model.validateArray(this.forwardIp);
    }
    if(Array.isArray(this.vpcs)) {
      $dara.Model.validateArray(this.vpcs);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

