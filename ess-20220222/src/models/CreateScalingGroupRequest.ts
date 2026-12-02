// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateScalingGroupRequestAlbServerGroups extends $dara.Model {
  /**
   * @remarks
   * The ID of the ALB server group.
   * 
   * The number of ALB server groups that can be associated with a scaling group is limited. To view or manually apply for a quota increase, go to the [Quota Center](https://quotas.console.aliyun.com/products/ess/quotas).
   * 
   * @example
   * sgp-ddwb0y0g6y9bjm****
   */
  albServerGroupId?: string;
  /**
   * @remarks
   * The port number used by the instance after Auto Scaling adds the instance to the ALB server group. Valid values: 1 to 65535.
   * 
   * @example
   * 22
   */
  port?: number;
  /**
   * @remarks
   * The weight of the instance as a backend server after Auto Scaling adds the instance to the ALB server group. A higher weight indicates that more requests are distributed to the instance. If the weight is 0, the instance does not receive requests. Valid values: 0 to 100.
   * 
   * @example
   * 100
   */
  weight?: number;
  static names(): { [key: string]: string } {
    return {
      albServerGroupId: 'AlbServerGroupId',
      port: 'Port',
      weight: 'Weight',
    };
  }

  static types(): { [key: string]: any } {
    return {
      albServerGroupId: 'string',
      port: 'number',
      weight: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateScalingGroupRequestCapacityOptions extends $dara.Model {
  /**
   * @remarks
   * Specifies whether to automatically create pay-as-you-go instances to meet the required number of ECS instances when the `MultiAZPolicy` parameter is set to `COST_OPTIMIZED` and sufficient spot instances cannot be created due to price or inventory reasons. Valid values:
   * 
   * - true: allowed.
   * - false: not allowed.
   * 
   * Default value: true.
   * 
   * @example
   * true
   */
  compensateWithOnDemand?: boolean;
  /**
   * @remarks
   * The minimum number of pay-as-you-go instances required in the scaling group. When the number of pay-as-you-go instances in the scaling group is less than this value, the system preferentially creates pay-as-you-go instances. Valid values: 0 to 1000.
   * 
   * Default value: 0 when the `MultiAZPolicy` parameter is set to `COMPOSABLE`.
   * 
   * @example
   * 30
   */
  onDemandBaseCapacity?: number;
  /**
   * @remarks
   * The percentage of pay-as-you-go instances among the excess instances after the scaling group meets the minimum number of pay-as-you-go instances specified by `OnDemandBaseCapacity`. Valid values: 0 to 100.
   * 
   * Default value: 100 when the `MultiAZPolicy` parameter is set to `COMPOSABLE`.
   * 
   * @example
   * 20
   */
  onDemandPercentageAboveBaseCapacity?: number;
  /**
   * @remarks
   * The price comparison mode for the cost optimization policy of the scaling group. Valid values:
   * - PricePerUnit: compares prices based on the price per unit of capacity. The capacity of an instance in the scaling group is equal to the weight set for the instance type. The default weight is 1, which means one ECS instance occupies one unit of capacity.
   * 
   * - PricePerVCpu: compares prices based on the price per vCPU.
   * 
   * Default value: PricePerUnit.
   * 
   * @example
   * PricePerUnit
   */
  priceComparisonMode?: string;
  /**
   * @remarks
   * Specifies whether to use spot instances to replace pay-as-you-go capacity when `CompensateWithOnDemand` is enabled and the proportion of pay-as-you-go instances exceeds the `OnDemandPercentageAboveBaseCapacity` value. In common scenarios where `CompensateWithOnDemand` downgrades spot instances to pay-as-you-go instances due to spot inventory or price reasons, this feature attempts to replace the excess pay-as-you-go capacity with spot instances to avoid long-term retention of pay-as-you-go instances. Valid values:
   * 
   * - true: allowed.
   * - false: not allowed.
   * 
   * Default value: false.
   * 
   * @example
   * false
   */
  spotAutoReplaceOnDemand?: boolean;
  static names(): { [key: string]: string } {
    return {
      compensateWithOnDemand: 'CompensateWithOnDemand',
      onDemandBaseCapacity: 'OnDemandBaseCapacity',
      onDemandPercentageAboveBaseCapacity: 'OnDemandPercentageAboveBaseCapacity',
      priceComparisonMode: 'PriceComparisonMode',
      spotAutoReplaceOnDemand: 'SpotAutoReplaceOnDemand',
    };
  }

  static types(): { [key: string]: any } {
    return {
      compensateWithOnDemand: 'boolean',
      onDemandBaseCapacity: 'number',
      onDemandPercentageAboveBaseCapacity: 'number',
      priceComparisonMode: 'string',
      spotAutoReplaceOnDemand: 'boolean',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateScalingGroupRequestDBInstances extends $dara.Model {
  /**
   * @remarks
   * The association mode between the scaling group and the database. Valid values:
   * - SecurityIp: the IP whitelist mode. Automatically adds scaled-out instances to the IP whitelist of the database. Only ApsaraDB RDS databases support this mode.
   * - SecurityGroup: the security group mode. Adds the security group of the scaling configuration to the security group whitelist of the database to allow instances in the security group to access the database.
   * 
   * @example
   * SecurityIp
   */
  attachMode?: string;
  /**
   * @remarks
   * The database instance ID.
   * 
   * @example
   * rm-m5eqju85s45mu0***
   */
  DBInstanceId?: string;
  /**
   * @remarks
   * The type of the database. Valid values:
   * - RDS.
   * - Redis.
   * - MongoDB.
   * 
   * Default value: RDS.
   * 
   * @example
   * RDS
   */
  type?: string;
  static names(): { [key: string]: string } {
    return {
      attachMode: 'AttachMode',
      DBInstanceId: 'DBInstanceId',
      type: 'Type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      attachMode: 'string',
      DBInstanceId: 'string',
      type: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateScalingGroupRequestLaunchTemplateOverrides extends $dara.Model {
  /**
   * @remarks
   * If you need the scaling group to scale based on the capacity of the instance type, specify both this parameter and LaunchTemplateOverrides.WeightedCapacity.
   * 
   * This parameter is used to specify the instance type, which overrides the instance type in the launch template.
   * 
   * > This parameter takes effect only when the LaunchTemplateId parameter specifies a launch template.
   * 
   * Valid values of InstanceType: available ECS instance types.
   * 
   * @example
   * ecs.c5.xlarge
   */
  instanceType?: string;
  /**
   * @remarks
   * This parameter is used to specify the maximum bid price for the instance type that overrides the launch template, which is LaunchTemplateOverride.InstanceType.
   * > This parameter takes effect only when the LaunchTemplateId parameter specifies a launch template.
   * 
   * @example
   * 0.025
   */
  spotPriceLimit?: number;
  /**
   * @remarks
   * If you need the scaling group to scale based on the capacity of the instance type, specify this parameter after you specify LaunchTemplateOverrides.InstanceType.
   * 
   * This parameter is used to specify the weight of the instance type, which indicates the capacity represented by a single instance of the instance type in the scaling group. A larger weight indicates that fewer instances of this instance type are required to meet the expected capacity.
   * 
   * Because performance metrics such as the number of vCPUs and memory size vary among instance types, you can configure different weights for different instance types based on your needs.
   * 
   * Example:
   * 
   * - Current capacity: 0.
   * 
   * - Expected capacity: 6.
   * 
   * - Capacity of the ecs.c5.xlarge instance type: 4.
   * 
   * To meet the expected capacity, the scaling group scales out by adding two ecs.c5.xlarge instances.
   * 
   * > During a scale-out activity, the capacity of the scaling group cannot exceed the sum of the maximum capacity (MaxSize) and the maximum weight of the instance type.
   * 
   * Valid values of WeightedCapacity: 1 to 500.
   * 
   * @example
   * 4
   */
  weightedCapacity?: number;
  static names(): { [key: string]: string } {
    return {
      instanceType: 'InstanceType',
      spotPriceLimit: 'SpotPriceLimit',
      weightedCapacity: 'WeightedCapacity',
    };
  }

  static types(): { [key: string]: any } {
    return {
      instanceType: 'string',
      spotPriceLimit: 'number',
      weightedCapacity: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateScalingGroupRequestLifecycleHooks extends $dara.Model {
  /**
   * @remarks
   * The next action to perform after the wait state ends. Valid values:
   * 
   * - CONTINUE: continues the response to the scale-out activity or the scale-down activity.
   * 
   * - ABANDON: directly releases the instances created by the scale-out activity or directly removes the instances from the scaling group during the scale-down activity.
   * 
   * When a scale-down activity (SCALE_IN) occurs in the scaling group and multiple lifecycle hooks are triggered, if the wait state triggered by a lifecycle hook whose DefaultResult is set to ABANDON ends, the other corresponding wait states end in advance. In other cases, the next action is subject to the next action of the last wait state that ends.
   * 
   * Default value: CONTINUE.
   * 
   * @example
   * CONTINUE
   */
  defaultResult?: string;
  /**
   * @remarks
   * The wait time configured by the lifecycle hook for the scaling group activity. After the wait state times out, the next action is performed. Valid values: 30 to 21600. Unit: seconds.
   * 
   * After you create a lifecycle hook, you can call the RecordLifecycleActionHeartbeat operation to extend the wait time of the instance, or call the CompleteLifecycleAction operation to end the wait state of the scaling activity in advance.
   * 
   * Default value: 600.
   * 
   * @example
   * 600
   */
  heartbeatTimeout?: number;
  /**
   * @remarks
   * The name of the lifecycle hook. The name cannot be modified after it is specified. If you do not specify this parameter, the default value is the same as the lifecycle hook ID.
   * 
   * @example
   * lifecyclehook****
   */
  lifecycleHookName?: string;
  /**
   * @remarks
   * The type of scaling activity to which the lifecycle hook applies. Valid values:
   * 
   * - SCALE_OUT: scale-out activities of the scaling group.
   * 
   * - SCALE_IN: scale-down activities of the scaling group.
   * 
   * > If you specify a lifecycle hook for the scaling group, this parameter is required. Other related parameters are optional.
   * 
   * @example
   * SCALE_OUT
   */
  lifecycleTransition?: string;
  /**
   * @remarks
   * The identifier of the notification recipient for the lifecycle hook. Simple Message Queue (formerly MNS) queues or topics are supported. The parameter value format is acs:ess:{region}:{account-id}:{resource-relative-id}.
   * 
   * - region: the region where the scaling group resides.
   * 
   * - account-id: the Alibaba Cloud account ID.
   * 
   * Examples:
   * 
   * - MNS queue: acs:ess:{region}:{account-id}:queue/{queuename}.
   * 
   * - MNS topic: acs:ess:{region}:{account-id}:topic/{topicname}.
   * 
   * @example
   * acs:ess:cn-hangzhou:1111111111:queue/queue2
   */
  notificationArn?: string;
  /**
   * @remarks
   * The fixed string information for the wait state of the scaling activity. The value can be up to 4,096 characters in length. Each time Auto Scaling pushes a message to the notification recipient, it also sends the predefined value of the NotificationMetadata parameter to help you manage and tag different types of notification messages. The NotificationMetadata parameter takes effect only when you also specify the NotificationArn parameter.
   * 
   * @example
   * Test
   */
  notificationMetadata?: string;
  static names(): { [key: string]: string } {
    return {
      defaultResult: 'DefaultResult',
      heartbeatTimeout: 'HeartbeatTimeout',
      lifecycleHookName: 'LifecycleHookName',
      lifecycleTransition: 'LifecycleTransition',
      notificationArn: 'NotificationArn',
      notificationMetadata: 'NotificationMetadata',
    };
  }

  static types(): { [key: string]: any } {
    return {
      defaultResult: 'string',
      heartbeatTimeout: 'number',
      lifecycleHookName: 'string',
      lifecycleTransition: 'string',
      notificationArn: 'string',
      notificationMetadata: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateScalingGroupRequestLoadBalancerConfigs extends $dara.Model {
  /**
   * @remarks
   * The instance ID of the load balancing CLB (formerly SLB).
   * 
   * @example
   * lb-2zen1olhfg9yw3f4q****
   */
  loadBalancerId?: string;
  /**
   * @remarks
   * The weight of the instance as a backend server after Auto Scaling adds the instance to the CLB server group. A higher weight indicates that more requests are distributed to the instance. If the weight is 0, the instance does not receive requests. Valid values: 0 to 100.
   * 
   * @example
   * 10
   */
  weight?: number;
  static names(): { [key: string]: string } {
    return {
      loadBalancerId: 'LoadBalancerId',
      weight: 'Weight',
    };
  }

  static types(): { [key: string]: any } {
    return {
      loadBalancerId: 'string',
      weight: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateScalingGroupRequestServerGroups extends $dara.Model {
  /**
   * @remarks
   * The port number used by the instance after Auto Scaling adds the instance to the server group. Valid values: 1 to 65535.
   * 
   * @example
   * 22
   */
  port?: number;
  /**
   * @remarks
   * The ID of the server group.
   * 
   * @example
   * sgp-5yc3bd9lfyh*****
   */
  serverGroupId?: string;
  /**
   * @remarks
   * The type of the server group. Valid values:
   * 
   * - ALB: Application Load Balancer (ALB).
   * - NLB: Network Load Balancer (NLB).
   * - GWLB: Gateway Load Balancer (GWLB).
   * 
   * @example
   * ALB
   */
  type?: string;
  /**
   * @remarks
   * The weight of the instance as a backend server after Auto Scaling adds the instance to the server group. Valid values: 0 to 100.
   * 
   * A higher weight indicates that more access requests are allocated to the instance. If the weight is 0, the instance does not receive access requests.
   * 
   * > This parameter is required for ALB and NLB load balancing. You cannot configure the settings for GWLB load balancing.
   * 
   * @example
   * 100
   */
  weight?: number;
  static names(): { [key: string]: string } {
    return {
      port: 'Port',
      serverGroupId: 'ServerGroupId',
      type: 'Type',
      weight: 'Weight',
    };
  }

  static types(): { [key: string]: any } {
    return {
      port: 'number',
      serverGroupId: 'string',
      type: 'string',
      weight: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateScalingGroupRequestTags extends $dara.Model {
  /**
   * @remarks
   * The tag key of the scaling group.
   * 
   * @example
   * Department
   */
  key?: string;
  /**
   * @remarks
   * Specifies whether the tag is a propagating tag. Valid values:
   * - true: tags on the scaling group are propagated only to newly created instances, not to existing instances running in the scaling group.
   * - false: tags on the scaling group are not propagated to instances.
   * 
   * Default value: false.
   * 
   * @example
   * false
   */
  propagate?: boolean;
  /**
   * @remarks
   * The tag value of the scaling group.
   * 
   * @example
   * Finance
   */
  value?: string;
  static names(): { [key: string]: string } {
    return {
      key: 'Key',
      propagate: 'Propagate',
      value: 'Value',
    };
  }

  static types(): { [key: string]: any } {
    return {
      key: 'string',
      propagate: 'boolean',
      value: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateScalingGroupRequestVServerGroupsVServerGroupAttributes extends $dara.Model {
  /**
   * @remarks
   * The port number used by the instance after Auto Scaling adds the instance to the virtual server group. Valid values: 1 to 65535.
   * 
   * @example
   * 22
   */
  port?: number;
  /**
   * @remarks
   * The ID of the virtual server group.
   * 
   * @example
   * rsp-bp1443g77****
   */
  VServerGroupId?: string;
  /**
   * @remarks
   * The weight of the instance as a backend server after Auto Scaling adds the instance to the virtual server group. A higher weight indicates that more access requests will be allocated to the instance. If the weight is 0, the instance does not receive access requests. Valid values: 0 to 100.
   * 
   * Default value: 50.
   * 
   * @example
   * 100
   */
  weight?: number;
  static names(): { [key: string]: string } {
    return {
      port: 'Port',
      VServerGroupId: 'VServerGroupId',
      weight: 'Weight',
    };
  }

  static types(): { [key: string]: any } {
    return {
      port: 'number',
      VServerGroupId: 'string',
      weight: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateScalingGroupRequestVServerGroups extends $dara.Model {
  /**
   * @remarks
   * The ID of the Classic Load Balancing (CLB) instance to which the virtual server group belongs.
   * 
   * @example
   * lb-bp1u7etiogg38yvwz****
   */
  loadBalancerId?: string;
  /**
   * @remarks
   * The attributes of the backend server group.
   */
  VServerGroupAttributes?: CreateScalingGroupRequestVServerGroupsVServerGroupAttributes[];
  static names(): { [key: string]: string } {
    return {
      loadBalancerId: 'LoadBalancerId',
      VServerGroupAttributes: 'VServerGroupAttributes',
    };
  }

  static types(): { [key: string]: any } {
    return {
      loadBalancerId: 'string',
      VServerGroupAttributes: { 'type': 'array', 'itemType': CreateScalingGroupRequestVServerGroupsVServerGroupAttributes },
    };
  }

  validate() {
    if(Array.isArray(this.VServerGroupAttributes)) {
      $dara.Model.validateArray(this.VServerGroupAttributes);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateScalingGroupRequestZoneShiftPolicy extends $dara.Model {
  /**
   * @remarks
   * The health check behavior in impaired zones. Valid values: 
   * 
   * - ReplaceUnhealthy: replaces unhealthy instances in all zones as usual. 
   * - IgnoreUnhealthy: does not replace unhealthy instances in impaired zones. Healthy zones are not affected. 
   * 
   * Default value: ReplaceUnhealthy.
   * 
   * @example
   * ReplaceUnhealthy
   */
  impairedZoneHealthCheckBehavior?: string;
  /**
   * @remarks
   * Blocks scale-in activities triggered by specified types of scaling rules. The blocking scope applies to all zones under the scaling group, not just the impaired zones. This prevents false scale-in activities caused by seemingly improved monitoring metrics due to unreachable instances in impaired zones. Valid values: 
   * 
   * - StepScalingRule: blocks scale-in activities triggered by step scaling rules. 
   * - TargetTrackingScalingRule: blocks scale-in activities triggered by target tracking scaling rules. 
   * - None: does not block any scale-in activities. 
   * 
   * Default value: None.
   */
  scaleInBlockedRuleTypes?: string[];
  /**
   * @remarks
   * Specifies whether to create instances only in healthy zones during scale-out when zone shift is in effect. Valid values: 
   * 
   * - true: creates instances only in healthy zones during scale-out and skips impaired zones. 
   * - false: does not restrict zones. Instances can be created in any zone under the scaling group during scale-out. 
   * 
   * Default value: false.
   * 
   * @example
   * true
   */
  scaleOutInHealthyZonesOnly?: boolean;
  static names(): { [key: string]: string } {
    return {
      impairedZoneHealthCheckBehavior: 'ImpairedZoneHealthCheckBehavior',
      scaleInBlockedRuleTypes: 'ScaleInBlockedRuleTypes',
      scaleOutInHealthyZonesOnly: 'ScaleOutInHealthyZonesOnly',
    };
  }

  static types(): { [key: string]: any } {
    return {
      impairedZoneHealthCheckBehavior: 'string',
      scaleInBlockedRuleTypes: { 'type': 'array', 'itemType': 'string' },
      scaleOutInHealthyZonesOnly: 'boolean',
    };
  }

  validate() {
    if(Array.isArray(this.scaleInBlockedRuleTypes)) {
      $dara.Model.validateArray(this.scaleInBlockedRuleTypes);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateScalingGroupRequest extends $dara.Model {
  /**
   * @remarks
   * The collection of ALB server group information.
   */
  albServerGroups?: CreateScalingGroupRequestAlbServerGroups[];
  /**
   * @remarks
   * The capacity allocation policy, which determines how the scaling group selects available instance types to meet the capacity requirements. The capacity distribution policy applies to both pay-as-you-go and spot capacities. This parameter takes effect only when the `MultiAZPolicy` parameter is set to `COMPOSABLE`. Valid values:
   * 
   * - priority: creates instances based on the order of the configured instance types.
   * 
   * - lowestPrice: creates instances based on the unit price per vCPU of the instance types in ascending order.
   * 
   * Default value: priority.
   * 
   * @example
   * priority
   */
  allocationStrategy?: string;
  /**
   * @remarks
   * Specifies whether to enable automatic balancing for the scaling group. This parameter takes effect only when BalancedOnly is enabled for the zone-balanced scaling group. Valid values:
   * - false: disables automatic balancing for the scaling group.
   * - true: enables automatic balancing for the scaling group. The scaling group automatically detects the capacity across zones. If the capacity is unbalanced, the scaling group proactively scales out or in to rebalance the capacity across zones.
   * 
   * Default value: false.
   * 
   * @example
   * false
   */
  autoRebalance?: boolean;
  /**
   * @remarks
   * Specifies whether the capacity of the scaling group is evenly distributed across multiple zones. This parameter takes effect only when the `MultiAZPolicy` parameter is set to `COMPOSABLE`. Valid values:
   * 
   * - true: The capacity of the scaling group is evenly distributed across multiple zones.
   * 
   * - false: The capacity of the scaling group is not evenly distributed across multiple zones.
   * 
   * > If the `MultiAZPolicy` parameter is set to `COMPOSABLE` and the `AzBalance` parameter is set to `true`, the effect is the same as setting the `MultiAZPolicy` parameter to `BALANCE`.
   * 
   * Default value: false.
   * 
   * @example
   * false
   */
  azBalance?: boolean;
  /**
   * @remarks
   * The zone balance mode. This parameter takes effect only when the zone balance mode is enabled. Valid values:
   *  
   * - BalancedBestEffort: If resource creation fails in a zone, the system falls back to other zones to ensure best-effort delivery of resources.
   * 
   * - BalancedOnly: If resource creation fails in a zone, the system does not fall back to other zones. The scale-out activity partially succeeds to avoid excessive imbalance of resources across zones.
   * 
   * Default value: BalancedBestEffort.
   * 
   * @example
   * BalancedBestEffort
   */
  balanceMode?: string;
  /**
   * @remarks
   * The capacity options.
   */
  capacityOptions?: CreateScalingGroupRequestCapacityOptions;
  /**
   * @remarks
   * The client token that is used to ensure the idempotence of the request.
   * 
   * You can generate the value from your client. Make sure that the value is unique across different requests. The value can contain only ASCII characters and cannot exceed 64 characters in length. For more information, see [Ensure idempotence](https://help.aliyun.com/document_detail/25965.html).
   * 
   * @example
   * 123e4567-e89b-12d3-a456-42665544****
   */
  clientToken?: string;
  /**
   * @remarks
   * Specifies whether to automatically attempt to create pay-as-you-go instances to meet the required number of ECS instances when the MultiAZPolicy parameter is set to COST_OPTIMIZED and sufficient spot instances cannot be created due to price, inventory, or other reasons. Valid values:
   * 
   * - true: yes.
   * - false: no.
   * 
   * Default value: true.
   * 
   * @example
   * true
   */
  compensateWithOnDemand?: boolean;
  /**
   * @remarks
   * The instance ID of the ECI, which is the container group ID.
   * 
   * @example
   * eci-uf6fonnghi50u374****
   */
  containerGroupId?: string;
  /**
   * @remarks
   * The Alibaba Cloud Resource Name (ARN) of the Function Compute function for the custom scale-in policy. This parameter takes effect only when the first removal policy configured in RemovalPolicies is CustomPolicy.
   * 
   * @example
   * acs:fc:cn-zhangjiakou:16145688****:services/ess_custom_terminate_policy.LATEST/functions/ess_custom_terminate_policy_name
   */
  customPolicyARN?: string;
  /**
   * @remarks
   * The IDs of the ApsaraDB RDS instances. The value can be a JSON array that contains multiple ApsaraDB RDS instance IDs. Separate multiple IDs with commas (,). 
   * 
   * <props="china">The maximum number of ApsaraDB RDS instances that can be associated with a single scaling group depends on your Auto Scaling usage. Go to [Quota Center](https://quotas.console.aliyun.com/products/ess/quotas) to view the quota for the **maximum number of ApsaraDB RDS instances that can be associated with a single scaling group**.
   * 
   * <props="intl">The maximum number of ApsaraDB RDS instances that can be associated with a single scaling group depends on your Auto Scaling usage. Go to [Quota Center](https://quotas.console.aliyun.com/products/ess/quotas) to view the quota for the **maximum number of ApsaraDB RDS instances that can be associated with a single scaling group**.
   * 
   * <props="partner">The maximum number of ApsaraDB RDS instances that can be associated with a single scaling group depends on your Auto Scaling usage. Go to Quota Center to view the quota for the **maximum number of ApsaraDB RDS instances that can be associated with a single scaling group**.
   * 
   * @example
   * ["rm-bp142f86de0t7****", "rm-bp18l1z42ar4o****", "rm-bp1lqr97h4aqk****"]
   */
  DBInstanceIds?: string;
  /**
   * @remarks
   * The list of databases associated with the scaling group.
   */
  DBInstances?: CreateScalingGroupRequestDBInstances[];
  /**
   * @remarks
   * The cooldown time after a scaling activity, such as adding or removing instances, is completed. Valid values: 0 to 86400. Unit: seconds.
   * 
   * During the cooldown time, the scaling group does not execute other scaling activities. This parameter applies only to scaling activities triggered by CloudMonitor event-triggered tasks.  
   * 
   * Default value: 300.
   * 
   * @example
   * 300
   */
  defaultCooldown?: number;
  /**
   * @remarks
   * The expected number of instances in the scaling group. The scaling group automatically maintains the number of instances at the expected number. The value cannot be greater than the value of MaxSize or less than the value of MinSize.
   * 
   * @example
   * 5
   */
  desiredCapacity?: number;
  /**
   * @remarks
   * Specifies whether to enable deletion protection for the scaling group. Valid values:
   * 
   * - true: enables deletion protection for the scaling group. In this case, the scaling group cannot be deleted.
   * - false: disables deletion protection for the scaling group.
   * 
   * Default value: false.
   * 
   * @example
   * true
   */
  groupDeletionProtection?: boolean;
  /**
   * @remarks
   * The type of instances managed by the scaling group. Valid values:
   * 
   * - ECS: the scaling group manages ECS instances.
   * 
   * - ECI: the scaling group manages ECI instances.
   * 
   * Default value: ECS.
   * 
   * @example
   * ECS
   */
  groupType?: string;
  /**
   * @remarks
   * The health check mode of the scaling group. Valid values:
   * 
   * - NONE: disables health checks.
   * - ECS: performs health checks on instances in the scaling group. This value is used to enable instance health checks for both ECS and ECI scaling groups.
   * - LOAD_BALANCER: determines the health status of instances based on the health check results of the load balancer. CLB load balancers are not supported.
   * 
   * 
   * Default value: ECS.
   * 
   * > If you need to enable both instance health checks and load balancer health checks, use the HealthCheckTypes parameter.
   * 
   * @example
   * ECS
   */
  healthCheckType?: string;
  /**
   * @remarks
   * The health check modes of the scaling group.
   * > You can specify multiple values for this parameter to enable multiple health check options. If the `HealthCheckType` parameter is specified, this parameter is ignored.
   */
  healthCheckTypes?: string[];
  /**
   * @remarks
   * The instance ID. When you create a scaling group, Auto Scaling obtains the required configuration information from the specified instance and performs automatic creation of a scaling configuration.
   * 
   * @example
   * i-28wt4****
   */
  instanceId?: string;
  /**
   * @remarks
   * The handling method for an instance that fails to be started during a scale-out activity of the scaling group. Valid values:
   * 1. release (default): releases the instance that fails to be started.
   * 2. retain: retains the instance that fails to be started in the scaling group in the stopped state. The system will continue to attempt to start the instance during the next scale-out activity. Note: Stopped instances are counted towards the MaxSize of the scaling group. If the capacity of stopped instances reaches MaxSize, the scale-out activity will not create new instances and will only start instances from the stopped state, which may cause continuous scale-out failures.
   * 
   * This parameter takes effect when ScalingPolicy is set to recycle or forcerecycle.
   * 
   * @example
   * release
   */
  instanceStartFailurePolicy?: string;
  /**
   * @remarks
   * The ID of the instance launch template. This parameter is used to specify the launch template from which the scaling group obtains launch configuration information.
   * 
   * @example
   * lt-m5e3ofjr1zn1aw7****
   */
  launchTemplateId?: string;
  /**
   * @remarks
   * The instance type information that extends the launch template.
   */
  launchTemplateOverrides?: CreateScalingGroupRequestLaunchTemplateOverrides[];
  /**
   * @remarks
   * The version of the instance launch template. Valid values:
   * 
   * - A specific template version number.
   * 
   * - Default: always uses the default version of the template.
   * 
   * - Latest: always uses the latest version of the template.
   * 
   * @example
   * Default
   */
  launchTemplateVersion?: string;
  /**
   * @remarks
   * The list of lifecycle hook information.
   */
  lifecycleHooks?: CreateScalingGroupRequestLifecycleHooks[];
  /**
   * @remarks
   * The list of load balancing configurations.
   */
  loadBalancerConfigs?: CreateScalingGroupRequestLoadBalancerConfigs[];
  /**
   * @remarks
   * The IDs of the Classic Load Balancing (CLB) instances. The value can be a JSON array that contains multiple CLB instance IDs. Separate multiple IDs with commas (,).
   * 
   * <props="china">The maximum number of CLB instances that can be associated with a single scaling group depends on your Auto Scaling usage. Go to [Quota Center](https://quotas.console.aliyun.com/products/ess/quotas) to view the quota for the **maximum number of load balancing instances that can be associated with a single scaling group**.
   * 
   * <props="intl">The maximum number of CLB instances that can be associated with a single scaling group depends on your Auto Scaling usage. Go to [Quota Center](https://quotas.console.aliyun.com/products/ess/quotas) to view the quota for the **maximum number of load balancing instances that can be associated with a single scaling group**.
   * 
   * <props="partner">The maximum number of CLB instances that can be associated with a single scaling group depends on your Auto Scaling usage. Go to Quota Center to view the quota for the **maximum number of load balancing instances that can be associated with a single scaling group**.
   * 
   * @example
   * ["lb-bp1u7etiogg38yvwz****", "lb-bp168cqrux9ai9l7f****", "lb-bp1jv3m9zvj22ufxp****"]
   */
  loadBalancerIds?: string;
  /**
   * @remarks
   * The maximum lifetime of an instance in the scaling group. Unit: seconds.
   * 
   * Valid values: 86400 to the maximum value of an integer.
   * 
   * Default value: null.
   * 
   * @example
   * 86400
   */
  maxInstanceLifetime?: number;
  /**
   * @remarks
   * The maximum number of instances in the scaling group. If the number of instances in the scaling group is greater than the value of MaxSize, Auto Scaling automatically removes instances. 
   * 
   * <props="china">The value range of MaxSize depends on your Auto Scaling usage. Go to [Quota Center](https://quotas.console.aliyun.com/products/ess/quotas) to view the quota for the **maximum number of instances that can be configured in a single scaling group**.
   * 
   * <props="intl">The value range of MaxSize depends on your Auto Scaling usage. Go to [Quota Center](https://quotas.console.aliyun.com/products/ess/quotas) to view the quota for the **maximum number of instances that can be configured in a single scaling group**.
   * 
   * <props="partner">The value range of MaxSize depends on your Auto Scaling usage. Go to Quota Center to view the quota for the **maximum number of instances that can be configured in a single scaling group**.
   * 
   * For example, if the quota for the **maximum number of instances that can be configured in a single scaling group** is 2000, the value range of MaxSize is 0 to 2000.
   * 
   * This parameter is required.
   * 
   * @example
   * 20
   */
  maxSize?: number;
  /**
   * @remarks
   * The minimum number of instances in the scaling group. If the number of instances in the scaling group is less than the value of MinSize, Auto Scaling performs automatic creation of instances. 
   * 
   * > The value of MinSize must be less than or equal to the value of MaxSize.
   * 
   * This parameter is required.
   * 
   * @example
   * 2
   */
  minSize?: number;
  /**
   * @remarks
   * The scaling policy for ECS instances in a multi-zone scaling group. Valid values: 
   *          
   * - PRIORITY: the vSwitches specified by VSwitchIds are prioritized in the order they are specified. Auto Scaling preferentially attempts to scale instances in the zone where the highest-priority vSwitch resides. If the scaling fails, Auto Scaling automatically attempts to scale instances in the zone of the next highest-priority vSwitch.  
   * - COST_OPTIMIZED: during a scale-out activity, Auto Scaling attempts to create ECS instances in ascending order of vCPU unit price. During a scale-in activity, Auto Scaling attempts to remove ECS instances in descending order of vCPU unit price. If the scaling configuration specifies multiple instance types that use the spot billing method, Auto Scaling preferentially creates spot instances. You can use the CompensateWithOnDemand parameter to specify whether to automatically attempt to create pay-as-you-go instances when spot instances cannot be created due to insufficient inventory or other reasons. 
   * 
   *     > The COST_OPTIMIZED value takes effect only when the scaling configuration specifies multiple instance types or uses spot instances. 
   * - BALANCE: evenly allocate ECS instances across the multiple zones specified for the scaling group. If the distribution becomes unbalanced across zones due to insufficient inventory or other reasons, you can invoke the [RebalanceInstance](https://help.aliyun.com/document_detail/71516.html) operation to rebalance the resources.
   * 
   *     > If the MultiAZPolicy parameter is set to BALANCE, the effect is the same as when the MultiAZPolicy parameter is set to COMPOSABLE and the AzBalance parameter is set to true. 
   * - COMPOSABLE: a combined policy that allows you to combine the preceding multi-zone scaling policies for ECS instances based on your needs. You can also specify additional parameters to control the capacity of the scaling group in a more fine-grained manner.
   * 
   * Default value: PRIORITY.
   * 
   * @example
   * PRIORITY
   */
  multiAZPolicy?: string;
  /**
   * @remarks
   * The minimum number of pay-as-you-go instances required in the scaling group. Valid values: 0 to 1000. If the number of pay-as-you-go instances is less than this value, Auto Scaling preferentially creates pay-as-you-go instances.
   * 
   * @example
   * 30
   */
  onDemandBaseCapacity?: number;
  /**
   * @remarks
   * The percentage of pay-as-you-go instances among the instances that exceed the minimum number of pay-as-you-go instances specified by OnDemandBaseCapacity. Valid values: 0 to 100.
   * 
   * @example
   * 20
   */
  onDemandPercentageAboveBaseCapacity?: number;
  ownerAccount?: string;
  ownerId?: number;
  /**
   * @remarks
   * The region ID of the scaling group.
   * 
   * This parameter is required.
   * 
   * @example
   * cn-qingdao
   */
  regionId?: string;
  /**
   * @remarks
   * The filtering policy for the instance scale-in policy. Valid values:
   * 
   * - OldestInstance: removes the ECS instances that were added to the scaling group at the earliest point in time.
   * - NewestInstance: removes the ECS instances that were added to the scaling group at the latest point in time.
   * - OldestScalingConfiguration: removes the ECS instances that were created by using the earliest scaling configuration.
   * - CustomPolicy: removes ECS instances based on a custom scale-in policy Function.
   * 
   * The scaling configuration mentioned in OldestScalingConfiguration refers to the instance configuration source in the scaling group, including scaling configurations and launch templates. CustomPolicy can only be set as the first removal policy. If you specify CustomPolicy, you must also specify the CustomPolicyARN parameter.
   * 
   * > The removal of ECS instances from a scaling group is also affected by the multi-zone scaling policy (MultiAZPolicy) of the scaling group. For more information, see [Settings for combined policy of removing instances](https://help.aliyun.com/document_detail/254822.html).
   */
  removalPolicies?: string[];
  /**
   * @remarks
   * The ID of the resource group to which the newly created scaling group belongs.
   * > Assigns the newly created scaling group to the specified resource group. If you do not specify this parameter, the scaling group belongs to the default resource group.
   * 
   * @example
   * rg-123******
   */
  resourceGroupId?: string;
  resourceOwnerAccount?: string;
  /**
   * @remarks
   * The name of the scaling group. The name must be unique within a region.
   * 
   * The name must be 2 to 64 characters in length, and can contain digits, underscores (_), hyphens (-), and periods (.). It must start with a digit, a letter, or a Chinese character.
   * 
   * Default value: the value of the ScalingGroupId parameter.
   * 
   * @example
   * scalinggroup****
   */
  scalingGroupName?: string;
  /**
   * @remarks
   * The reclaim mode of the scaling group. Valid values: 
   *          
   * - recycle: sets the reclaim mode of the scaling group to the shutdown and reclaim mode.  
   * - release: sets the reclaim mode of the scaling group to the release mode.
   * - forcerelease: sets the reclaim mode of the scaling group to the force release mode.
   *     > If you select forcerelease, the system forcibly releases instances in the Running state during a scale-down activity. Forcibly releasing an instance is equivalent to a power-off operation, which erases temporary data in the memory and storage of the instance. The data cannot be recovered. Proceed with caution.
   * - forcerecycle: sets the reclaim mode of the scaling group to the force shutdown and reclaim mode.
   *     > If you select forcerecycle, the system forcibly shuts down instances in the Running state during a scale-down activity. Forcibly shutting down an instance is equivalent to a power-off operation, which erases temporary data in the memory and storage of the instance. The data cannot be recovered. Proceed with caution.
   * 
   * 
   * The ScalingPolicy parameter specifies the reclaim mode of the scaling group, but the specific action performed when an instance is removed from the scaling group is determined by the RemovePolicy parameter of the RemoveInstances operation. For more information, see [RemoveInstances](https://help.aliyun.com/document_detail/25955.html).
   * 
   * @example
   * recycle
   */
  scalingPolicy?: string;
  /**
   * @remarks
   * The collection of load balancing server group information.
   * > You cannot specify the same server group settings in both AlbServerGroups and ServerGroups.
   */
  serverGroups?: CreateScalingGroupRequestServerGroups[];
  /**
   * @remarks
   * The spot capacity distribution policy. You can use this parameter to separately specify the distribution policy for spot capacity. This parameter takes effect only when the `MultiAZPolicy` parameter is set to `COMPOSABLE`. Valid values:
   * 
   * - priority: creates instances based on the order of the configured instance types.
   * 
   * - lowestPrice: creates instances based on the unit price per vCPU of the instance types in ascending order.
   * 
   * Default value: priority.
   * 
   * @example
   * lowestPrice
   */
  spotAllocationStrategy?: string;
  /**
   * @remarks
   * The number of available instance types. The scaling group evenly creates spot instances across multiple instance types with the lowest cost. Valid values: 1 to 10.
   * 
   * @example
   * 5
   */
  spotInstancePools?: number;
  /**
   * @remarks
   * Specifies whether to enable the auto-provisioning policy to supplement spot instances. After this feature is enabled, when Auto Scaling group receives a system message indicating that a spot instance is to be reclaimed, Auto Scaling group attempts to create a new instance to replace the spot instance to be reclaimed.
   * 
   * @example
   * true
   */
  spotInstanceRemedy?: boolean;
  /**
   * @remarks
   * The timeout period for waiting for an ECS instance to be stopped during the scale-in process. Unit: seconds.
   * Valid values: 30 to 240.
   * 
   * > - This parameter takes effect only during the scale-in process when the ScalingPolicy parameter is set to release.  
   * > - If this parameter is specified, the system waits for a maximum of the StopInstanceTimeout period for the instance to be stopped. After the timeout period elapses, the scale-in process continues regardless of whether the instance is stopped.  
   * > - If this parameter is not specified, the system waits for a long time for the instance to be stopped. The scale-in process continues only after the instance is stopped. If the instance fails to be stopped, the scale-in process is rolled back and the scale-in fails.
   * 
   * @example
   * 60
   */
  stopInstanceTimeout?: number;
  /**
   * @remarks
   * > This parameter is not available.
   * 
   * @example
   * false
   */
  syncAlarmRuleToCms?: boolean;
  /**
   * @remarks
   * The collection of tag information for the scaling group.
   */
  tags?: CreateScalingGroupRequestTags[];
  /**
   * @remarks
   * The collection of information about the virtual server groups associated with the scaling group.
   */
  VServerGroups?: CreateScalingGroupRequestVServerGroups[];
  /**
   * @remarks
   * The ID of the vSwitch. After you specify this parameter, the network type of the scaling group is VPC.
   * 
   * > If you do not specify the VSwitchId or VSwitchIds parameter for the scaling group, the network type of the scaling group is classic network by default.
   * 
   * @example
   * vsw-bp14zolna43z266bq****
   */
  vSwitchId?: string;
  /**
   * @remarks
   * The IDs of one or more vSwitches. If you specify the VSwitchIds parameter, the VSwitchId parameter is ignored. After you specify this parameter, the network type of the scaling group is VPC.
   * 
   * When you specify multiple vSwitches:
   * 
   * - The vSwitches must belong to the same VPC.
   * 
   * - The vSwitches can reside in different zones.
   * 
   * - The vSwitches are prioritized in ascending order of their numeric values. 1 indicates the highest priority. If instances cannot be created in the zone of a higher-priority vSwitch, Auto Scaling automatically selects the next highest-priority vSwitch to create instances.
   * 
   * > If you do not specify the VSwitchId or VSwitchIds parameter for the scaling group, the network type of the scaling group is classic network by default.
   */
  vSwitchIds?: string[];
  /**
   * @remarks
   * The behavior policy of the scaling group during zone shift.
   */
  zoneShiftPolicy?: CreateScalingGroupRequestZoneShiftPolicy;
  static names(): { [key: string]: string } {
    return {
      albServerGroups: 'AlbServerGroups',
      allocationStrategy: 'AllocationStrategy',
      autoRebalance: 'AutoRebalance',
      azBalance: 'AzBalance',
      balanceMode: 'BalanceMode',
      capacityOptions: 'CapacityOptions',
      clientToken: 'ClientToken',
      compensateWithOnDemand: 'CompensateWithOnDemand',
      containerGroupId: 'ContainerGroupId',
      customPolicyARN: 'CustomPolicyARN',
      DBInstanceIds: 'DBInstanceIds',
      DBInstances: 'DBInstances',
      defaultCooldown: 'DefaultCooldown',
      desiredCapacity: 'DesiredCapacity',
      groupDeletionProtection: 'GroupDeletionProtection',
      groupType: 'GroupType',
      healthCheckType: 'HealthCheckType',
      healthCheckTypes: 'HealthCheckTypes',
      instanceId: 'InstanceId',
      instanceStartFailurePolicy: 'InstanceStartFailurePolicy',
      launchTemplateId: 'LaunchTemplateId',
      launchTemplateOverrides: 'LaunchTemplateOverrides',
      launchTemplateVersion: 'LaunchTemplateVersion',
      lifecycleHooks: 'LifecycleHooks',
      loadBalancerConfigs: 'LoadBalancerConfigs',
      loadBalancerIds: 'LoadBalancerIds',
      maxInstanceLifetime: 'MaxInstanceLifetime',
      maxSize: 'MaxSize',
      minSize: 'MinSize',
      multiAZPolicy: 'MultiAZPolicy',
      onDemandBaseCapacity: 'OnDemandBaseCapacity',
      onDemandPercentageAboveBaseCapacity: 'OnDemandPercentageAboveBaseCapacity',
      ownerAccount: 'OwnerAccount',
      ownerId: 'OwnerId',
      regionId: 'RegionId',
      removalPolicies: 'RemovalPolicies',
      resourceGroupId: 'ResourceGroupId',
      resourceOwnerAccount: 'ResourceOwnerAccount',
      scalingGroupName: 'ScalingGroupName',
      scalingPolicy: 'ScalingPolicy',
      serverGroups: 'ServerGroups',
      spotAllocationStrategy: 'SpotAllocationStrategy',
      spotInstancePools: 'SpotInstancePools',
      spotInstanceRemedy: 'SpotInstanceRemedy',
      stopInstanceTimeout: 'StopInstanceTimeout',
      syncAlarmRuleToCms: 'SyncAlarmRuleToCms',
      tags: 'Tags',
      VServerGroups: 'VServerGroups',
      vSwitchId: 'VSwitchId',
      vSwitchIds: 'VSwitchIds',
      zoneShiftPolicy: 'ZoneShiftPolicy',
    };
  }

  static types(): { [key: string]: any } {
    return {
      albServerGroups: { 'type': 'array', 'itemType': CreateScalingGroupRequestAlbServerGroups },
      allocationStrategy: 'string',
      autoRebalance: 'boolean',
      azBalance: 'boolean',
      balanceMode: 'string',
      capacityOptions: CreateScalingGroupRequestCapacityOptions,
      clientToken: 'string',
      compensateWithOnDemand: 'boolean',
      containerGroupId: 'string',
      customPolicyARN: 'string',
      DBInstanceIds: 'string',
      DBInstances: { 'type': 'array', 'itemType': CreateScalingGroupRequestDBInstances },
      defaultCooldown: 'number',
      desiredCapacity: 'number',
      groupDeletionProtection: 'boolean',
      groupType: 'string',
      healthCheckType: 'string',
      healthCheckTypes: { 'type': 'array', 'itemType': 'string' },
      instanceId: 'string',
      instanceStartFailurePolicy: 'string',
      launchTemplateId: 'string',
      launchTemplateOverrides: { 'type': 'array', 'itemType': CreateScalingGroupRequestLaunchTemplateOverrides },
      launchTemplateVersion: 'string',
      lifecycleHooks: { 'type': 'array', 'itemType': CreateScalingGroupRequestLifecycleHooks },
      loadBalancerConfigs: { 'type': 'array', 'itemType': CreateScalingGroupRequestLoadBalancerConfigs },
      loadBalancerIds: 'string',
      maxInstanceLifetime: 'number',
      maxSize: 'number',
      minSize: 'number',
      multiAZPolicy: 'string',
      onDemandBaseCapacity: 'number',
      onDemandPercentageAboveBaseCapacity: 'number',
      ownerAccount: 'string',
      ownerId: 'number',
      regionId: 'string',
      removalPolicies: { 'type': 'array', 'itemType': 'string' },
      resourceGroupId: 'string',
      resourceOwnerAccount: 'string',
      scalingGroupName: 'string',
      scalingPolicy: 'string',
      serverGroups: { 'type': 'array', 'itemType': CreateScalingGroupRequestServerGroups },
      spotAllocationStrategy: 'string',
      spotInstancePools: 'number',
      spotInstanceRemedy: 'boolean',
      stopInstanceTimeout: 'number',
      syncAlarmRuleToCms: 'boolean',
      tags: { 'type': 'array', 'itemType': CreateScalingGroupRequestTags },
      VServerGroups: { 'type': 'array', 'itemType': CreateScalingGroupRequestVServerGroups },
      vSwitchId: 'string',
      vSwitchIds: { 'type': 'array', 'itemType': 'string' },
      zoneShiftPolicy: CreateScalingGroupRequestZoneShiftPolicy,
    };
  }

  validate() {
    if(Array.isArray(this.albServerGroups)) {
      $dara.Model.validateArray(this.albServerGroups);
    }
    if(this.capacityOptions && typeof (this.capacityOptions as any).validate === 'function') {
      (this.capacityOptions as any).validate();
    }
    if(Array.isArray(this.DBInstances)) {
      $dara.Model.validateArray(this.DBInstances);
    }
    if(Array.isArray(this.healthCheckTypes)) {
      $dara.Model.validateArray(this.healthCheckTypes);
    }
    if(Array.isArray(this.launchTemplateOverrides)) {
      $dara.Model.validateArray(this.launchTemplateOverrides);
    }
    if(Array.isArray(this.lifecycleHooks)) {
      $dara.Model.validateArray(this.lifecycleHooks);
    }
    if(Array.isArray(this.loadBalancerConfigs)) {
      $dara.Model.validateArray(this.loadBalancerConfigs);
    }
    if(Array.isArray(this.removalPolicies)) {
      $dara.Model.validateArray(this.removalPolicies);
    }
    if(Array.isArray(this.serverGroups)) {
      $dara.Model.validateArray(this.serverGroups);
    }
    if(Array.isArray(this.tags)) {
      $dara.Model.validateArray(this.tags);
    }
    if(Array.isArray(this.VServerGroups)) {
      $dara.Model.validateArray(this.VServerGroups);
    }
    if(Array.isArray(this.vSwitchIds)) {
      $dara.Model.validateArray(this.vSwitchIds);
    }
    if(this.zoneShiftPolicy && typeof (this.zoneShiftPolicy as any).validate === 'function') {
      (this.zoneShiftPolicy as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

