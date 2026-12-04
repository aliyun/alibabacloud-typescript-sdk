// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateIpamResourceCidrRequestResource extends $dara.Model {
  /**
   * @remarks
   * The CIDR block of the resource to be moved. Only IPv4 CIDR blocks are supported. IPv6 CIDR blocks cannot be moved.
   * 
   * @example
   * 192.168.1.0/24
   */
  resourceCidr?: string;
  /**
   * @remarks
   * The instance ID of the resource to shift. Only VPC-type resources support the shift operation. vSwitch-type resources shift together with the VPC-type resources.
   * 
   * @example
   * vpc-bp16qjewdsunr41m1****
   */
  resourceId?: string;
  static names(): { [key: string]: string } {
    return {
      resourceCidr: 'ResourceCidr',
      resourceId: 'ResourceId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      resourceCidr: 'string',
      resourceId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class UpdateIpamResourceCidrRequest extends $dara.Model {
  /**
   * @remarks
   * The client token that is used to ensure the idempotence of the request. You can use the client to generate the value, but you must ensure that it is unique among different requests. The client token can contain only ASCII characters.
   * 
   * > If you do not specify this parameter, the system automatically uses the RequestId of the API request as the ClientToken. The RequestId of each API request is different.
   * 
   * @example
   * 123e4567-e89b-12d3-a456-426655440000
   */
  clientToken?: string;
  /**
   * @remarks
   * The instance ID of the current IPAM scope to which the resource belongs. Only IPAM scopes of the private network type are supported.
   * 
   * This parameter is required.
   * 
   * @example
   * ipam-scope-glfmcyldpm8lsy****
   */
  currentIpamScopeId?: string;
  /**
   * @remarks
   * The instance ID of the destination IPAM scope to which you want to shift the resource. Only IPAM scopes of the private network type are supported.
   * 
   * This parameter is required.
   * 
   * @example
   * ipam-scope-8wiontzmiy6cg0****
   */
  destinationIpamScopeId?: string;
  /**
   * @remarks
   * Specifies whether to perform a dry run. Valid values:
   * 
   * - **true**: performs a dry run without moving the resources. The system checks the required parameters, request format, and service limits. If the request fails the check, the corresponding error is returned. If the request passes the check, the `DryRunOperation` error code is returned.
   * - **false** (default): sends the actual request. If the request passes the check, an HTTP 2xx status code is returned and the operation is performed.
   * 
   * @example
   * false
   */
  dryRun?: boolean;
  ownerAccount?: string;
  ownerId?: number;
  /**
   * @remarks
   * The ID of the region where IPAM is hosted. You can call the [DescribeRegions](https://help.aliyun.com/document_detail/36063.html) operation to query the region ID.
   * 
   * This parameter is required.
   * 
   * @example
   * cn-hangzhou
   */
  regionId?: string;
  /**
   * @remarks
   * The list of resources to be moved. You can move up to 20 resources in a single request.
   * 
   * This parameter is required.
   */
  resource?: UpdateIpamResourceCidrRequestResource[];
  resourceOwnerAccount?: string;
  resourceOwnerId?: number;
  static names(): { [key: string]: string } {
    return {
      clientToken: 'ClientToken',
      currentIpamScopeId: 'CurrentIpamScopeId',
      destinationIpamScopeId: 'DestinationIpamScopeId',
      dryRun: 'DryRun',
      ownerAccount: 'OwnerAccount',
      ownerId: 'OwnerId',
      regionId: 'RegionId',
      resource: 'Resource',
      resourceOwnerAccount: 'ResourceOwnerAccount',
      resourceOwnerId: 'ResourceOwnerId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      clientToken: 'string',
      currentIpamScopeId: 'string',
      destinationIpamScopeId: 'string',
      dryRun: 'boolean',
      ownerAccount: 'string',
      ownerId: 'number',
      regionId: 'string',
      resource: { 'type': 'array', 'itemType': UpdateIpamResourceCidrRequestResource },
      resourceOwnerAccount: 'string',
      resourceOwnerId: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.resource)) {
      $dara.Model.validateArray(this.resource);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

