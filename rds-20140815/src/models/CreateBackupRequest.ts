// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateBackupRequest extends $dara.Model {
  /**
   * @remarks
   * The backup method. Valid values:
   * * **Logical**: logical backup. This value is supported only for ApsaraDB RDS for MySQL instances with local SSDs.
   * * **Physical**: physical backup. This value is supported for ApsaraDB RDS for MySQL instances with local SSDs, ApsaraDB RDS for SQL Server instances, and ApsaraDB RDS for PostgreSQL instances.
   * * **Snapshot**: snapshot backup. This value is supported for ApsaraDB RDS for MySQL instances with cloud disks, ApsaraDB RDS for SQL Server instances, ApsaraDB RDS for PostgreSQL instances, and ApsaraDB RDS for MariaDB instances.
   * 
   * Default value: **Physical**.
   * 
   * > * When you use logical backup, the databases must contain data.
   * > * ApsaraDB RDS for MariaDB instances support only snapshot backup. However, you must set this parameter to **Physical** for these instances.
   * 
   * @example
   * Physical
   */
  backupMethod?: string;
  /**
   * @remarks
   * The retention period of the backup set.
   * - **ApsaraDB RDS for SQL Server**: When the BackupStrategy parameter is set to db, the BackupMethod parameter is set to Physical, and the BackupType parameter is set to FullBackup, you can specify the retention period of the backup set. Valid values: 7 to 730 days, and -1 (long-term retention (LTR)).
   * - **ApsaraDB RDS for MySQL**: You can specify the retention period of the backup set. Valid values: 7 to 730 days, and -1 (long-term retention (LTR)).
   * 
   * @example
   * 7
   */
  backupRetentionPeriod?: number;
  /**
   * @remarks
   * The backup strategy. Valid values:
   * * **db**: database-level backup.
   * * **instance**: instance-level backup.
   * 
   * > This parameter takes effect only when the following conditions are met:
   * > - For ApsaraDB RDS for MySQL: The **BackupMethod** parameter is set to **Logical**.
   * > - For ApsaraDB RDS for SQL Server: The **BackupType** parameter is set to **FullBackup**.
   * 
   * @example
   * db
   */
  backupStrategy?: string;
  /**
   * @remarks
   * The backup type for ApsaraDB RDS for SQL Server instances. Valid values:
   * * **Auto**: The system automatically selects full backup or incremental backup. This is the default value.
   * * **FullBackup**: full backup.
   * 
   * > This parameter takes effect only when the **BackupMethod** parameter is set to **Physical**.
   * 
   * @example
   * Auto
   */
  backupType?: string;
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
   * The names of the databases. Separate multiple database names with commas (,).
   * > This parameter takes effect only when the **BackupStrategy** parameter is set to **db**.
   * 
   * @example
   * rds_mysql
   */
  DBName?: string;
  resourceOwnerId?: number;
  static names(): { [key: string]: string } {
    return {
      backupMethod: 'BackupMethod',
      backupRetentionPeriod: 'BackupRetentionPeriod',
      backupStrategy: 'BackupStrategy',
      backupType: 'BackupType',
      DBInstanceId: 'DBInstanceId',
      DBName: 'DBName',
      resourceOwnerId: 'ResourceOwnerId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      backupMethod: 'string',
      backupRetentionPeriod: 'number',
      backupStrategy: 'string',
      backupType: 'string',
      DBInstanceId: 'string',
      DBName: 'string',
      resourceOwnerId: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

