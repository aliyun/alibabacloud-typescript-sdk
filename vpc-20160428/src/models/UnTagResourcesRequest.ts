// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UnTagResourcesRequest extends $dara.Model {
  /**
   * @remarks
   * Specifies whether to remove all tags from the resources. Valid values:
   * - **true**: Removes all tags from the resources.
   * - **false** (default): Does not remove all tags from the resources.
   * 
   * @example
   * false
   */
  all?: boolean;
  ownerAccount?: string;
  ownerId?: number;
  /**
   * @remarks
   * The region ID of the resources.
   * 
   * You can call the [DescribeRegions](https://help.aliyun.com/document_detail/36063.html) operation to query region IDs.
   * 
   * This parameter is required.
   * 
   * @example
   * cn-hangzhou
   */
  regionId?: string;
  /**
   * @remarks
   * The resource IDs. You can specify up to 50 resource IDs.
   * 
   * This parameter is required.
   * 
   * @example
   * vpc-bp16qjewdsunr41m1****
   */
  resourceId?: string[];
  resourceOwnerAccount?: string;
  resourceOwnerId?: number;
  /**
   * @remarks
   * The resource type. Valid values:
   * - **VPC**: virtual private cloud (VPC) instances
   * - **VSWITCH**: vSwitch instances
   * - **ROUTETABLE**: route table instances
   * - **EIP**: elastic IP address instances
   * - **VPNGATEWAY**: VPN gateway instances
   * - **NATGATEWAY**: NAT gateway instances
   * - **COMMONBANDWIDTHPACKAGE**: Internet Shared Bandwidth instances
   * - **PREFIXLIST**: prefix list instances
   * - **PUBLICIPADDRESSPOOL**: IPAM pool instances
   * - **IPV4GATEWAY**: IPv4 gateway instances
   * - **IPV6GATEWAY**: IPv6 gateway instances
   * - **NETWORKACL**: network ACL instances
   * - **TRAFFICMIRRORFILTER**: traffic mirror filter instances
   * - **TRAFFICMIRRORSESSION**: traffic mirror session instances
   * - **FLOWLOG**: flow log instances
   * - **HAVIP**: high-availability virtual IP address instances
   * - **DHCPOPTIONSSET**: DHCP options set instances
   * - **GATEWAYENDPOINT**: gateway endpoint instances
   * - **IPV6ADDRESS**: IPv6 address instances
   * 
   * > Resource type values are case-insensitive.
   * 
   * This parameter is required.
   * 
   * @example
   * VPC
   */
  resourceType?: string;
  /**
   * @remarks
   * The tag keys to remove. You can specify up to 20 tag keys.
   * 
   * A tag key can be up to 128 characters in length and can be an empty string. It cannot start with `aliyun` or `acs:`, and cannot contain `http://` or `https://`.
   * 
   * @example
   * FinanceDept
   */
  tagKey?: string[];
  static names(): { [key: string]: string } {
    return {
      all: 'All',
      ownerAccount: 'OwnerAccount',
      ownerId: 'OwnerId',
      regionId: 'RegionId',
      resourceId: 'ResourceId',
      resourceOwnerAccount: 'ResourceOwnerAccount',
      resourceOwnerId: 'ResourceOwnerId',
      resourceType: 'ResourceType',
      tagKey: 'TagKey',
    };
  }

  static types(): { [key: string]: any } {
    return {
      all: 'boolean',
      ownerAccount: 'string',
      ownerId: 'number',
      regionId: 'string',
      resourceId: { 'type': 'array', 'itemType': 'string' },
      resourceOwnerAccount: 'string',
      resourceOwnerId: 'number',
      resourceType: 'string',
      tagKey: { 'type': 'array', 'itemType': 'string' },
    };
  }

  validate() {
    if(Array.isArray(this.resourceId)) {
      $dara.Model.validateArray(this.resourceId);
    }
    if(Array.isArray(this.tagKey)) {
      $dara.Model.validateArray(this.tagKey);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

