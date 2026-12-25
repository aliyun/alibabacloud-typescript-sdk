// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateEndpointRequestArns extends $dara.Model {
  /**
   * @remarks
   * The target UID for role assumption. It must match the UID in the RoleArn. The first element in the chain must equal the requester\"s UID.
   * 
   * This parameter is required.
   * 
   * @example
   * 1120678159775212
   */
  assumeRoleFor?: string;
  /**
   * @remarks
   * The ARN of the RAM role. Format: acs:ram::{uid}:role/{roleName}.
   * 
   * This parameter is required.
   * 
   * @example
   * acs:ram::1120678159775212:role/kvcachestore-vscreader
   */
  roleArn?: string;
  /**
   * @remarks
   * The role type. The first element in the chain is service, and the remaining elements are user.
   * 
   * This parameter is required.
   * 
   * @example
   * service
   */
  roleType?: string;
  static names(): { [key: string]: string } {
    return {
      assumeRoleFor: 'AssumeRoleFor',
      roleArn: 'RoleArn',
      roleType: 'RoleType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      assumeRoleFor: 'string',
      roleArn: 'string',
      roleType: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateEndpointRequest extends $dara.Model {
  /**
   * @remarks
   * The cross-account authorization role chain, which contains 2 to 5 elements. This parameter is required for cross-account access. For same-account access, leave this parameter empty to use the service-linked role (SLR). The target account is the AssumeRoleFor value at the end of the chain.
   */
  arns?: CreateEndpointRequestArns[];
  /**
   * @remarks
   * The client token used as an identifier for the request.
   * 
   * @example
   * YOUR_CLIENT_TOKEN
   */
  clientToken?: string;
  /**
   * @remarks
   * The pool ID.
   * 
   * This parameter is required.
   * 
   * @example
   * kvcs-pool-xxx
   */
  poolId?: string;
  /**
   * @remarks
   * The region ID.
   * 
   * This parameter is required.
   * 
   * @example
   * cn-hangzhou
   */
  regionId?: string;
  /**
   * @remarks
   * The list of security group IDs in your VPC. You can specify 1 to 16 security groups. These security groups are used to attach the endpoint elastic network interface controllers (NICs).
   * 
   * This parameter is required.
   */
  securityGroupIds?: string[];
  /**
   * @remarks
   * The ID of the vSwitch in your VPC. The vSwitch must belong to the specified VpcId, and its zone should match the zone ID of the pool. The endpoint elastic network interface (ENI) is created in this subnet.
   * 
   * This parameter is required.
   * 
   * @example
   * vsw-2vcd7v9tl76z7oghud1be
   */
  vSwitchId?: string;
  /**
   * @remarks
   * The ID of the VPC where your compute instance resides. The user-side PrivateLink endpoint is created in this VPC.
   * 
   * This parameter is required.
   * 
   * @example
   * vpc-25j1ugcab
   */
  vpcId?: string;
  static names(): { [key: string]: string } {
    return {
      arns: 'Arns',
      clientToken: 'ClientToken',
      poolId: 'PoolId',
      regionId: 'RegionId',
      securityGroupIds: 'SecurityGroupIds',
      vSwitchId: 'VSwitchId',
      vpcId: 'VpcId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      arns: { 'type': 'array', 'itemType': CreateEndpointRequestArns },
      clientToken: 'string',
      poolId: 'string',
      regionId: 'string',
      securityGroupIds: { 'type': 'array', 'itemType': 'string' },
      vSwitchId: 'string',
      vpcId: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.arns)) {
      $dara.Model.validateArray(this.arns);
    }
    if(Array.isArray(this.securityGroupIds)) {
      $dara.Model.validateArray(this.securityGroupIds);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

