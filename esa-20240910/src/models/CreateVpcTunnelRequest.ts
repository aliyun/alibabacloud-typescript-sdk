// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateVpcTunnelRequestRoutes extends $dara.Model {
  /**
   * @remarks
   * The description. The description can be up to 512 characters in length.
   * 
   * @example
   * Production cluster
   */
  description?: string;
  /**
   * @remarks
   * The identifier of the cloud resource. For ECS, ALB, NLB, CLB, and ENI, specify the instance ID, which can be up to 128 characters in length. For OSS, specify the bucket name, which can be up to 128 characters in length. For IpTarget, specify the destination IP address in the VPC, which can be up to 64 characters in length. For VpcDomain, specify the resolvable domain name in the VPC. For RDS, specify the internal network endpoint of ApsaraDB RDS, which can be up to 256 characters in length.
   * 
   * This parameter is required.
   * 
   * @example
   * i-bp1xxxxxxxx
   */
  endpoint?: string;
  /**
   * @remarks
   * The region where the cloud resource resides.
   * 
   * This parameter is required.
   * 
   * @example
   * cn-hangzhou
   */
  region?: string;
  /**
   * @remarks
   * The type of the cloud resource.
   * 
   * This parameter is required.
   * 
   * @example
   * ECS
   */
  type?: string;
  /**
   * @remarks
   * The list of vSwitch IDs. For IpTarget, VpcDomain, and RDS, you must specify 1 to 8 vSwitch IDs, each 1 to 64 characters in length. For other types, you can only omit this parameter or pass an empty array.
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
  static names(): { [key: string]: string } {
    return {
      description: 'Description',
      endpoint: 'Endpoint',
      region: 'Region',
      type: 'Type',
      vSwitchIds: 'VSwitchIds',
      vpcId: 'VpcId',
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

export class CreateVpcTunnelRequest extends $dara.Model {
  /**
   * @remarks
   * The description. The description can be up to 512 characters in length.
   * 
   * @example
   * Office VPC back-to-origin tunnel
   */
  description?: string;
  /**
   * @remarks
   * The name of the VPC tunnel. The name must be 1 to 128 characters in length, start with a letter, and contain only letters, digits, underscores, and hyphens.
   * 
   * This parameter is required.
   * 
   * @example
   * my-vpc-tunnel
   */
  name?: string;
  /**
   * @remarks
   * The list of tunnel routes. You can specify 1 to 20 routes.
   * 
   * This parameter is required.
   */
  routes?: CreateVpcTunnelRequestRoutes[];
  static names(): { [key: string]: string } {
    return {
      description: 'Description',
      name: 'Name',
      routes: 'Routes',
    };
  }

  static types(): { [key: string]: any } {
    return {
      description: 'string',
      name: 'string',
      routes: { 'type': 'array', 'itemType': CreateVpcTunnelRequestRoutes },
    };
  }

  validate() {
    if(Array.isArray(this.routes)) {
      $dara.Model.validateArray(this.routes);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

