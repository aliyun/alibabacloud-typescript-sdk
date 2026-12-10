// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ModifyDBClusterMigrationRequest extends $dara.Model {
  /**
   * @remarks
   * The specific endpoints to be switched. The value is a JSON string that contains the endpoints to be swapped in pairs.
   * > This parameter takes effect only when SwapConnectionString is set to true.
   * 
   * @example
   * {"rm-2ze73el581cs*****.mysql.pre.rds.aliyuncs.com":"pc-2ze8200s298e*****.mysql.polardb.pre.rds.aliyuncs.com","rm-2ze73el581cs86*****.mysql.pre.rds.aliyuncs.com":"test-p*****.mysql.polardb.pre.rds.aliyuncs.com"}
   */
  connectionStrings?: string;
  /**
   * @remarks
   * The ID of the PolarDB cluster.
   * 
   * This parameter is required.
   * 
   * @example
   * pc-**************
   */
  DBClusterId?: string;
  /**
   * @remarks
   * Instance ID of the new instance or cluster. Valid values:
   * * Before the switchover, enter instance ID of the PolarDB cluster to perform the switchover.
   * * After the switchover, enter instance ID of the ApsaraDB RDS instance to perform a rollback.
   * 
   * This parameter is required.
   * 
   * @example
   * pc-**************
   */
  newMasterInstanceId?: string;
  ownerAccount?: string;
  ownerId?: number;
  resourceOwnerAccount?: string;
  resourceOwnerId?: number;
  securityToken?: string;
  /**
   * @remarks
   * The instance ID of the source ApsaraDB RDS instance.
   * 
   * This parameter is required.
   * 
   * @example
   * rm-************
   */
  sourceRDSDBInstanceId?: string;
  /**
   * @remarks
   * Specifies whether to switch endpoints. Valid values:
   * 
   * - **true**: switches endpoints. You do not need to change the connection configurations of your application.
   * - **false**: does not switch endpoints. You must change the connection configurations of your application to the new PolarDB configurations.
   * 
   * Default value: **false**.
   * 
   * @example
   * false
   */
  swapConnectionString?: string;
  static names(): { [key: string]: string } {
    return {
      connectionStrings: 'ConnectionStrings',
      DBClusterId: 'DBClusterId',
      newMasterInstanceId: 'NewMasterInstanceId',
      ownerAccount: 'OwnerAccount',
      ownerId: 'OwnerId',
      resourceOwnerAccount: 'ResourceOwnerAccount',
      resourceOwnerId: 'ResourceOwnerId',
      securityToken: 'SecurityToken',
      sourceRDSDBInstanceId: 'SourceRDSDBInstanceId',
      swapConnectionString: 'SwapConnectionString',
    };
  }

  static types(): { [key: string]: any } {
    return {
      connectionStrings: 'string',
      DBClusterId: 'string',
      newMasterInstanceId: 'string',
      ownerAccount: 'string',
      ownerId: 'number',
      resourceOwnerAccount: 'string',
      resourceOwnerId: 'number',
      securityToken: 'string',
      sourceRDSDBInstanceId: 'string',
      swapConnectionString: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

