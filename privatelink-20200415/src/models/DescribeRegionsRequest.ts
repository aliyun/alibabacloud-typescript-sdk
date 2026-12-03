// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeRegionsRequest extends $dara.Model {
  /**
   * @remarks
   * The region ID.
   * 
   * @example
   * cn-hangzhou
   */
  regionId?: string;
  /**
   * @remarks
   * The EPS resource type. The regions supported by PrivateLink vary based on the EPS resource type. You can specify an EPS resource type when you query the regions supported by PrivateLink. Valid values:
   * 
   * - **slb** (default): Classic Load Balancer (CLB) for load balancing.
   * - **alb**: Application Load Balancer (ALB) for load balancing.
   * - **nlb**: Network Load Balancer (NLB) for load balancing.
   * - **gwlb**: Gateway Load Balancer (GWLB) for load balancing.
   * 
   * - **ALL**: All the preceding EPS resource types.
   * 
   * @example
   * slb
   */
  serviceResourceType?: string;
  static names(): { [key: string]: string } {
    return {
      regionId: 'RegionId',
      serviceResourceType: 'ServiceResourceType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      regionId: 'string',
      serviceResourceType: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

