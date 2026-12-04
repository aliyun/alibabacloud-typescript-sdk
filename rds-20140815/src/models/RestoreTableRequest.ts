// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class RestoreTableRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the backup set. You can call the DescribeBackups operation to query backup sets.
   * 
   * > You must specify at least one of the **BackupId** and **RestoreTime** parameters.
   * 
   * @example
   * 902****
   */
  backupId?: string;
  /**
   * @remarks
   * The client token that is used to ensure the idempotence of the request and prevent duplicate submissions. You can use the client to generate the value, and you must ensure that the value is unique among different requests. The value can be up to 64 ASCII characters in length and cannot contain non-ASCII characters.
   * 
   * @example
   * ETnLKlblzczshOTUbOCz****
   */
  clientToken?: string;
  /**
   * @remarks
   * The instance ID.
   * 
   * This parameter is required.
   * 
   * @example
   * rm-uf6wjk5****
   */
  DBInstanceId?: string;
  /**
   * @remarks
   * Specifies whether to enable fast restoration for individual databases and tables. Valid values:
   * * **true**: enables fast restoration.
   * * **false**: disables fast restoration.
   * 
   * > For more information about fast restoration for individual databases and tables, see [Restore databases and tables](https://help.aliyun.com/document_detail/103175.html).
   * 
   * @example
   * true
   */
  instantRecovery?: boolean;
  ownerAccount?: string;
  ownerId?: number;
  resourceOwnerAccount?: string;
  resourceOwnerId?: number;
  /**
   * @remarks
   * The point in time to which you want to restore data. The point in time must be within the backup retention period. Specify the time in the <i>yyyy-MM-dd</i>T<i>HH:mm:ss</i>Z format. The time must be in UTC.
   * 
   * > * You must specify at least one of the **BackupId** and **RestoreTime** parameters.
   * > * [Log backup](https://help.aliyun.com/document_detail/98818.html) must be enabled for the instance.
   * 
   * @example
   * 2011-06-11T16:00:00Z
   */
  restoreTime?: string;
  /**
   * @remarks
   * The databases and tables to be restored.
   * > ApsaraDB RDS for PostgreSQL supports restoring only specific databases and does not support restoring specific tables.
   * 
   * - Format for ApsaraDB RDS for MySQL: ```[{"type":"db","name":"<Name of Database 1>","newname":"<New name of Database 1>","tables":[{"type":"table","name":"<Name of Table 1 in Database 1>","newname":"<New name of Table 1>"},{"type":"table","name":"<Name of Table 2 in Database 1>","newname":"<New name of Table 2>"}]},{"type":"db","name":"<Name of Database 2>","newname":"<New name of Database 2>","tables":[{"type":"table","name":"<Name of Table 3 in Database 2>","newname":"<New name of Table 3>"},{"type":"table","name":"<Name of Table 4 in Database 2>","newname":"<New name of Table 4>"}]}]```
   * 
   * - Format for ApsaraDB RDS for PostgreSQL: ```[{"type":"db","name":"<Name of Database 1>","newname":"<New name of Database 1>"}]```
   * 
   * This parameter is required.
   * 
   * @example
   * [{"type":"db","name":"testdb1","newname":"testdb1_new","tables":[{"type":"table","name":"testdb1table1","newname":"testdb1table1_new"}]}]
   */
  tableMeta?: string;
  static names(): { [key: string]: string } {
    return {
      backupId: 'BackupId',
      clientToken: 'ClientToken',
      DBInstanceId: 'DBInstanceId',
      instantRecovery: 'InstantRecovery',
      ownerAccount: 'OwnerAccount',
      ownerId: 'OwnerId',
      resourceOwnerAccount: 'ResourceOwnerAccount',
      resourceOwnerId: 'ResourceOwnerId',
      restoreTime: 'RestoreTime',
      tableMeta: 'TableMeta',
    };
  }

  static types(): { [key: string]: any } {
    return {
      backupId: 'string',
      clientToken: 'string',
      DBInstanceId: 'string',
      instantRecovery: 'boolean',
      ownerAccount: 'string',
      ownerId: 'number',
      resourceOwnerAccount: 'string',
      resourceOwnerId: 'number',
      restoreTime: 'string',
      tableMeta: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

