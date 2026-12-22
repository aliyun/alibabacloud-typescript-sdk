// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { AutoScalingPolicy } from "./AutoScalingPolicy";
import { CostOptimizedConfig } from "./CostOptimizedConfig";
import { DataDisk } from "./DataDisk";
import { PrivatePoolOptions } from "./PrivatePoolOptions";
import { SpotBidPrice } from "./SpotBidPrice";
import { SubscriptionConfig } from "./SubscriptionConfig";
import { SystemDisk } from "./SystemDisk";


export class NodeGroupConfig extends $dara.Model {
  /**
   * @remarks
   * The additional security groups. These security groups are configured specifically for the node group in addition to the security groups configured for the cluster. Valid values of N: 0 to 2.
   * 
   * @example
   * ["sg-hp3abbae8lb6lmb1****"]
   */
  additionalSecurityGroupIds?: string[];
  /**
   * @remarks
   * The elastic scaling rules.
   */
  autoScalingPolicy?: AutoScalingPolicy;
  /**
   * @remarks
   * Specifies whether to allow automatic creation of pay-as-you-go instances to meet the demand when nodeResizeStrategy is set to COST_OPTIMIZED and sufficient spot instances cannot be created due to price, inventory, or other reasons.
   * 
   * @example
   * true
   */
  compensateWithOnDemand?: boolean;
  /**
   * @remarks
   * The custom components.
   */
  componentTags?: string[];
  /**
   * @remarks
   * The cost optimization mode configuration.
   */
  costOptimizedConfig?: CostOptimizedConfig;
  /**
   * @remarks
   * The data cloud disks. Currently, only one disk type is supported for data cloud disks. Valid values of N: 1.
   */
  dataDisks?: DataDisk[];
  /**
   * @remarks
   * The deployment set strategy. Valid values:
   * - NONE: does not use a deployment set.
   * - CLUSTER: uses a cluster-level deployment set.
   * - NODE_GROUP: uses a node group-level deployment set.
   * 
   * Default value: NONE.
   * 
   * @example
   * NONE
   */
  deploymentSetStrategy?: string;
  /**
   * @remarks
   * Specifies whether to enable graceful shutdown for the components deployed on the node group. Valid values:
   * - true: enables graceful shutdown.
   * - false: disables graceful shutdown.
   * 
   * Default value: false.
   * 
   * @example
   * false
   */
  gracefulShutdown?: boolean;
  /**
   * @remarks
   * The node instance types. Valid values of N: 1 to 100.
   * 
   * @example
   * ["ecs.g6.xlarge"]
   */
  instanceTypes?: string[];
  /**
   * @remarks
   * The number of nodes. Valid values: 1 to 1000.
   * 
   * @example
   * 3
   */
  nodeCount?: number;
  /**
   * @remarks
   * The node group name. The name can be up to 128 characters in length and must be unique within the cluster.
   * 
   * @example
   * core-1
   */
  nodeGroupName?: string;
  /**
   * @remarks
   * The node group type. Valid values:
   * - MASTER: management node group.
   * - CORE: storage node group.
   * - TASK: compute node group.
   * 
   * This parameter is required.
   * 
   * @example
   * CORE
   */
  nodeGroupType?: string;
  /**
   * @remarks
   * The node scale-out strategy. Valid values:
   * - COST_OPTIMIZED: cost optimization strategy.
   * - PRIORITY: priority strategy.
   * 
   * Default value: PRIORITY.
   * 
   * @example
   * PRIORITY
   */
  nodeResizeStrategy?: string;
  /**
   * @remarks
   * The billing method of the node group. If you do not specify this parameter, the default value is the same as the billing method of the cluster. Valid values:
   * - PayAsYouGo: pay-as-you-go.
   * - Subscription: subscription.
   * 
   * Default value: PayAsYouGo.
   * 
   * @example
   * PayAsYouGo
   */
  paymentType?: string;
  /**
   * @remarks
   * The resource pool strategy used when creating instances. This parameter takes effect only when creating pay-as-you-go instances.
   */
  privatePoolOptions?: PrivatePoolOptions;
  /**
   * @remarks
   * The bid prices for spot instances. This parameter takes effect only when SpotStrategy is set to SpotWithPriceLimit. Valid values of N: 0 to 100.
   */
  spotBidPrices?: SpotBidPrice[];
  /**
   * @remarks
   * Specifies whether to enable spot instance replenishment. After this feature is enabled, when a system message indicating that a spot instance will be reclaimed is received, the scaling group attempts to create a new instance to replace the spot instance to be reclaimed. Valid values:
   * - true: enables spot instance replenishment.
   * - false: disables spot instance replenishment.
   * 
   * Default value: false.
   * 
   * @example
   * true
   */
  spotInstanceRemedy?: boolean;
  /**
   * @remarks
   * The spot instance strategy. Valid values:
   * - NoSpot: regular pay-as-you-go instance.
   * - SpotWithPriceLimit: spot instance with a maximum bid price.
   * - SpotAsPriceGo: spot instance with an automatic bid price up to the pay-as-you-go price.
   * 
   * Default value: NoSpot.
   * 
   * @example
   * NoSpot
   */
  spotStrategy?: string;
  /**
   * @remarks
   * The subscription configuration of the node group. If you do not specify this parameter, the default value is the same as the subscription configuration of the cluster.
   */
  subscriptionConfig?: SubscriptionConfig;
  /**
   * @remarks
   * The system cloud disk.
   */
  systemDisk?: SystemDisk;
  /**
   * @remarks
   * The vSwitch IDs. Valid values of N: 1 to 20.
   * 
   * @example
   * ["vsw-hp35g7ya5ymw68mmg****"]
   */
  vSwitchIds?: string[];
  /**
   * @remarks
   * Specifies whether to assign public IP addresses. Valid values:
   * - true: assigns public IP addresses.
   * - false: does not assign public IP addresses.
   * 
   * Default value: false.
   * 
   * @example
   * false
   */
  withPublicIp?: boolean;
  static names(): { [key: string]: string } {
    return {
      additionalSecurityGroupIds: 'AdditionalSecurityGroupIds',
      autoScalingPolicy: 'AutoScalingPolicy',
      compensateWithOnDemand: 'CompensateWithOnDemand',
      componentTags: 'ComponentTags',
      costOptimizedConfig: 'CostOptimizedConfig',
      dataDisks: 'DataDisks',
      deploymentSetStrategy: 'DeploymentSetStrategy',
      gracefulShutdown: 'GracefulShutdown',
      instanceTypes: 'InstanceTypes',
      nodeCount: 'NodeCount',
      nodeGroupName: 'NodeGroupName',
      nodeGroupType: 'NodeGroupType',
      nodeResizeStrategy: 'NodeResizeStrategy',
      paymentType: 'PaymentType',
      privatePoolOptions: 'PrivatePoolOptions',
      spotBidPrices: 'SpotBidPrices',
      spotInstanceRemedy: 'SpotInstanceRemedy',
      spotStrategy: 'SpotStrategy',
      subscriptionConfig: 'SubscriptionConfig',
      systemDisk: 'SystemDisk',
      vSwitchIds: 'VSwitchIds',
      withPublicIp: 'WithPublicIp',
    };
  }

  static types(): { [key: string]: any } {
    return {
      additionalSecurityGroupIds: { 'type': 'array', 'itemType': 'string' },
      autoScalingPolicy: AutoScalingPolicy,
      compensateWithOnDemand: 'boolean',
      componentTags: { 'type': 'array', 'itemType': 'string' },
      costOptimizedConfig: CostOptimizedConfig,
      dataDisks: { 'type': 'array', 'itemType': DataDisk },
      deploymentSetStrategy: 'string',
      gracefulShutdown: 'boolean',
      instanceTypes: { 'type': 'array', 'itemType': 'string' },
      nodeCount: 'number',
      nodeGroupName: 'string',
      nodeGroupType: 'string',
      nodeResizeStrategy: 'string',
      paymentType: 'string',
      privatePoolOptions: PrivatePoolOptions,
      spotBidPrices: { 'type': 'array', 'itemType': SpotBidPrice },
      spotInstanceRemedy: 'boolean',
      spotStrategy: 'string',
      subscriptionConfig: SubscriptionConfig,
      systemDisk: SystemDisk,
      vSwitchIds: { 'type': 'array', 'itemType': 'string' },
      withPublicIp: 'boolean',
    };
  }

  validate() {
    if(Array.isArray(this.additionalSecurityGroupIds)) {
      $dara.Model.validateArray(this.additionalSecurityGroupIds);
    }
    if(this.autoScalingPolicy && typeof (this.autoScalingPolicy as any).validate === 'function') {
      (this.autoScalingPolicy as any).validate();
    }
    if(Array.isArray(this.componentTags)) {
      $dara.Model.validateArray(this.componentTags);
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
    if(this.subscriptionConfig && typeof (this.subscriptionConfig as any).validate === 'function') {
      (this.subscriptionConfig as any).validate();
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

