// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ModifyDBInstanceConnectionStringRequest extends $dara.Model {
  /**
   * @remarks
   * The TDS port number for Babelfish for ApsaraDB RDS for PostgreSQL.
   * > This parameter is only applicable to ApsaraDB RDS for PostgreSQL instances. For more information about Babelfish for ApsaraDB RDS for PostgreSQL, see [Babelfish overview](https://help.aliyun.com/document_detail/428613.html).
   * 
   * @example
   * 1433
   */
  babelfishPort?: string;
  /**
   * @remarks
   * The prefix of the new endpoint. You can only modify the prefix of the **CurrentConnectionString** parameter.
   * > The prefix must be 8 to 64 characters in length and cannot contain Chinese characters or invalid characters (such as ~!#%^&*=+\|{}:\"",<>/?). We recommend that you use letters, digits, and hyphens (-).
   * 
   * This parameter is required.
   * 
   * @example
   * rm-****
   */
  connectionStringPrefix?: string;
  /**
   * @remarks
   * The current endpoint of the instance. The endpoint can be an internal endpoint or public endpoint, or a classic network endpoint in hybrid access mode.
   * > You cannot modify the read/write splitting endpoint.
   * 
   * This parameter is required.
   * 
   * @example
   * rm-uf6wjk5x****.mysql.rds.aliyuncs.com
   */
  currentConnectionString?: string;
  /**
   * @remarks
   * Instance ID of the instance. You can call the DescribeDBInstances operation to query instance ID.
   * 
   * This parameter is required.
   * 
   * @example
   * rm-uf6wjk5****
   */
  DBInstanceId?: string;
  /**
   * @remarks
   * The name of the group to which the general-purpose instance in the dedicated cluster belongs.
   * 
   * @example
   * rgc-bp1tkv8****
   */
  generalGroupName?: string;
  ownerAccount?: string;
  ownerId?: number;
  /**
   * @remarks
   * The PgBouncer port number.
   * > This parameter is only applicable to ApsaraDB RDS for PostgreSQL instances. You can modify the PgBouncer port number only if PgBouncer is enabled.
   * 
   * @example
   * 6432
   */
  PGBouncerPort?: string;
  /**
   * @remarks
   * The new port.
   * 
   * This parameter is required.
   * 
   * @example
   * 3306
   */
  port?: string;
  resourceOwnerAccount?: string;
  resourceOwnerId?: number;
  /**
   * @remarks
   * Specifies whether to retain the virtual IP address (VIP) when swapping endpoints.
   * 
   * - **true**: Retains the VIP.
   * - **false** (default): Does not retain the VIP.
   * 
   * > This parameter is only supported for ApsaraDB RDS for PostgreSQL instances.
   * 
   * @example
   * false
   */
  retainVip?: boolean;
  /**
   * @remarks
   * The instance ID of the destination ApsaraDB RDS for PostgreSQL instance with which you want to swap endpoints.
   * 
   * > This parameter is only supported for ApsaraDB RDS for PostgreSQL instances.
   * 
   * @example
   * pgm-bp1206s14p3o****
   */
  targetDBInstanceId?: string;
  static names(): { [key: string]: string } {
    return {
      babelfishPort: 'BabelfishPort',
      connectionStringPrefix: 'ConnectionStringPrefix',
      currentConnectionString: 'CurrentConnectionString',
      DBInstanceId: 'DBInstanceId',
      generalGroupName: 'GeneralGroupName',
      ownerAccount: 'OwnerAccount',
      ownerId: 'OwnerId',
      PGBouncerPort: 'PGBouncerPort',
      port: 'Port',
      resourceOwnerAccount: 'ResourceOwnerAccount',
      resourceOwnerId: 'ResourceOwnerId',
      retainVip: 'RetainVip',
      targetDBInstanceId: 'TargetDBInstanceId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      babelfishPort: 'string',
      connectionStringPrefix: 'string',
      currentConnectionString: 'string',
      DBInstanceId: 'string',
      generalGroupName: 'string',
      ownerAccount: 'string',
      ownerId: 'number',
      PGBouncerPort: 'string',
      port: 'string',
      resourceOwnerAccount: 'string',
      resourceOwnerId: 'number',
      retainVip: 'boolean',
      targetDBInstanceId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

