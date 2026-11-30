// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GrantAccountPrivilegeRequest extends $dara.Model {
  /**
   * @remarks
   * The account name.
   * 
   * This parameter is required.
   * 
   * @example
   * testacc
   */
  accountName?: string;
  /**
   * @remarks
   * The permissions of the account. Valid values: 
   * 
   * * **ReadWrite**: read and write
   * * **ReadOnly**: read-only
   * * **DMLOnly**: DML only 
   * * **DDLOnly**: DDL only
   * * **ReadIndex**: read-only and index
   * 
   * > The number of values specified for **AccountPrivilege** must be the same as the number of values specified for **DBName**, and the values must be in the same order. For example, if **DBName** is set to `testdb_1,testdb_2` and **AccountPrivilege** is set to `ReadWrite,ReadOnly`, the target account is granted the **read and write** permissions on the **testdb_1** database and the **read-only** permissions on the **testdb_2** database.
   * 
   * This parameter is required.
   * 
   * @example
   * ReadWrite,ReadOnly
   */
  accountPrivilege?: string;
  /**
   * @remarks
   * The client token that is used to ensure the idempotence of the request. You can use the client to generate the token, and you must make sure that the token is unique across different requests. The token can contain only ASCII characters and cannot exceed 64 characters in length.
   * 
   * @example
   * 123e4567-e89b-12d3-a456-426655440000
   */
  clientToken?: string;
  /**
   * @remarks
   * The cluster ID.
   * 
   * This parameter is required.
   * 
   * @example
   * pc-****************
   */
  DBClusterId?: string;
  /**
   * @remarks
   * The name of the database to which you want to grant access. You can grant access to one or more databases at a time. Separate multiple database names with commas (,).
   * 
   * This parameter is required.
   * 
   * @example
   * testdb_1,testdb_2
   */
  DBName?: string;
  /**
   * @remarks
   * Specifies whether to perform a dry run. true: performs a dry run without making actual changes. If the dry run succeeds, DryRunOperation is returned. If the dry run fails, an error code is returned. false (default): performs the operation.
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
      clientToken: 'ClientToken',
      DBClusterId: 'DBClusterId',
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
      clientToken: 'string',
      DBClusterId: 'string',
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

