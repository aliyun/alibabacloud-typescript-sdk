// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class RestartDBInstanceRequest extends $dara.Model {
  /**
   * @remarks
   * The client token that is used to ensure the idempotence of the request and prevent duplicate submissions. You can use the client to generate the value, but you must ensure that it is unique among different requests. The token can contain only ASCII characters and cannot exceed 64 characters in length.
   * 
   * @example
   * qwertyui1234567
   */
  clientToken?: string;
  /**
   * @remarks
   * The instance ID. Before you invoke this operation, the instance must be in the Running state. You can invoke the DescribeDBInstanceAttribute operation and check the DBInstanceStatus field in the response to confirm the current state of the instance.
   * 
   * This parameter is required.
   * 
   * @example
   * dds-bpxxxxxxxx
   */
  DBInstanceId?: string;
  /**
   * @remarks
   * Specifies whether to perform a dry run on the request. Valid values:
   * - true: performs a dry run without calling the operation. The system checks the request parameters, request format, service limits, and inventory. If the request fails the dry run, the corresponding error is returned. If the request passes the dry run, the DryRunOperation error code is returned.
   * - false: sends a normal request. If the request passes the check, the operation is directly performed. Default value: false.
   */
  dryRun?: boolean;
  /**
   * @remarks
   * The ID of the shard or mongos node in the sharded cluster instance.
   * 
   * > If the instance is a sharded cluster instance and this parameter is not specified, the entire sharded cluster instance is restarted.
   * 
   * @example
   * d-bpxxxxxxxx
   */
  nodeId?: string;
  /**
   * @remarks
   * The type of the node to be restarted in the sharded cluster instance. Valid values:
   * - **db**: shard node.
   * - **mongos**: mongos node.
   * - **cs**: Configserver node.
   * 
   * @example
   * db
   */
  nodeType?: string;
  ownerAccount?: string;
  ownerId?: number;
  /**
   * @remarks
   * Specifies whether to restart mongos nodes in parallel. This parameter takes effect only when multiple mongos nodes are restarted at a time.
   */
  parallelRestartMongos?: boolean;
  resourceOwnerAccount?: string;
  resourceOwnerId?: number;
  /**
   * @remarks
   * The time when the instance is restarted. Valid values:
   * - 0: restarts the instance immediately.
   * - 1: restarts the instance within the O&M window.
   * 
   * @example
   * 0
   */
  switchMode?: string;
  static names(): { [key: string]: string } {
    return {
      clientToken: 'ClientToken',
      DBInstanceId: 'DBInstanceId',
      dryRun: 'DryRun',
      nodeId: 'NodeId',
      nodeType: 'NodeType',
      ownerAccount: 'OwnerAccount',
      ownerId: 'OwnerId',
      parallelRestartMongos: 'ParallelRestartMongos',
      resourceOwnerAccount: 'ResourceOwnerAccount',
      resourceOwnerId: 'ResourceOwnerId',
      switchMode: 'SwitchMode',
    };
  }

  static types(): { [key: string]: any } {
    return {
      clientToken: 'string',
      DBInstanceId: 'string',
      dryRun: 'boolean',
      nodeId: 'string',
      nodeType: 'string',
      ownerAccount: 'string',
      ownerId: 'number',
      parallelRestartMongos: 'boolean',
      resourceOwnerAccount: 'string',
      resourceOwnerId: 'number',
      switchMode: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

