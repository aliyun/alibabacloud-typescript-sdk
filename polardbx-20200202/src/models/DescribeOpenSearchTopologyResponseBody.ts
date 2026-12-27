// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeOpenSearchTopologyResponseBodyAccessDeniedDetail extends $dara.Model {
  /**
   * @remarks
   * The authentication action.
   * 
   * @example
   * polardbx:DescribeOpenSearchTopology
   */
  authAction?: string;
  /**
   * @remarks
   * The display name of the authentication principal.
   * 
   * @example
   * Sample RAM user
   */
  authPrincipalDisplayName?: string;
  /**
   * @remarks
   * The owner ID of the authentication principal.
   * 
   * @example
   * 111
   */
  authPrincipalOwnerId?: string;
  /**
   * @remarks
   * The type of the authentication principal.
   * 
   * @example
   * 222
   */
  authPrincipalType?: string;
  /**
   * @remarks
   * The diagnostic message.
   * 
   * @example
   * AQEAAAAAaKPfwjY0MzMyODRGLUZCQkQtNTA1RS04MUUxLTc5NTkzODk2MUIzMg==
   */
  encodedDiagnosticMessage?: string;
  /**
   * @remarks
   * The type of the cause for insufficient permissions.
   * 
   * @example
   * ImplicitDeny
   */
  noPermissionType?: string;
  /**
   * @remarks
   * The policy type.
   * 
   * @example
   * PRIORITY
   */
  policyType?: string;
  static names(): { [key: string]: string } {
    return {
      authAction: 'AuthAction',
      authPrincipalDisplayName: 'AuthPrincipalDisplayName',
      authPrincipalOwnerId: 'AuthPrincipalOwnerId',
      authPrincipalType: 'AuthPrincipalType',
      encodedDiagnosticMessage: 'EncodedDiagnosticMessage',
      noPermissionType: 'NoPermissionType',
      policyType: 'PolicyType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      authAction: 'string',
      authPrincipalDisplayName: 'string',
      authPrincipalOwnerId: 'string',
      authPrincipalType: 'string',
      encodedDiagnosticMessage: 'string',
      noPermissionType: 'string',
      policyType: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeOpenSearchTopologyResponseBodyDataHistoryNodes extends $dara.Model {
  /**
   * @remarks
   * The zone ID of the historical node.
   * 
   * @example
   * cn-beijing-f
   */
  availabilityZone?: string;
  /**
   * @remarks
   * The logical ID of the historical node. The same node uses the same ID in both the current node list and the historical node list.
   * 
   * @example
   * pxs-os-s-0a1b2c3d4e
   */
  nodeId?: string;
  /**
   * @remarks
   * The role of the historical node. A value of data indicates a data node, master indicates a master node, and dashboard indicates a dashboard node.
   * 
   * @example
   * data
   */
  role?: string;
  static names(): { [key: string]: string } {
    return {
      availabilityZone: 'AvailabilityZone',
      nodeId: 'NodeId',
      role: 'Role',
    };
  }

  static types(): { [key: string]: any } {
    return {
      availabilityZone: 'string',
      nodeId: 'string',
      role: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeOpenSearchTopologyResponseBodyDataNodes extends $dara.Model {
  /**
   * @remarks
   * The zone ID of the node.
   * 
   * @example
   * cn-beijing-f
   */
  availabilityZone?: string;
  /**
   * @remarks
   * The number of CPU cores of the node.
   * 
   * @example
   * 4
   */
  cpu?: number;
  /**
   * @remarks
   * The host address of the node.
   * 
   * @example
   * 192.0.2.10
   */
  host?: string;
  /**
   * @remarks
   * Indicates whether the current node is the leader node.
   */
  isLeader?: boolean;
  /**
   * @remarks
   * The memory capacity of the node, in GB.
   * 
   * @example
   * 16
   */
  memoryGB?: number;
  /**
   * @remarks
   * The logical ID of the node.
   * 
   * @example
   * pxs-os-s-0a1b2c3d4e
   */
  nodeId?: string;
  /**
   * @remarks
   * The name of the physical sub-instance to which the data node belongs. This parameter is returned only when the mapping between the data node and the sub-instance can be determined.
   * 
   * @example
   * pxs-bjr1a2b3c4d5e6-s
   */
  phyInstanceName?: string;
  /**
   * @remarks
   * The role of the current node.
   * 
   * @example
   * data
   */
  role?: string;
  /**
   * @remarks
   * The current running status of the node.
   * 
   * @example
   * active
   */
  status?: string;
  static names(): { [key: string]: string } {
    return {
      availabilityZone: 'AvailabilityZone',
      cpu: 'Cpu',
      host: 'Host',
      isLeader: 'IsLeader',
      memoryGB: 'MemoryGB',
      nodeId: 'NodeId',
      phyInstanceName: 'PhyInstanceName',
      role: 'Role',
      status: 'Status',
    };
  }

  static types(): { [key: string]: any } {
    return {
      availabilityZone: 'string',
      cpu: 'number',
      host: 'string',
      isLeader: 'boolean',
      memoryGB: 'number',
      nodeId: 'string',
      phyInstanceName: 'string',
      role: 'string',
      status: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeOpenSearchTopologyResponseBodyDataStorage extends $dara.Model {
  /**
   * @remarks
   * The number of replicas.
   * 
   * @example
   * 2
   */
  replicaCount?: number;
  /**
   * @remarks
   * The total storage capacity of the node, in GB.
   * 
   * @example
   * 500
   */
  storageTotalGB?: number;
  /**
   * @remarks
   * The storage type.
   * 
   * @example
   * cloud_auto
   */
  storageType?: string;
  static names(): { [key: string]: string } {
    return {
      replicaCount: 'ReplicaCount',
      storageTotalGB: 'StorageTotalGB',
      storageType: 'StorageType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      replicaCount: 'number',
      storageTotalGB: 'number',
      storageType: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeOpenSearchTopologyResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The list of nodes that existed within the queried time range. This list includes only the node ID, role, and zone.
   */
  historyNodes?: DescribeOpenSearchTopologyResponseBodyDataHistoryNodes[];
  /**
   * @remarks
   * The list of current nodes.
   */
  nodes?: DescribeOpenSearchTopologyResponseBodyDataNodes[];
  /**
   * @remarks
   * The storage information of the instance.
   */
  storage?: DescribeOpenSearchTopologyResponseBodyDataStorage;
  static names(): { [key: string]: string } {
    return {
      historyNodes: 'HistoryNodes',
      nodes: 'Nodes',
      storage: 'Storage',
    };
  }

  static types(): { [key: string]: any } {
    return {
      historyNodes: { 'type': 'array', 'itemType': DescribeOpenSearchTopologyResponseBodyDataHistoryNodes },
      nodes: { 'type': 'array', 'itemType': DescribeOpenSearchTopologyResponseBodyDataNodes },
      storage: DescribeOpenSearchTopologyResponseBodyDataStorage,
    };
  }

  validate() {
    if(Array.isArray(this.historyNodes)) {
      $dara.Model.validateArray(this.historyNodes);
    }
    if(Array.isArray(this.nodes)) {
      $dara.Model.validateArray(this.nodes);
    }
    if(this.storage && typeof (this.storage as any).validate === 'function') {
      (this.storage as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeOpenSearchTopologyResponseBody extends $dara.Model {
  /**
   * @remarks
   * The details of the access denial.
   */
  accessDeniedDetail?: DescribeOpenSearchTopologyResponseBodyAccessDeniedDetail;
  /**
   * @remarks
   * The data structure.
   */
  data?: DescribeOpenSearchTopologyResponseBodyData;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * 9B2F3840-5C98-475C-B269-2D5C3A31797C
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      accessDeniedDetail: 'AccessDeniedDetail',
      data: 'Data',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      accessDeniedDetail: DescribeOpenSearchTopologyResponseBodyAccessDeniedDetail,
      data: DescribeOpenSearchTopologyResponseBodyData,
      requestId: 'string',
    };
  }

  validate() {
    if(this.accessDeniedDetail && typeof (this.accessDeniedDetail as any).validate === 'function') {
      (this.accessDeniedDetail as any).validate();
    }
    if(this.data && typeof (this.data as any).validate === 'function') {
      (this.data as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

