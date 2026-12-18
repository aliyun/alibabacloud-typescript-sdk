// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ModifySecurityGroupConfigurationRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the instance. You can modify the security group configuration only when the instance is in the `Running` state. Before invoking this operation, you can invoke **DescribeDBInstanceAttribute** to query the instance status **DBInstanceStatus**.
   * 
   * If the query result is `Running` but the modification still returns `OperationDenied.DBInstanceStatus`, check whether the instance is being migrated, restarted, or undergoing a configuration change. Wait for Related operations to complete, query the instance status again, and then retry.
   * 
   * This parameter is required.
   * 
   * @example
   * dds-bpxxxxxxxx
   */
  DBInstanceId?: string;
  ownerAccount?: string;
  ownerId?: number;
  resourceOwnerAccount?: string;
  resourceOwnerId?: number;
  /**
   * @remarks
   * The ID of the ECS security group.
   * 
   * > - You can associate up to 10 ECS security groups with a single instance.
   * > - You can call the ECS [DescribeSecurityGroup](https://help.aliyun.com/document_detail/25556.html) operation to query the security group IDs in the target region.
   * 
   * This parameter is required.
   * 
   * @example
   * sg-bpxxxxxxxx
   */
  securityGroupId?: string;
  static names(): { [key: string]: string } {
    return {
      DBInstanceId: 'DBInstanceId',
      ownerAccount: 'OwnerAccount',
      ownerId: 'OwnerId',
      resourceOwnerAccount: 'ResourceOwnerAccount',
      resourceOwnerId: 'ResourceOwnerId',
      securityGroupId: 'SecurityGroupId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      DBInstanceId: 'string',
      ownerAccount: 'string',
      ownerId: 'number',
      resourceOwnerAccount: 'string',
      resourceOwnerId: 'number',
      securityGroupId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

