// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


/**
 */
export class CreateAccountRequestRoles extends $dara.Model {
  /**
   * @remarks
   * The database to which the account belongs (authentication database).<br>
   * Default value: `admin`.<br>Rules: If this parameter is left empty, the request is allowed and the downstream system processes it as `admin`. If this parameter is specified, it must be 1 to 63 characters in length and cannot contain `/`, `\`, `.`, spaces, `"`, or `$`. The value cannot be `local`. If the value is invalid, the `InvalidParameter` error is returned.
   * 
   * @example
   * admin
   */
  DBName?: string;
  /**
   * @remarks
   * The role name. It can be a built-in role or a custom role created on the instance. For information about the value rules, see [Roles parameter description](https://www.alibabacloud.com/help/en/mongodb/manage-database-accounts-through-the-console).
   * 
   * @example
   * read
   */
  role?: string;
  static names(): { [key: string]: string } {
    return {
      DBName: 'DBName',
      role: 'Role',
    };
  }

  static types(): { [key: string]: any } {
    return {
      DBName: 'string',
      role: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateAccountRequest extends $dara.Model {
  /**
   * @remarks
   * The description of the account.
   * - The description cannot start with `http://` or `https://` (case-insensitive).
   * - It must start with a Chinese character or an English letter.
   * - The description can contain Chinese characters, English letters, underscores (_), hyphens (-), and digits. It must be 2 to 256 characters in length.
   * - Control characters are not allowed.
   * 
   * @example
   * test
   */
  accountDescription?: string;
  /**
   * @remarks
   * The account name.
   * - Regular expression: `^[a-z]+[a-z0-9|_]*[a-z0-9]+$`. The name must start with a lowercase letter, end with a lowercase letter or a digit, and can contain lowercase letters, digits, and underscores (_). The name must be 2 to 16 characters in length.
   * - The reserved name `root` is not allowed (case-insensitive). It is a built-in system account and cannot be recreated.
   * - The name cannot start with `__cloud`, which is a reserved prefix for system accounts.
   * - If the name is invalid, the `InvalidAccountName.Malformed` error is returned.
   * 
   * This parameter is required.
   * 
   * @example
   * admin1
   */
  accountName?: string;
  /**
   * @remarks
   * The account password.
   * - The password must be 8 to 32 characters in length. It can contain uppercase letters, lowercase letters, digits, and the following special characters: `!@#$%^&*()_+-=`.
   * - The password must contain at least **three** of the following character types: uppercase letters, lowercase letters, digits, and special characters.
   * - If the password is invalid, the `InvalidAccountPassword.Malformed` error is returned.
   * 
   * 
   * > For information about how to handle special characters, see [What do I do if a connection failure occurs because the account password in the connection string contains special characters?](https://help.aliyun.com/document_detail/471568.html)
   * 
   * This parameter is required.
   * 
   * @example
   * Test123456!
   */
  accountPassword?: string;
  /**
   * @remarks
   * The account type.<br>Valid values:<br>- `normal`: replica set account. For a replica set instance, any value specified is processed as `normal`.<br>- `cs`: ConfigServer account of a sharded cluster instance.<br>- `db`: Shard direct connection account of a sharded cluster instance. For a sharded cluster instance, any value other than `cs` is processed as `db`.<br>Default value: `db`.
   * 
   * @example
   * db
   */
  characterType?: string;
  /**
   * @remarks
   * The instance ID. For a sharded cluster instance, specify the ID of the sharded cluster. Account operations are performed from the perspective of the ConfigServer.
   * 
   * This parameter is required.
   * 
   * @example
   * dds-uf6e9433e955xxxx
   */
  DBInstanceId?: string;
  /**
   * @remarks
   * The database to which the account belongs (authentication database).<br>
   * Default value: `admin`.<br>Rules: If this parameter is left empty, the request is allowed and the downstream system processes it as `admin`. If this parameter is specified, it must be 1 to 63 characters in length and cannot contain `/`, `\`, `.`, spaces, `"`, or `$`. The value cannot be `local`. If the value is invalid, the `InvalidParameter` error is returned.
   * 
   * @example
   * admin
   */
  DBName?: string;
  ownerAccount?: string;
  ownerId?: number;
  resourceOwnerAccount?: string;
  resourceOwnerId?: number;
  /**
   * @remarks
   * The list of authorization roles for the account. **Required for replica set and ConfigServer (cs) accounts**. **Must not be specified for Shard direct connection (db) accounts of sharded cluster instances**.
   * - **Globally prohibited roles** (returns `InvalidRoles.NotAllowed`): `root`, `clusterAdmin`, `hostManager`, `clusterManager`, `__system`, `__queryableBackup`, and `restore`.
   * - **Roles that can be authorized to any database (including admin)**: `read`, `userAdmin`, and `enableSharding`.
   * - **Roles that can only be authorized to non-admin databases** (returns `InvalidRoles.InvalidDB` if authorized to the admin database): `readWrite`, `dbAdmin`, and `dbOwner`.
   * - **Roles that can only be authorized to the admin database**: `readAnyDatabase`, `readWriteAnyDatabase`, `userAdminAnyDatabase`, `dbAdminAnyDatabase`, `clusterMonitor`, `backup`, and `alibabaCloudAdmin`. The `alibabaCloudAdmin` role is supported only for instances with kernel version 4.4 or later. For earlier versions, the `InvalidRoles.NotAllowed` error is returned.
   * - **Custom roles**: Roles other than the preceding ones are considered custom roles. They must already exist in the instance (you can call the DescribeAccountRoles operation to query them). Otherwise, the `InvalidRoles.NotFound` error is returned. The `Roles.N.DBName` parameter must be set to the database where the role is defined. Otherwise, the `InvalidRoles.DBNotMatch` error is returned.
   * - If the `Roles` parameter is missing entirely, the `MissingRoles` error is returned. If `Roles.N.Role` and `Roles.N.DBName` are not specified in pairs, the `InvalidRoles.Malformed` error is returned. If the `Roles` parameter is specified for a Shard direct connection (db) account of a sharded cluster instance, the `InvalidRoles.NotSupported` error is returned.
   */
  roles?: CreateAccountRequestRoles[];
  static names(): { [key: string]: string } {
    return {
      accountDescription: 'AccountDescription',
      accountName: 'AccountName',
      accountPassword: 'AccountPassword',
      characterType: 'CharacterType',
      DBInstanceId: 'DBInstanceId',
      DBName: 'DBName',
      ownerAccount: 'OwnerAccount',
      ownerId: 'OwnerId',
      resourceOwnerAccount: 'ResourceOwnerAccount',
      resourceOwnerId: 'ResourceOwnerId',
      roles: 'Roles',
    };
  }

  static types(): { [key: string]: any } {
    return {
      accountDescription: 'string',
      accountName: 'string',
      accountPassword: 'string',
      characterType: 'string',
      DBInstanceId: 'string',
      DBName: 'string',
      ownerAccount: 'string',
      ownerId: 'number',
      resourceOwnerAccount: 'string',
      resourceOwnerId: 'number',
      roles: { 'type': 'array', 'itemType': CreateAccountRequestRoles },
    };
  }

  validate() {
    if(Array.isArray(this.roles)) {
      $dara.Model.validateArray(this.roles);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

