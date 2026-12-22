// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class Node extends $dara.Model {
  /**
   * @remarks
   * Specifies whether auto-renewal is enabled for the node. Valid values:
   * - true: Auto-renewal is enabled.
   * - false: Auto-renewal is disabled.
   * 
   * @example
   * false
   */
  autoRenew?: boolean;
  /**
   * @remarks
   * The auto-renewal duration for the node.
   * 
   * @example
   * 1
   */
  autoRenewDuration?: number;
  /**
   * @remarks
   * The unit of the auto-renewal duration for the node.
   * 
   * @example
   * Month
   */
  autoRenewDurationUnit?: string;
  /**
   * @remarks
   * The time when the node was created.
   * 
   * @example
   * 1603728394857
   */
  createTime?: number;
  /**
   * @remarks
   * The time when the node expires.
   * 
   * @example
   * 1603728394857
   */
  expireTime?: number;
  /**
   * @remarks
   * The instance type, which corresponds to the ECS instance type. You can call the [DescribeInstanceTypes](https://help.aliyun.com/document_detail/25620.html) operation of ECS to retrieve available instance types.
   * 
   * @example
   * ecs.g7.xlarge
   */
  instanceType?: string;
  /**
   * @remarks
   * The O&M mode status. Valid values:
   * - ON: The node is in O&M mode.
   * - OFF: The node is not in O&M mode.
   * 
   * An empty value indicates that the node is not in O&M mode.
   * 
   * @example
   * ON
   */
  maintenanceStatus?: string;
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
   * The type of the node group. Valid values:
   * - MASTER: master node group
   * - CORE: core node group
   * - TASK: task node group
   * 
   * @example
   * CORE
   */
  nodeGroupType?: string;
  /**
   * @remarks
   * The ID of the node.
   * 
   * @example
   * i-bp1cudc25w2bfwl5****
   */
  nodeId?: string;
  /**
   * @remarks
   * The name of the node.
   * 
   * @example
   * core1-1
   */
  nodeName?: string;
  /**
   * @remarks
   * The status of the node. Valid values:
   * - Pending: The node is being created.
   * - Starting: The node is starting.
   * - Running: The node is running.
   * - Stopping: The node is stopping.
   * - Stopped: The node is stopped.
   * - Terminated: The node is terminated.
   * 
   * @example
   * Running
   */
  nodeState?: string;
  /**
   * @remarks
   * The private IP address.
   * 
   * @example
   * `10.10.**.**`
   */
  privateIp?: string;
  /**
   * @remarks
   * The public IP address.
   * 
   * @example
   * 42.1.1.**
   */
  publicIp?: string;
  /**
   * @remarks
   * The zone ID.
   * 
   * @example
   * cn-beijing-h
   */
  zoneId?: string;
  static names(): { [key: string]: string } {
    return {
      autoRenew: 'AutoRenew',
      autoRenewDuration: 'AutoRenewDuration',
      autoRenewDurationUnit: 'AutoRenewDurationUnit',
      createTime: 'CreateTime',
      expireTime: 'ExpireTime',
      instanceType: 'InstanceType',
      maintenanceStatus: 'MaintenanceStatus',
      nodeGroupId: 'NodeGroupId',
      nodeGroupType: 'NodeGroupType',
      nodeId: 'NodeId',
      nodeName: 'NodeName',
      nodeState: 'NodeState',
      privateIp: 'PrivateIp',
      publicIp: 'PublicIp',
      zoneId: 'ZoneId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      autoRenew: 'boolean',
      autoRenewDuration: 'number',
      autoRenewDurationUnit: 'string',
      createTime: 'number',
      expireTime: 'number',
      instanceType: 'string',
      maintenanceStatus: 'string',
      nodeGroupId: 'string',
      nodeGroupType: 'string',
      nodeId: 'string',
      nodeName: 'string',
      nodeState: 'string',
      privateIp: 'string',
      publicIp: 'string',
      zoneId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

