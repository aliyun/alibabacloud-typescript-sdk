// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ModifyDBClusterEndpointZonalRequest extends $dara.Model {
  /**
   * @remarks
   * Specifies whether to automatically add new nodes to the endpoint. Valid values: 
   * 
   * - **Enable**: yes
   * - **Disable**: no (default)
   * 
   * @example
   * Enable
   */
  autoAddNewNodes?: string;
  /**
   * @remarks
   * The client token that is used to ensure the idempotence of the request and prevent duplicate submissions. You can generate the value of this parameter on the client side. The value must be unique across different requests and is case-sensitive. It can contain up to 64 ASCII characters.
   * 
   * @example
   * 6000170000591aed949d0f******************
   */
  clientToken?: string;
  /**
   * @remarks
   * The ID of the edge cloud cluster. You can call DescribeDBClustersZonal to query the ID. The IDs of common PolarDB clusters returned by DescribeDBClusters are not supported.
   * 
   * This parameter is required.
   * 
   * @example
   * pc-**************
   */
  DBClusterId?: string;
  /**
   * @remarks
   * The name of the endpoint.
   * 
   * @example
   * test
   */
  DBEndpointDescription?: string;
  /**
   * @remarks
   * The ID of the cluster endpoint.
   * 
   * This parameter is required.
   * 
   * @example
   * pe-****************
   */
  DBEndpointId?: string;
  /**
   * @remarks
   * The advanced configurations of the cluster endpoint. The value is in JSON format. You can configure the consistency level, transaction splitting, whether the primary node accepts reads, transaction-level connection pooling.
   * 
   * * To set the load balancing policy, use the format `{"LoadBalancePolicy":"Load balancing policy"}`. Valid values:   
   *     * **0**: load balancing based on the number of connections (default)
   *     * **1**: load balancing based on the number of active requests
   * 
   * * To specify whether the primary node accepts reads, use the format `{"MasterAcceptReads":"Whether the primary node accepts reads"}`. Valid values:
   *     * **on**: The primary node accepts reads (default).
   *     * **off**: The primary node does not accept reads.
   * 
   * * To configure transaction splitting, use the format `{"DistributedTransaction":"Transaction splitting"}`. Valid values:
   *     * **on**: enables transaction splitting (default)
   *     * **off**: disables transaction splitting
   * 
   * * To set the consistency level, use the format `{"ConsistLevel":"Consistency level"}`. Valid values:
   *     * **0**: eventual consistency (weak)
   *     * **1**: session consistency (medium) (default)
   *     * **2**: global consistency (strong)
   * 
   * * To set the timeout period for global consistency reads, use the format `{"ConsistTimeout":"Timeout period for global consistency reads"}`. Valid values: 0 to 60000. Default value: 20. Unit: milliseconds.
   * 
   * * To set the timeout period for session consistency reads, use the format `{"ConsistSessionTimeout":"Timeout period for session consistency reads"}`. Valid values: 0 to 60000. Default value: 0. Unit: milliseconds.
   * 
   * * To set the timeout action for global (or session) consistency reads, use the format `{"ConsistTimeoutAction":"Timeout action for global consistency reads"}`. Valid values:
   *     * **0**: forwards read requests to the primary node (default).
   *     * **1**: The proxy returns the error message "wait replication complete timeout, please retry" to the application.
   * 
   * * To configure the connection pool, use the format `{"ConnectionPersist":"Connection pool"}`. Valid values:
   *     * **off**: disables the connection pool (default)
   *     * **Session**: enables the session-level connection pool
   *     * **Transaction**: enables the transaction-level connection pool
   * 
   * * To configure parallel query, use the format `{"MaxParallelDegree":"Parallel query"}`. Valid values:
   *     * **on**: enables parallel query
   *     * **off**: disables parallel query (default)
   * 
   * * To configure automatic request distribution among row offload reads from primary nodes, use the format `{"EnableHtapImci":"Automatic request distribution among row offload reads from primary nodes"}`. Valid values:
   *     * **on**: enables automatic request distribution among row offload reads from primary nodes
   *     * **off**: disables automatic request distribution among row offload reads from primary nodes (default)
   * 
   * 
   * * To specify whether to enable overload protection, use the format `{"EnableOverloadThrottle":"Whether to enable overload protection"}`. Valid values:
   *     * **on**: enables overload protection
   *     * **off**: disables overload protection (default)
   * 
   * > * You can configure transaction splitting, whether the primary node accepts reads, connection pooling, and overload protection only when the read/write mode of the PolarDB for MySQL cluster endpoint is set to **read and write (automatic read/write splitting)**.
   * > * When the read/write mode of the PolarDB for MySQL cluster endpoint is set to **read-only**, both **load balancing based on the number of connections** and **load balancing based on the number of active requests** are supported. When the read/write mode is set to **read and write (automatic read/write splitting)**, only **load balancing based on the number of active requests** is supported.
   * > * You can configure automatic request distribution among row offload reads from primary nodes when the read/write mode of the PolarDB for MySQL cluster endpoint is set to **read and write (automatic read/write splitting)**, or when the read/write mode is set to **read-only** and the load balancing policy is set to **load balancing based on the number of active requests**.
   * > * Only PolarDB for MySQL supports setting the consistency level to global consistency.
   * > * If **ReadWriteMode** is set to **ReadOnly**, the consistency level can only be set to **0**.
   * > * You can configure the consistency level, transaction splitting, whether the primary node accepts reads, transaction-level connection pooling at the same time. Example: `{"ConsistLevel":"1","DistributedTransaction":"on","ConnectionPersist":"Session","MasterAcceptReads":"on"}`.
   * > * The configuration of transaction splitting is restricted by the consistency level. For example, if the consistency level is set to **0**, transaction splitting cannot be enabled. If the consistency level is set to **1** or **2**, transaction splitting can be enabled.
   * 
   * @example
   * {\"DistributedTransaction\":\"off\",\"ConsistLevel\":\"0\",\"LoadBalanceStrategy\":\"load\",\"MasterAcceptReads\":\"on\"}
   */
  endpointConfig?: string;
  /**
   * @remarks
   * The read-only nodes that you want to add to the endpoint. Separate multiple node IDs with commas (,). Default value: the original nodes.
   * 
   * > * For PolarDB for MySQL, you must specify node IDs.
   * > * For PolarDB for PostgreSQL and PolarDB for PostgreSQL (Compatible with Oracle), you must specify node role names, such as `Writer,Reader1,Reader2`.
   * > * If **ReadWriteMode** is set to **ReadOnly**, you can add only one node. However, if this node fails, the endpoint may be unavailable for up to 1 hour. Do not use this configuration in production environments. Select at least two nodes to improve availability.
   * > * If **ReadWriteMode** is set to **ReadWrite**, select at least two nodes.
   *     * For PolarDB for MySQL, you can select any two nodes. If both nodes are read-only nodes, write requests are forwarded to the primary node.
   *     * For PolarDB for PostgreSQL and PolarDB for PostgreSQL (Compatible with Oracle), the primary node must be included.
   * 
   * @example
   * pi-**************,pi-*************
   */
  nodes?: string;
  ownerAccount?: string;
  ownerId?: number;
  /**
   * @remarks
   * The timeout policy for global consistency. Valid values:
   * 
   * - **0**: sends the request to the primary node.
   * 
   * - **2**: degrades upon timeout. If a global consistency read times out, the query is automatically downgraded to regular requests, and the client does not receive an error message.
   * 
   * @example
   * 0
   */
  polarSccTimeoutAction?: string;
  /**
   * @remarks
   * The timeout period for global consistency.
   * 
   * @example
   * 100
   */
  polarSccWaitTimeout?: string;
  /**
   * @remarks
   * The read/write mode. Valid values:
   * 
   * - **ReadWrite**: read and write (automatic read/write splitting)
   * - **ReadOnly**: read-only
   * 
   * @example
   * ReadWrite
   */
  readWriteMode?: string;
  resourceOwnerAccount?: string;
  resourceOwnerId?: number;
  /**
   * @remarks
   * Specifies whether to enable the global consistency (high-performance mode) feature for the node. Valid values: on (enable) and off (disable).
   * 
   * @example
   * off
   */
  sccMode?: string;
  static names(): { [key: string]: string } {
    return {
      autoAddNewNodes: 'AutoAddNewNodes',
      clientToken: 'ClientToken',
      DBClusterId: 'DBClusterId',
      DBEndpointDescription: 'DBEndpointDescription',
      DBEndpointId: 'DBEndpointId',
      endpointConfig: 'EndpointConfig',
      nodes: 'Nodes',
      ownerAccount: 'OwnerAccount',
      ownerId: 'OwnerId',
      polarSccTimeoutAction: 'PolarSccTimeoutAction',
      polarSccWaitTimeout: 'PolarSccWaitTimeout',
      readWriteMode: 'ReadWriteMode',
      resourceOwnerAccount: 'ResourceOwnerAccount',
      resourceOwnerId: 'ResourceOwnerId',
      sccMode: 'SccMode',
    };
  }

  static types(): { [key: string]: any } {
    return {
      autoAddNewNodes: 'string',
      clientToken: 'string',
      DBClusterId: 'string',
      DBEndpointDescription: 'string',
      DBEndpointId: 'string',
      endpointConfig: 'string',
      nodes: 'string',
      ownerAccount: 'string',
      ownerId: 'number',
      polarSccTimeoutAction: 'string',
      polarSccWaitTimeout: 'string',
      readWriteMode: 'string',
      resourceOwnerAccount: 'string',
      resourceOwnerId: 'number',
      sccMode: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

