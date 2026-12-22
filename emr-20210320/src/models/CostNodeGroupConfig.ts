// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { CostInstanceType } from "./CostInstanceType";


export class CostNodeGroupConfig extends $dara.Model {
  /**
   * @remarks
   * The list of instance types.
   */
  instanceTypes?: CostInstanceType[];
  /**
   * @remarks
   * The maximum number of nodes allowed.
   * 
   * @example
   * 100
   */
  maximalNodeCount?: number;
  /**
   * @remarks
   * The minimum number of nodes allowed.
   * 
   * @example
   * 0
   */
  minimalNodeCount?: number;
  /**
   * @remarks
   * The number of nodes.
   * 
   * @example
   * 1
   */
  nodeCount?: number;
  /**
   * @remarks
   * The name of the node group.
   * 
   * @example
   * master-1-1
   */
  nodeGroupName?: string;
  /**
   * @remarks
   * The node group type. Valid values:
   * - MASTER: management node group.
   * - CORE: storage node group.
   * - TASK: compute node group.
   * 
   * @example
   * CORE
   */
  nodeGroupType?: string;
  /**
   * @remarks
   * The billing method.
   * 
   * @example
   * PayAsYouGo
   */
  paymentType?: string;
  static names(): { [key: string]: string } {
    return {
      instanceTypes: 'InstanceTypes',
      maximalNodeCount: 'MaximalNodeCount',
      minimalNodeCount: 'MinimalNodeCount',
      nodeCount: 'NodeCount',
      nodeGroupName: 'NodeGroupName',
      nodeGroupType: 'NodeGroupType',
      paymentType: 'PaymentType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      instanceTypes: { 'type': 'array', 'itemType': CostInstanceType },
      maximalNodeCount: 'number',
      minimalNodeCount: 'number',
      nodeCount: 'number',
      nodeGroupName: 'string',
      nodeGroupType: 'string',
      paymentType: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.instanceTypes)) {
      $dara.Model.validateArray(this.instanceTypes);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

