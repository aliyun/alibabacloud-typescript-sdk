// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeAclsRequest extends $dara.Model {
  /**
   * @remarks
   * The operation type. Valid values:
   * 
   * - **Write**: write
   * 
   * - **Read**: read
   *  
   * - **Describe**: read TransactionalId
   *  
   * - **IdempotentWrite**: idempotent write to a cluster. This value is not supported for serverless instances. For serverless instances, use IDEMPOTENT_WRITE.
   *  
   * - **IDEMPOTENT_WRITE**: idempotent write to a cluster. This value is available only for serverless instances.
   *  
   * - **DESCRIBE_CONFIGS**: query configurations. This value is available only for serverless instances.
   * 
   * @example
   * Write
   */
  aclOperationType?: string;
  /**
   * @remarks
   * The authorization type. Valid values:
   * 
   * - DENY: deny
   * - ALLOW: allow
   * 
   * > This parameter is supported only for serverless instances.
   * 
   * @example
   * DENY
   */
  aclPermissionType?: string;
  /**
   * @remarks
   * The resource name.
   * 
   * - The name of the topic or group.
   * 
   * - You can use an asterisk (*) to specify all topics or groups.
   * 
   * > 
   * > - You can query the authorized resources by using an asterisk (*) only after you grant permissions to all resources.
   * 
   * This parameter is required.
   * 
   * @example
   * demo
   */
  aclResourceName?: string;
  /**
   * @remarks
   * The matching mode. Valid values:
   * 
   * - LITERAL: exact match
   * 
   * - PREFIXED: prefix match
   * 
   * @example
   * LITERAL
   */
  aclResourcePatternType?: string;
  /**
   * @remarks
   * The resource type. Valid values:
   * 
   * - **Topic**
   * 
   * - **Group**
   * 
   * - **Cluster**
   * - **TransactionalId**
   * 
   * This parameter is required.
   * 
   * @example
   * Topic
   */
  aclResourceType?: string;
  /**
   * @remarks
   * The source IP address.
   * 
   * 
   * 
   * >- You can specify only a specific IP address or an asterisk (*) to allow all IP addresses. CIDR blocks are not supported.
   * > - This parameter is supported only for serverless instances.
   * 
   * @example
   * 127.0.0.1
   */
  host?: string;
  /**
   * @remarks
   * The instance ID.
   * 
   * This parameter is required.
   * 
   * @example
   * alikafka_pre-cn-v0h1cng****
   */
  instanceId?: string;
  /**
   * @remarks
   * The region ID.
   * 
   * This parameter is required.
   * 
   * @example
   * cn-hangzhou
   */
  regionId?: string;
  /**
   * @remarks
   * The username.
   * - You can use an asterisk (*) to specify all users.
   * 
   * > 
   * > - You can query the authorized users by using an asterisk (*) only after you grant permissions to all users.
   * 
   * This parameter is required.
   * 
   * @example
   * test12****
   */
  username?: string;
  static names(): { [key: string]: string } {
    return {
      aclOperationType: 'AclOperationType',
      aclPermissionType: 'AclPermissionType',
      aclResourceName: 'AclResourceName',
      aclResourcePatternType: 'AclResourcePatternType',
      aclResourceType: 'AclResourceType',
      host: 'Host',
      instanceId: 'InstanceId',
      regionId: 'RegionId',
      username: 'Username',
    };
  }

  static types(): { [key: string]: any } {
    return {
      aclOperationType: 'string',
      aclPermissionType: 'string',
      aclResourceName: 'string',
      aclResourcePatternType: 'string',
      aclResourceType: 'string',
      host: 'string',
      instanceId: 'string',
      regionId: 'string',
      username: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

