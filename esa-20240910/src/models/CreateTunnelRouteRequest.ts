// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateTunnelRouteRequest extends $dara.Model {
  /**
   * @remarks
   * The description. It can be up to 512 characters in length.
   * 
   * @example
   * Production cluster
   */
  description?: string;
  /**
   * @remarks
   * The cloud resource identifier. For ECS, ALB, NLB, CLB, and ENI, this is the instance ID, up to 128 characters in length. For OSS, this is the bucket name, up to 128 characters in length. For IpTarget, this is the destination IP address in the VPC, up to 64 characters in length. For VpcDomain, this is the domain name that can be parsed in the VPC. For RDS, this is the internal endpoint of ApsaraDB RDS, up to 256 characters in length.
   * 
   * This parameter is required.
   * 
   * @example
   * i-bp1xxxxxxxx
   */
  endpoint?: string;
  /**
   * @remarks
   * The region where the cloud resource is located.
   * 
   * This parameter is required.
   * 
   * @example
   * cn-hangzhou
   */
  region?: string;
  /**
   * @remarks
   * The cloud resource type.
   * 
   * This parameter is required.
   * 
   * @example
   * ECS
   */
  type?: string;
  /**
   * @remarks
   * The vSwitch IDs. For IpTarget, VpcDomain, and RDS, you must specify 1 to 8 vSwitch IDs, each 1 to 64 characters in length. For other types, you can only omit this parameter or pass an empty array.
   * 
   * @example
   * ["vsw-bp1xxxxxxxx"]
   */
  vSwitchIds?: string[];
  /**
   * @remarks
   * The VPC ID. This parameter is required only when Type is set to IpTarget, VpcDomain, or RDS.
   * 
   * @example
   * vpc-bp1xxxxxxxx
   */
  vpcId?: string;
  /**
   * @remarks
   * The VPC tunnel ID.
   * 
   * This parameter is required.
   * 
   * @example
   * 1234567890
   */
  vpcTunnelId?: number;
  static names(): { [key: string]: string } {
    return {
      description: 'Description',
      endpoint: 'Endpoint',
      region: 'Region',
      type: 'Type',
      vSwitchIds: 'VSwitchIds',
      vpcId: 'VpcId',
      vpcTunnelId: 'VpcTunnelId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      description: 'string',
      endpoint: 'string',
      region: 'string',
      type: 'string',
      vSwitchIds: { 'type': 'array', 'itemType': 'string' },
      vpcId: 'string',
      vpcTunnelId: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.vSwitchIds)) {
      $dara.Model.validateArray(this.vSwitchIds);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

