// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GrantAccountPrivilegeRequest extends $dara.Model {
  /**
   * @remarks
   * The name of the account. You can call the [DescribeAccounts](https://help.aliyun.com/document_detail/610454.html) operation to query the account name.
   * 
   * This parameter is required.
   * 
   * @example
   * test1
   */
  accountName?: string;
  /**
   * @remarks
   * The permission type of the account. If you specify multiple values for DBName, you must specify the same number of permission types in the same order and separate them with commas (,).
   * 
   * The supported permission types vary based on the database engine. Valid values:
   * > For more information about account permissions, see [MySQL and MariaDB permissions](https://help.aliyun.com/document_detail/146395.html), [SQL Server permissions](https://help.aliyun.com/document_detail/95692.html), and [PostgreSQL permissions](https://help.aliyun.com/document_detail/257684.html).
   * <details>
   * <summary>RDS MySQL and RDS MariaDB</summary>
   * 
   * - **ReadWrite**: Read and write.
   * - **ReadOnly**: Read-only.
   * - **DDLOnly**: DDL only.
   * - **DMLOnly**: DML only.
   * 
   * </details>
   * 
   * <details>
   * <summary>RDS SQL Server</summary>
   * 
   * - **ReadWrite**: Read and write. This permission corresponds to the `db_datawriter` and `db_datareader` database roles in SQL Server.
   * - **ReadOnly**: Read-only. This permission corresponds to the `db_datareader` database role in SQL Server.
   * - **DBOwner**: Database owner. This permission corresponds to the `db_owner` database role in SQL Server.
   * > For more information about database-level roles, see [Microsoft documentation](https://learn.microsoft.com/en-us/sql/relational-databases/security/authentication-access/database-level-roles?view=sql-server-ver16).
   * </details>
   * 
   * <details>
   * <summary>RDS PostgreSQL</summary>
   * 
   * **DBOwner**: Database owner.
   * > For more information about fine-grained management of account permissions, see [Best practices for PostgreSQL permission management](https://help.aliyun.com/document_detail/352149.html).
   * </details>
   * 
   * This parameter is required.
   * 
   * @example
   * ReadWrite
   */
  accountPrivilege?: string;
  /**
   * @remarks
   * Instance ID of the instance. You can call the [DescribeDBInstances](https://help.aliyun.com/document_detail/610396.html) operation to query instance ID.
   * 
   * This parameter is required.
   * 
   * @example
   * rm-uf6wjk5****
   */
  DBInstanceId?: string;
  /**
   * @remarks
   * The name of the database to which you want to grant access. To grant access to multiple databases at a time, separate multiple database names with commas (,), such as `db1,db2,db3`.
   * 
   * This parameter is required.
   * 
   * @example
   * testDB1
   */
  DBName?: string;
  resourceOwnerId?: number;
  static names(): { [key: string]: string } {
    return {
      accountName: 'AccountName',
      accountPrivilege: 'AccountPrivilege',
      DBInstanceId: 'DBInstanceId',
      DBName: 'DBName',
      resourceOwnerId: 'ResourceOwnerId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      accountName: 'string',
      accountPrivilege: 'string',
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

