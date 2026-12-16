// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateIpv6EgressOnlyRuleRequest extends $dara.Model {
  /**
   * @remarks
   * The client token that is used to ensure the idempotence of the request.
   * 
   * You can use the client to generate the value, but you must make sure that the value is unique among different requests. The token can contain only ASCII characters and cannot exceed 64 characters in length.
   * 
   * > If you do not specify this parameter, the system automatically uses the RequestId of the API request as the ClientToken. The RequestId of each API request is unique.
   * 
   * @example
   * 0c593ea1-3bea-11e9-b96b-88e9fe637760
   */
  clientToken?: string;
  /**
   * @remarks
   * The description of the egress-only rule.
   * 
   * The description must be 0 to 256 characters in length, and cannot start with `http://` or `https://`.
   * 
   * @example
   * ruledescription
   */
  description?: string;
  /**
   * @remarks
   * Specifies whether to perform a dry run without executing the actual request.
   */
  dryRun?: boolean;
  /**
   * @remarks
   * The ID of the IPv6 address for which you want to configure the egress-only rule.
   * 
   * - The IPv6 address must be attached to a resource, such as elastic network interface controllers (NICs). You cannot create an egress-only rule for an IPv6 address that is not attached to any resource. Otherwise, the system returns the OperationUnsupported.EgressOnlyRuleOnFreeIpv6Instance error.
   * - You cannot create an egress-only rule for a unique local address (ULA) or a private network GUA. Otherwise, the system returns the OperationUnsupported.ULA or OperationUnsupported.PrivateGUA error.
   * 
   * This parameter is required.
   * 
   * @example
   * ipv6-hp3nxjkfxn5pnhgl5****
   */
  instanceId?: string;
  /**
   * @remarks
   * The type of the instance for which you want to create an egress-only rule.
   * 
   * Set the value to **Ipv6Address**, which specifies an IPv6 address. This is the default value.
   * 
   * @example
   * Ipv6Address
   */
  instanceType?: string;
  /**
   * @remarks
   * The instance ID of the IPv6 gateway.
   * 
   * This parameter is required.
   * 
   * @example
   * ipv6gw-hp3c2paq0ywauasza****
   */
  ipv6GatewayId?: string;
  /**
   * @remarks
   * The name of the egress-only rule.
   * 
   * The name must be 0 to 128 characters in length, and cannot start with `http://` or `https://`.
   * 
   * @example
   * rulename
   */
  name?: string;
  ownerAccount?: string;
  ownerId?: number;
  /**
   * @remarks
   * The region ID of the IPv6 gateway.
   * 
   * You can call the [DescribeRegions](https://help.aliyun.com/document_detail/36063.html) operation to query region IDs.
   * 
   * This parameter is required.
   * 
   * @example
   * cn-huhehaote
   */
  regionId?: string;
  resourceOwnerAccount?: string;
  resourceOwnerId?: number;
  static names(): { [key: string]: string } {
    return {
      clientToken: 'ClientToken',
      description: 'Description',
      dryRun: 'DryRun',
      instanceId: 'InstanceId',
      instanceType: 'InstanceType',
      ipv6GatewayId: 'Ipv6GatewayId',
      name: 'Name',
      ownerAccount: 'OwnerAccount',
      ownerId: 'OwnerId',
      regionId: 'RegionId',
      resourceOwnerAccount: 'ResourceOwnerAccount',
      resourceOwnerId: 'ResourceOwnerId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      clientToken: 'string',
      description: 'string',
      dryRun: 'boolean',
      instanceId: 'string',
      instanceType: 'string',
      ipv6GatewayId: 'string',
      name: 'string',
      ownerAccount: 'string',
      ownerId: 'number',
      regionId: 'string',
      resourceOwnerAccount: 'string',
      resourceOwnerId: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

