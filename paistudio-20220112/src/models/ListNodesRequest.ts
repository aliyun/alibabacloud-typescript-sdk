// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListNodesRequestHealthCount extends $dara.Model {
  /**
   * @remarks
   * The comparison operator. Valid values: ge, gte, eq, lte, and lt.
   * 
   * @example
   * le
   */
  operation?: string;
  /**
   * @remarks
   * The threshold for the number of healthy nodes.
   * 
   * @example
   * 3
   */
  value?: number;
  static names(): { [key: string]: string } {
    return {
      operation: 'operation',
      value: 'value',
    };
  }

  static types(): { [key: string]: any } {
    return {
      operation: 'string',
      value: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListNodesRequestHealthRate extends $dara.Model {
  /**
   * @remarks
   * The comparison operator. Valid values: ge, gte, eq, lte, and lt.
   * 
   * @example
   * ge
   */
  operation?: string;
  /**
   * @remarks
   * The health rate threshold, in percentage.
   * 
   * @example
   * 50
   */
  value?: number;
  static names(): { [key: string]: string } {
    return {
      operation: 'operation',
      value: 'value',
    };
  }

  static types(): { [key: string]: any } {
    return {
      operation: 'string',
      value: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListNodesRequest extends $dara.Model {
  /**
   * @remarks
   * The accelerator type. Valid values:
   * 
   * - CPU
   * - GPU
   * 
   * Default value: empty, which indicates all types.
   * 
   * @example
   * CPU
   */
  acceleratorType?: string;
  /**
   * @remarks
   * The zone where the nodes reside.
   * 
   * @example
   * C0
   */
  availabilityZone?: string;
  /**
   * @remarks
   * The Clique ID.
   * 
   * @example
   * abcdee-fffxxx
   */
  cliqueID?: string;
  /**
   * @remarks
   * The performance level of the cloud disk.
   * 
   * @example
   * PL2
   */
  diskPL?: string;
  /**
   * @remarks
   * Used together with ResourceGroupIds to display nodes in the resource group that are bound to specific quotas.
   * 
   * @example
   * quotamtl37ge7gkvdz
   */
  filterByQuotaId?: string;
  /**
   * @remarks
   * Used together with QuotaId to display nodes in the quota that belong to specific resource groups.
   * 
   * @example
   * rg69rj0leslwdnbe
   */
  filterByResourceGroupIds?: string;
  /**
   * @remarks
   * The GPU type. Fuzzy match is supported.
   * 
   * @example
   * T4
   */
  GPUType?: string;
  /**
   * @remarks
   * The number of healthy nodes.
   */
  healthCount?: ListNodesRequestHealthCount;
  /**
   * @remarks
   * The health rate of the nodes, which is the proportion of healthy nodes.
   */
  healthRate?: ListNodesRequestHealthRate;
  /**
   * @remarks
   * The name of the hypernode.
   * 
   * @example
   * lingjkn6xhnqja0z-mgre9zij72hpdug4-hyper
   */
  hyperNode?: string;
  /**
   * @remarks
   * The HyperZone where the nodes reside.
   * 
   * @example
   * A0
   */
  hyperZone?: string;
  /**
   * @remarks
   * The layout mode.
   * 
   * @example
   * Tree
   */
  layoutMode?: string;
  /**
   * @remarks
   * The IDs of the machine groups to which the nodes belong.
   * 
   * @example
   * mg124
   */
  machineGroupIds?: string;
  /**
   * @remarks
   * The names of the nodes to display, separated by commas.
   * 
   * @example
   * lingjxxxx
   */
  nodeNames?: string;
  /**
   * @remarks
   * The status of the nodes. Separate multiple values with commas. If you do not specify this parameter, the system returns a list of nodes in all states.
   * 
   * @example
   * Ready
   */
  nodeStatuses?: string;
  /**
   * @remarks
   * The list of resource node specifications, separated by commas. If you do not specify this parameter, the system returns a list of machines of all resource node specifications.
   * 
   * @example
   * ecs.c6.xlarge
   */
  nodeTypes?: string;
  /**
   * @remarks
   * The sorting order. Valid values:
   * - desc: descending order.
   * - asc: ascending order.
   * 
   * @example
   * desc
   */
  order?: string;
  /**
   * @remarks
   * The order ID information.
   * 
   * @example
   * 260590501560397
   */
  orderInstanceIds?: string;
  /**
   * @remarks
   * The order status of the nodes.
   * 
   * @example
   * Ready
   */
  orderStatuses?: string;
  /**
   * @remarks
   * The page number. Pages start from 1.
   * 
   * @example
   * 2
   */
  pageNumber?: number;
  /**
   * @remarks
   * The number of entries per page in a paging query.
   * 
   * @example
   * 10
   */
  pageSize?: number;
  /**
   * @remarks
   * The billing method of the node orders.
   * 
   * @example
   * PREPAY
   */
  paymentType?: string;
  /**
   * @remarks
   * The number of pods on the node.
   * 
   * @example
   * 1
   */
  podNum?: number;
  /**
   * @remarks
   * The ID of the resource quota to which the node belongs.
   * 
   * @example
   * quotamtl37ge7gkvdz
   */
  quotaId?: string;
  /**
   * @remarks
   * The reason codes for the current status of the nodes.
   * 
   * @example
   * CordonByUser
   */
  reasonCodes?: string;
  /**
   * @remarks
   * The list of resource group IDs, separated by commas. You must specify either this parameter or QuotaId. Constraints:
   * 1. The user ID of the specified resource group must match the user ID of the request.
   * 2. The resource groups in the list must be of the same type.
   * 3. The VPCs recorded for the resource groups in the list must be the same.
   * 
   * @example
   * rg69rj0leslwdnbe
   */
  resourceGroupIds?: string;
  /**
   * @remarks
   * The name of the resource group.
   * 
   * @example
   * rg-dlc
   */
  resourceGroupName?: string;
  /**
   * @remarks
   * The sorting criterion.
   * 
   * @example
   * GmtCreateTime
   */
  sortBy?: string;
  /**
   * @remarks
   * Specifies whether to return resource usage information. This parameter takes effect only when QuotaId is specified.
   * 
   * @example
   * false
   */
  verbose?: boolean;
  /**
   * @remarks
   * The number of workloads on the node.
   * 
   * @example
   * 1
   */
  workloadNum?: number;
  /**
   * @remarks
   * The ID of the workspace to which the nodes belong.
   * 
   * @example
   * 12345
   */
  workspaceId?: string;
  static names(): { [key: string]: string } {
    return {
      acceleratorType: 'AcceleratorType',
      availabilityZone: 'AvailabilityZone',
      cliqueID: 'CliqueID',
      diskPL: 'DiskPL',
      filterByQuotaId: 'FilterByQuotaId',
      filterByResourceGroupIds: 'FilterByResourceGroupIds',
      GPUType: 'GPUType',
      healthCount: 'HealthCount',
      healthRate: 'HealthRate',
      hyperNode: 'HyperNode',
      hyperZone: 'HyperZone',
      layoutMode: 'LayoutMode',
      machineGroupIds: 'MachineGroupIds',
      nodeNames: 'NodeNames',
      nodeStatuses: 'NodeStatuses',
      nodeTypes: 'NodeTypes',
      order: 'Order',
      orderInstanceIds: 'OrderInstanceIds',
      orderStatuses: 'OrderStatuses',
      pageNumber: 'PageNumber',
      pageSize: 'PageSize',
      paymentType: 'PaymentType',
      podNum: 'PodNum',
      quotaId: 'QuotaId',
      reasonCodes: 'ReasonCodes',
      resourceGroupIds: 'ResourceGroupIds',
      resourceGroupName: 'ResourceGroupName',
      sortBy: 'SortBy',
      verbose: 'Verbose',
      workloadNum: 'WorkloadNum',
      workspaceId: 'WorkspaceId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      acceleratorType: 'string',
      availabilityZone: 'string',
      cliqueID: 'string',
      diskPL: 'string',
      filterByQuotaId: 'string',
      filterByResourceGroupIds: 'string',
      GPUType: 'string',
      healthCount: ListNodesRequestHealthCount,
      healthRate: ListNodesRequestHealthRate,
      hyperNode: 'string',
      hyperZone: 'string',
      layoutMode: 'string',
      machineGroupIds: 'string',
      nodeNames: 'string',
      nodeStatuses: 'string',
      nodeTypes: 'string',
      order: 'string',
      orderInstanceIds: 'string',
      orderStatuses: 'string',
      pageNumber: 'number',
      pageSize: 'number',
      paymentType: 'string',
      podNum: 'number',
      quotaId: 'string',
      reasonCodes: 'string',
      resourceGroupIds: 'string',
      resourceGroupName: 'string',
      sortBy: 'string',
      verbose: 'boolean',
      workloadNum: 'number',
      workspaceId: 'string',
    };
  }

  validate() {
    if(this.healthCount && typeof (this.healthCount as any).validate === 'function') {
      (this.healthCount as any).validate();
    }
    if(this.healthRate && typeof (this.healthRate as any).validate === 'function') {
      (this.healthRate as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

