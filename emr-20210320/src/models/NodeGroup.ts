// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { CostOptimizedConfig } from "./CostOptimizedConfig";
import { DataDisk } from "./DataDisk";
import { PrivatePoolOptions } from "./PrivatePoolOptions";
import { SpotBidPrice } from "./SpotBidPrice";
import { NodeGroupStateChangeReason } from "./NodeGroupStateChangeReason";
import { SystemDisk } from "./SystemDisk";


export class NodeGroup extends $dara.Model {
  /**
   * @remarks
   * The security group IDs.
   * 
   * @example
   * ["sg-hp3abbae8lb6lmb1****"]
   */
  additionalSecurityGroupIds?: string[];
  /**
   * @remarks
   * Specifies whether to automatically create pay-as-you-go instances to meet the required number of ECS instances when the nodeResizeStrategy parameter is set to COST_OPTIMIZED and sufficient spot instances cannot be created due to price or inventory constraints.
   * 
   * @example
   * true
   */
  compensateWithOnDemand?: boolean;
  /**
   * @remarks
   * The configuration of the cost optimization mode.
   */
  costOptimizedConfig?: CostOptimizedConfig;
  /**
   * @remarks
   * The data cloud disks.
   */
  dataDisks?: DataDisk[];
  /**
   * @remarks
   * The deployment set strategy. Valid values:
   * - NONE: Does not use a deployment set.
   * - CLUSTER: Uses a cluster-level deployment set.
   * - NODE_GROUP: Uses a node group-level deployment set.
   * 
   * Default value: NONE.
   * 
   * @example
   * NONE
   */
  deploymentSetStrategy?: string;
  /**
   * @remarks
   * Specifies whether to enable graceful shutdown for components deployed on the node group. Valid values:
   * - true: Enables graceful shutdown.
   * - false: Disables graceful shutdown.
   * 
   * @example
   * false
   */
  gracefulShutdown?: boolean;
  /**
   * @remarks
   * The collection of instance types.
   * 
   * @example
   * ["ecs.g6.4xlarge"]
   */
  instanceTypes?: string[];
  /**
   * @remarks
   * The ID of the node group.
   * 
   * @example
   * ng-869471354ecd****
   */
  nodeGroupId?: string;
  /**
   * @remarks
   * The name of the node group.
   * 
   * @example
   * core-1
   */
  nodeGroupName?: string;
  /**
   * @remarks
   * The state of the node group.
   * 
   * @example
   * RESIZING
   */
  nodeGroupState?: string;
  /**
   * @remarks
   * The type of the node group. Valid values:
   * 
   * - MASTER: Master node.
   * - CORE: Core node.
   * - TASK: Task node.
   * - GATEWAY: Gateway node. This value is not supported for DATALAKE, OLAP, and DATASERVING.
   * 
   * @example
   * MASTER
   */
  nodeGroupType?: string;
  /**
   * @remarks
   * The node scale-out strategy. Valid values:
   * - COST_OPTIMIZED: Cost optimization strategy.
   * - PRIORITY: Priority strategy.
   * 
   * @example
   * PRIORITY
   */
  nodeResizeStrategy?: string;
  /**
   * @remarks
   * The billing method. Valid values:
   * - Subscription: Subscription.
   * - PayAsYouGo: Pay-as-you-go.
   * 
   * @example
   * Subscription
   */
  paymentType?: string;
  /**
   * @remarks
   * The private pool settings for the node group.
   */
  privatePoolOptions?: PrivatePoolOptions;
  /**
   * @remarks
   * The number of running nodes.
   * 
   * @example
   * 3
   */
  runningNodeCount?: number;
  /**
   * @remarks
   * The bid prices for spot instances. This parameter takes effect only when the SpotStrategy parameter is set to SpotWithPriceLimit. The number of array elements N ranges from 0 to 100.
   */
  spotBidPrices?: SpotBidPrice[];
  /**
   * @remarks
   * Specifies whether to enable spot instance replenishment. If this feature is enabled, the scaling group attempts to create new instances to replace spot instances that are about to be reclaimed when a system message about the reclamation is received. Valid values:
   * - true: Enables spot instance replenishment.
   * - false: Disables spot instance replenishment.
   * 
   * Default value: false.
   * 
   * @example
   * false
   */
  spotInstanceRemedy?: boolean;
  /**
   * @remarks
   * The usage policy for spot instances. Valid values:
   * 
   * - NoSpot: Does not use spot instances.
   * - SpotWithPriceLimit: Uses spot instances with a custom maximum price.
   * - SpotAsPriceGo: Uses spot instances with an automatically adjusted maximum price that does not exceed the price of pay-as-you-go instances.
   * 
   * Default value: NoSpot.
   * 
   * @example
   * NoSpot
   */
  spotStrategy?: string;
  /**
   * @remarks
   * The reason for the state change.
   * 
   * @example
   * Manual restart
   */
  stateChangeReason?: NodeGroupStateChangeReason;
  /**
   * @remarks
   * The state of the node group.
   * 
   * @example
   * CREATED
   */
  status?: string;
  /**
   * @remarks
   * The system cloud disk.
   */
  systemDisk?: SystemDisk;
  /**
   * @remarks
   * The collection of vSwitch IDs.
   * 
   * @example
   * ["vsw-hp35g7ya5ymw68mmg****"]
   */
  vSwitchIds?: string[];
  /**
   * @remarks
   * Specifies whether to assign a public IP address.
   * 
   * @example
   * true
   */
  withPublicIp?: boolean;
  /**
   * @remarks
   * The zone ID.
   * 
   * @example
   * cn-hangzhou
   */
  zoneId?: string;
  static names(): { [key: string]: string } {
    return {
      additionalSecurityGroupIds: 'AdditionalSecurityGroupIds',
      compensateWithOnDemand: 'CompensateWithOnDemand',
      costOptimizedConfig: 'CostOptimizedConfig',
      dataDisks: 'DataDisks',
      deploymentSetStrategy: 'DeploymentSetStrategy',
      gracefulShutdown: 'GracefulShutdown',
      instanceTypes: 'InstanceTypes',
      nodeGroupId: 'NodeGroupId',
      nodeGroupName: 'NodeGroupName',
      nodeGroupState: 'NodeGroupState',
      nodeGroupType: 'NodeGroupType',
      nodeResizeStrategy: 'NodeResizeStrategy',
      paymentType: 'PaymentType',
      privatePoolOptions: 'PrivatePoolOptions',
      runningNodeCount: 'RunningNodeCount',
      spotBidPrices: 'SpotBidPrices',
      spotInstanceRemedy: 'SpotInstanceRemedy',
      spotStrategy: 'SpotStrategy',
      stateChangeReason: 'StateChangeReason',
      status: 'Status',
      systemDisk: 'SystemDisk',
      vSwitchIds: 'VSwitchIds',
      withPublicIp: 'WithPublicIp',
      zoneId: 'ZoneId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      additionalSecurityGroupIds: { 'type': 'array', 'itemType': 'string' },
      compensateWithOnDemand: 'boolean',
      costOptimizedConfig: CostOptimizedConfig,
      dataDisks: { 'type': 'array', 'itemType': DataDisk },
      deploymentSetStrategy: 'string',
      gracefulShutdown: 'boolean',
      instanceTypes: { 'type': 'array', 'itemType': 'string' },
      nodeGroupId: 'string',
      nodeGroupName: 'string',
      nodeGroupState: 'string',
      nodeGroupType: 'string',
      nodeResizeStrategy: 'string',
      paymentType: 'string',
      privatePoolOptions: PrivatePoolOptions,
      runningNodeCount: 'number',
      spotBidPrices: { 'type': 'array', 'itemType': SpotBidPrice },
      spotInstanceRemedy: 'boolean',
      spotStrategy: 'string',
      stateChangeReason: NodeGroupStateChangeReason,
      status: 'string',
      systemDisk: SystemDisk,
      vSwitchIds: { 'type': 'array', 'itemType': 'string' },
      withPublicIp: 'boolean',
      zoneId: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.additionalSecurityGroupIds)) {
      $dara.Model.validateArray(this.additionalSecurityGroupIds);
    }
    if(this.costOptimizedConfig && typeof (this.costOptimizedConfig as any).validate === 'function') {
      (this.costOptimizedConfig as any).validate();
    }
    if(Array.isArray(this.dataDisks)) {
      $dara.Model.validateArray(this.dataDisks);
    }
    if(Array.isArray(this.instanceTypes)) {
      $dara.Model.validateArray(this.instanceTypes);
    }
    if(this.privatePoolOptions && typeof (this.privatePoolOptions as any).validate === 'function') {
      (this.privatePoolOptions as any).validate();
    }
    if(Array.isArray(this.spotBidPrices)) {
      $dara.Model.validateArray(this.spotBidPrices);
    }
    if(this.stateChangeReason && typeof (this.stateChangeReason as any).validate === 'function') {
      (this.stateChangeReason as any).validate();
    }
    if(this.systemDisk && typeof (this.systemDisk as any).validate === 'function') {
      (this.systemDisk as any).validate();
    }
    if(Array.isArray(this.vSwitchIds)) {
      $dara.Model.validateArray(this.vSwitchIds);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

