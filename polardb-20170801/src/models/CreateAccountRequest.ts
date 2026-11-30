// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateAccountRequest extends $dara.Model {
  /**
   * @remarks
   * The description of the account. It must meet the following requirements:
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
   * The account name. It must meet the following requirements:
   * 
   * * It must start with a lowercase letter and end with a letter or a digit.
   * * It can contain lowercase letters, digits, and underscores (_).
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
   * The account password. It must meet the following requirements:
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
   * * **ReadWrite**: read and write.
   * * **ReadOnly**: read-only.
   * * **DMLOnly**: DML-only.
   * * **DDLOnly**: DDL-only.
   * * **ReadIndex**: read-only and index.
   * 
   * >* This parameter takes effect only when the `DBName` parameter is specified.
   * >* If you specify multiple database names for the `DBName` parameter, you must grant the corresponding permissions to each database. Separate multiple permissions with commas (,), and ensure that the length of the `AccountPrivilege` string does not exceed 900 characters. For example, to grant read and write permissions on DB1 and read-only permissions on DB2, set `DBName` to `DB1,DB2` and `AccountPrivilege` to `ReadWrite,ReadOnly`.
   * > * This parameter can be configured only for standard accounts in PolarDB for MySQL clusters.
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
   * > * If this parameter is left empty, a **Super** account is created by default.
   * > * For PolarDB for PostgreSQL (Compatible with Oracle) or PolarDB for PostgreSQL clusters, you can create multiple privileged accounts per cluster. Privileged accounts have more permissions than standard accounts. For more information, see [Create a database account](https://help.aliyun.com/document_detail/68508.html).
   * > * For PolarDB for MySQL clusters, you can create only one privileged account per cluster. Privileged accounts have more permissions than standard accounts. For more information, see [Create a database account](https://help.aliyun.com/document_detail/68508.html).
   * > * A DynamoDB account is a dedicated account created for the DynamoDB compatibility feature of PolarDB for PostgreSQL. For more information, see [DynamoDB usage notes](https://help.aliyun.com/document_detail/2979941.html).
   * 
   * @example
   * Normal
   */
  accountType?: string;
  /**
   * @remarks
   * The client token that is used to ensure the idempotence of the request and prevent duplicate submissions. You can generate the token on the client side. The token must be unique across different requests and is case-sensitive. It can be up to 64 ASCII characters in length.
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
   * The names of the databases that the account is authorized to access. You can specify multiple database names separated by commas (,).
   * 
   * > This parameter is supported only for standard accounts in PolarDB for MySQL clusters.
   * 
   * @example
   * testdb
   */
  DBName?: string;
  /**
   * @remarks
   * Specifies whether to perform a dry run. true: performs only a dry run without making actual changes. If the dry run succeeds, DryRunOperation is returned. If the dry run fails, the corresponding error code is returned. false (default): performs the actual operation.
   */
  dryRun?: boolean;
  /**
   * @remarks
   * The node type. Valid values:
   * 
   * - Search: required when creating an account for a PolarDB Search node.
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
   * - **0 or empty**: Do not grant permissions.
   * 
   * - **1**: Grant permissions.
   * >* This parameter takes effect only when the `AccountPrivilege` parameter is specified.
   * >* If this parameter is set to `1`, the permissions specified by `AccountPrivilege` are granted to all databases.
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

