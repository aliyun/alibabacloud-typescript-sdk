// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateAccountRequest extends $dara.Model {
  /**
   * @remarks
   * The description of the account. The description must meet the following requirements:
   * 
   * - It cannot start with `http://` or `https://`.
   * - It must be 2 to 256 characters in length.
   * 
   * @example
   * testdes
   */
  accountDescription?: string;
  /**
   * @remarks
   * The account name. The name must meet the following requirements:
   * 
   * * It must start with a lowercase letter and end with a letter or a digit.
   * * It can contain only lowercase letters, digits, and underscores (_).
   * * It must be 2 to 16 characters in length.
   * * It cannot be a reserved username, such as root or admin.
   * 
   * This parameter is required.
   * 
   * @example
   * testacc
   */
  accountName?: string;
  /**
   * @remarks
   * The account password. The password must meet the following requirements:
   * * It must contain at least three of the following character types: uppercase letters, lowercase letters, digits, and special characters.
   * * It must be 8 to 32 characters in length.
   * * Special characters include `!@#$%^&*()_+-=`.
   * 
   * This parameter is required.
   * 
   * @example
   * Test1111
   */
  accountPassword?: string;
  /**
   * @remarks
   * The permissions of the account. Valid values: 
   * 
   * * **ReadWrite**: read and write permissions.
   * * **ReadOnly**: read-only permissions.
   * * **DMLOnly**: DML-only permissions.
   * * **DDLOnly**: DDL-only permissions.
   * * **ReadIndex**: read-only and index permissions.
   * 
   * >* The AccountPrivilege parameter takes effect only when the DBName parameter is specified.
   * >* If you specify multiple database names for the DBName parameter, you must grant the corresponding permissions to each database. Separate multiple permissions with commas (,), and ensure that the length of the AccountPrivilege string does not exceed 900 characters. For example, to grant read and write permissions to the DB1 database and read-only permissions to the DB2 database, set DBName to DB1,DB2 and AccountPrivilege to ReadWrite,ReadOnly.
   * > * This parameter is supported only for standard accounts of PolarDB for MySQL clusters.
   * 
   * @example
   * ReadWrite
   */
  accountPrivilege?: string;
  /**
   * @remarks
   * The account type. Valid values:
   * 
   * - **Normal**: standard account. 
   * - **Super**: privileged account. 
   * - **DynamoDB**: DynamoDB account. 
   * 
   * 
   *  
   * > * If you leave this parameter empty, a **Super** account is created by default.
   * > * For a PolarDB for PostgreSQL (Compatible with Oracle) or PolarDB for PostgreSQL cluster, you can create multiple privileged accounts. Privileged accounts have more permissions than standard accounts. For more information about creating database accounts, see [Create a database account](https://help.aliyun.com/document_detail/68508.html).
   * > * For a PolarDB for MySQL cluster, you can create only one privileged account. Privileged accounts have more permissions than standard accounts. For more information about creating database accounts, see [Create a database account](https://help.aliyun.com/document_detail/68508.html).
   * > * A DynamoDB account is a dedicated account created for the DynamoDB compatibility feature of PolarDB for PostgreSQL. For more information, see [DynamoDB usage guide](https://help.aliyun.com/document_detail/2979941.html).
   * 
   * @example
   * Normal
   */
  accountType?: string;
  /**
   * @remarks
   * The client token that is used to ensure the idempotence of the request and prevent duplicate submissions. You can use the client to generate the token, and you must ensure that the token is unique among different requests. The token is case-sensitive and can be up to 64 ASCII characters in length.
   * 
   * @example
   * 6000170000591aed949d0f54a343f1a4233c1e7d1c5c******
   */
  clientToken?: string;
  /**
   * @remarks
   * The cluster ID.
   * 
   * This parameter is required.
   * 
   * @example
   * pc-**************
   */
  DBClusterId?: string;
  /**
   * @remarks
   * The names of the databases that the account is allowed to access. You can specify multiple database names separated by commas (,).
   * 
   * > This parameter is supported only for standard accounts of PolarDB for MySQL clusters.
   * 
   * @example
   * testdb
   */
  DBName?: string;
  /**
   * @remarks
   * Specifies whether to perform only a dry run. Valid values: true and false. Default value: false. If you set this parameter to true, the system checks your identity and permissions, and validates the request parameters, cluster parameters, and account parameters. For a standard account, the system also checks whether the account name is available. If the dry run succeeds, the system returns the DryRunOperation error code and does not perform actual resource changes or tasks. If the dry run fails, the system returns a corresponding error code, such as InvalidAccountName.Malformed. For example, if DryRun is set to true and the checks succeed, the system returns Code=DryRunOperation. If the checks fail, the system returns Code=InvalidAccountName.Malformed. A dry run does not cover all quota, dependency, or conflict checks in the actual execution phase. Passing a dry run does not guarantee that the subsequent actual execution will succeed. If you set this parameter to false, the system performs the actual execution.
   */
  dryRun?: boolean;
  /**
   * @remarks
   * The node type. Valid values:
   * 
   * - Search: Specify this value when you create an account for a PolarDB Search node.
   * 
   * @example
   * Search
   */
  nodeType?: string;
  ownerAccount?: string;
  ownerId?: number;
  /**
   * @remarks
   * Specifies whether to grant permissions on all existing and future databases in the cluster. Valid values:
   * 
   * - **0 or empty**: No.
   * 
   * - **1**: Yes.
   * >* This parameter takes effect only when the AccountPrivilege parameter is specified.
   * >* If this parameter is set to 1, the permissions specified by AccountPrivilege are granted on all databases.
   * 
   * @example
   * 0
   */
  privForAllDB?: string;
  resourceOwnerAccount?: string;
  resourceOwnerId?: number;
  static names(): { [key: string]: string } {
    return {
      accountDescription: 'AccountDescription',
      accountName: 'AccountName',
      accountPassword: 'AccountPassword',
      accountPrivilege: 'AccountPrivilege',
      accountType: 'AccountType',
      clientToken: 'ClientToken',
      DBClusterId: 'DBClusterId',
      DBName: 'DBName',
      dryRun: 'DryRun',
      nodeType: 'NodeType',
      ownerAccount: 'OwnerAccount',
      ownerId: 'OwnerId',
      privForAllDB: 'PrivForAllDB',
      resourceOwnerAccount: 'ResourceOwnerAccount',
      resourceOwnerId: 'ResourceOwnerId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      accountDescription: 'string',
      accountName: 'string',
      accountPassword: 'string',
      accountPrivilege: 'string',
      accountType: 'string',
      clientToken: 'string',
      DBClusterId: 'string',
      DBName: 'string',
      dryRun: 'boolean',
      nodeType: 'string',
      ownerAccount: 'string',
      ownerId: 'number',
      privForAllDB: 'string',
      resourceOwnerAccount: 'string',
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

