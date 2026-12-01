// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeReusableSlbRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the data plane cluster. You must specify either this parameter or ServiceMeshId, but not both.
   * 
   * @example
   * ca2cfe41fefeb489d9b9dba18a7c5****
   */
  k8sClusterId?: string;
  /**
   * @remarks
   * The type of the load balancer. Valid values:
   * 
   * - `clb`: Classic Load Balancer
   * 
   * - `nlb`: Network Load Balancer (NLB)
   * 
   * The default value is `clb`.
   * 
   * @example
   * clb
   */
  lbType?: string;
  /**
   * @remarks
   * The network type. Valid values:
   * 
   * - `intranet`: virtual private cloud (VPC)
   * 
   * - `internet`: Internet
   * 
   * This parameter is required.
   * 
   * @example
   * internet
   */
  networkType?: string;
  /**
   * @remarks
   * The ID of the ASM instance. You must specify either this parameter or K8sClusterId, but not both.
   * 
   * @example
   * cb8963379255149cb98c8686f274x****
   */
  serviceMeshId?: string;
  static names(): { [key: string]: string } {
    return {
      k8sClusterId: 'K8sClusterId',
      lbType: 'LbType',
      networkType: 'NetworkType',
      serviceMeshId: 'ServiceMeshId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      k8sClusterId: 'string',
      lbType: 'string',
      networkType: 'string',
      serviceMeshId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

