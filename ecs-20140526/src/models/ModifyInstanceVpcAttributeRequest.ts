// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ModifyInstanceVpcAttributeRequest extends $dara.Model {
  /**
   * @remarks
   * The instance ID.
   * 
   * > When you call this operation, the ECS instance must be in the **Stopped** (`Stopped`) state. For other limits on the instance, read the **Operation description** section carefully.
   * 
   * This parameter is required.
   * 
   * @example
   * i-bp1iudwa5b1tqag1****
   */
  instanceId?: string;
  ownerAccount?: string;
  ownerId?: number;
  /**
   * @remarks
   * The new private IP address.
   * 
   * > The PrivateIpAddress parameter depends on the VSwitchId parameter. The specified IP address must fall within the CIDR block of the vSwitch.
   * 
   * Default value: If you do not specify this parameter, an IP address is randomly assigned from the CIDR block of the vSwitch.
   * 
   * @example
   * `172.17.**.**`
   */
  privateIpAddress?: string;
  resourceOwnerAccount?: string;
  resourceOwnerId?: number;
  /**
   * @remarks
   * The list of security group IDs to which the instance is added after its VPC is modified. This parameter is required only when the VpcId parameter is specified.
   * 
   * - The VPC to which the security groups belong must be the same as the destination VPC.
   * - You can specify one or more security groups to which the instance is added after the modification. The number of security groups is subject to the limits on the number of security groups to which an instance can be added. For more information about the limits, see [Limits](~~25412#SecurityGroupQuota1~~).
   * - The security groups in the list must be of the same type.
   * - You can switch the type of the security groups.
   *           When you switch the security group type for an ECS instance, you must fully understand the differences in the configuration of the security group rules for the two types of security groups to avoid affecting the network of the instance. For more information, see [Overview of security groups](https://help.aliyun.com/document_detail/25387.html).
   * 
   * @example
   * ["sg-o6w9l8bc8dgmkw87****"]
   */
  securityGroupId?: string[];
  /**
   * @remarks
   * The vSwitch ID.
   * 
   * - If the specified ID is the current vSwitch of the instance, the vSwitch of the instance remains unchanged.
   * - If the specified ID is a new vSwitch and the VpcId parameter is empty, the old and new vSwitches must belong to the same zone and the same VPC.
   * - If the VpcId parameter is not empty, the specified vSwitch ID must belong to the VPC specified by VpcId and be in the same zone as the original vSwitch.
   * 
   * This parameter is required.
   * 
   * @example
   * vsw-bp1s5fnvk4gn3tw12****
   */
  vSwitchId?: string;
  /**
   * @remarks
   * The destination VPC ID.
   * 
   * @example
   * vpc-bp1vwnn14rqpyiczj****
   */
  vpcId?: string;
  static names(): { [key: string]: string } {
    return {
      instanceId: 'InstanceId',
      ownerAccount: 'OwnerAccount',
      ownerId: 'OwnerId',
      privateIpAddress: 'PrivateIpAddress',
      resourceOwnerAccount: 'ResourceOwnerAccount',
      resourceOwnerId: 'ResourceOwnerId',
      securityGroupId: 'SecurityGroupId',
      vSwitchId: 'VSwitchId',
      vpcId: 'VpcId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      instanceId: 'string',
      ownerAccount: 'string',
      ownerId: 'number',
      privateIpAddress: 'string',
      resourceOwnerAccount: 'string',
      resourceOwnerId: 'number',
      securityGroupId: { 'type': 'array', 'itemType': 'string' },
      vSwitchId: 'string',
      vpcId: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.securityGroupId)) {
      $dara.Model.validateArray(this.securityGroupId);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

