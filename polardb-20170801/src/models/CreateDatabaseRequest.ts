// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateDatabaseRequest extends $dara.Model {
  /**
   * @remarks
   * The name of the account that is authorized to access the database. You can call the [DescribeAccounts](https://help.aliyun.com/document_detail/98107.html) operation to query account information.
   * 
   * > - Only standard accounts are supported. Privileged accounts have all permissions on the database by default and do not require authorization.
   * > - This parameter is required for PolarDB for PostgreSQL (Compatible with Oracle) and PolarDB for PostgreSQL clusters. This parameter is optional for PolarDB for MySQL clusters.
   * 
   * @example
   * testacc
   */
  accountName?: string;
  /**
   * @remarks
   * The permissions of the account. Valid values:
   * * **ReadWrite**: read and write permissions. 
   * * **ReadOnly**: read-only permissions. 
   * * **DMLOnly**: DML-only permissions. 
   * * **DDLOnly**: DDL-only permissions.  
   * * **ReadIndex**: read-only and index permissions.  
   * 
   * Default value: **ReadWrite**.
   * 
   * 
   * > - This parameter takes effect only when **AccountName** is not empty.
   * > - This parameter is optional for PolarDB for PostgreSQL (Compatible with Oracle), PolarDB for PostgreSQL, and PolarDB for MySQL clusters. If **AccountName** is specified, the owner of the created database is the specified account.
   * 
   * @example
   * ReadWrite
   */
  accountPrivilege?: string;
  /**
   * @remarks
   * The character set. For information about the valid values, see [Character sets](https://help.aliyun.com/document_detail/99716.html).
   * 
   * This parameter is required.
   * 
   * @example
   * utf8
   */
  characterSetName?: string;
  /**
   * @remarks
   * The client token that is used to ensure the idempotence of the request. You can use the client to generate the token, but you must make sure that the token is unique among different requests. The token can contain only ASCII characters and is case-sensitive. It can be up to 64 characters in length.
   * 
   * @example
   * 123e4567-e89b-12d3-a456-426655440000
   */
  clientToken?: string;
  /**
   * @remarks
   * The locale setting used to specify the collation of the new database.
   * 
   * > - The locale must be compatible with the character set specified by the **CharacterSetName** parameter.
   * > - This parameter is required for PolarDB for PostgreSQL (Compatible with Oracle) and PolarDB for PostgreSQL clusters. This parameter is optional for PolarDB for MySQL clusters.
   * To view the valid values of this parameter, log on to the PolarDB console, go to the **Databases** tab on the **Configuration and Management** page, and click **Create Database**.
   * 
   * @example
   * C
   */
  collate?: string;
  /**
   * @remarks
   * The locale setting used to specify the character classification of the database.
   * 
   * > - The locale must be compatible with the character set specified by the **CharacterSetName** parameter.
   * > - The value must be the same as that of **Collate**.
   * > - This parameter is required for PolarDB for PostgreSQL (Compatible with Oracle) and PolarDB for PostgreSQL clusters. This parameter is optional for PolarDB for MySQL clusters.
   * To view the valid values of this parameter, log on to the PolarDB console, go to the **Databases** tab on the **Configuration and Management** page, and click **Create Database**.
   * 
   * @example
   * C
   */
  ctype?: string;
  /**
   * @remarks
   * The ID of the cluster.
   * 
   * This parameter is required.
   * 
   * @example
   * pc-**************
   */
  DBClusterId?: string;
  /**
   * @remarks
   * The description of the database. The description must meet the following requirements: 
   * * It cannot start with `http://` or `https://`. 
   * * It must be 2 to 256 characters in length.
   * 
   * > This parameter is required for PolarDB for PostgreSQL (Compatible with Oracle) and PolarDB for PostgreSQL clusters. This parameter is optional for PolarDB for MySQL clusters.
   * 
   * @example
   * testdesc
   */
  DBDescription?: string;
  /**
   * @remarks
   * The name of the database. The name must meet the following requirements:
   * * It can contain lowercase letters, digits, hyphens (-), and underscores (_).
   * * It must start with a letter and end with a letter or digit. It can be up to 64 characters in length. 
   * 
   * > - An underscore (_) counts as two characters.
   * > - Do not use reserved keywords such as `test` and `mysql` as the database name.
   * 
   * This parameter is required.
   * 
   * @example
   * testDB
   */
  DBName?: string;
  /**
   * @remarks
   * Specifies whether to perform a dry run. Valid values:
   * * true: performs a dry run without making actual changes. If the dry run succeeds, DryRunOperation is returned. If the dry run fails, the corresponding error code is returned.
   * * false: performs the operation.
   * Default value: false.
   */
  dryRun?: boolean;
  ownerAccount?: string;
  ownerId?: number;
  resourceOwnerAccount?: string;
  resourceOwnerId?: number;
  static names(): { [key: string]: string } {
    return {
      accountName: 'AccountName',
      accountPrivilege: 'AccountPrivilege',
      characterSetName: 'CharacterSetName',
      clientToken: 'ClientToken',
      collate: 'Collate',
      ctype: 'Ctype',
      DBClusterId: 'DBClusterId',
      DBDescription: 'DBDescription',
      DBName: 'DBName',
      dryRun: 'DryRun',
      ownerAccount: 'OwnerAccount',
      ownerId: 'OwnerId',
      resourceOwnerAccount: 'ResourceOwnerAccount',
      resourceOwnerId: 'ResourceOwnerId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      accountName: 'string',
      accountPrivilege: 'string',
      characterSetName: 'string',
      clientToken: 'string',
      collate: 'string',
      ctype: 'string',
      DBClusterId: 'string',
      DBDescription: 'string',
      DBName: 'string',
      dryRun: 'boolean',
      ownerAccount: 'string',
      ownerId: 'number',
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

