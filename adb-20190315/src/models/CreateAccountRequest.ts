// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


/**
 */
export class CreateAccountRequestTag extends $dara.Model {
  /**
   * @remarks
   * The tag key. You can use tags to filter the cluster list. You can specify up to 20 tag key-value pairs. The number N in each tag key-value pair must be unique and must be a consecutive integer starting from 1. The value of `Tag.N.Key` corresponds to the value of `Tag.N.Value`.
   * 
   * > The tag key can be up to 64 characters in length and cannot start with `aliyun`, `acs:`, `http://`, or `https://`.
   * 
   * @example
   * testkey1
   */
  key?: string;
  /**
   * @remarks
   * The tag value. You can use tags to filter the cluster list. You can specify up to 20 tag key-value pairs. The number N in each tag key-value pair must be unique and must be a consecutive integer starting from 1. The value of `Tag.N.Key` corresponds to the value of `Tag.N.Value`.
   * 
   * > The tag value can be up to 64 characters in length and cannot start with `aliyun`, `acs:`, `http://`, or `https://`.
   * 
   * @example
   * testvalue1
   */
  value?: string;
  static names(): { [key: string]: string } {
    return {
      key: 'Key',
      value: 'Value',
    };
  }

  static types(): { [key: string]: any } {
    return {
      key: 'string',
      value: 'string',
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
   * - It cannot start with `http://` or `https://`.
   * - It can be up to 256 characters in length.
   * 
   * @example
   * Database test account
   */
  accountDescription?: string;
  /**
   * @remarks
   * The name of the database account. The name must meet the following requirements:
   * - It must start with a lowercase letter and end with a lowercase letter or a digit.
   * - It can contain only lowercase letters, digits, and underscores (_).
   * - It must be 2 to 16 characters in length.
   * - It cannot be a reserved account name, such as root, admin, or opsadmin.
   * 
   * This parameter is required.
   * 
   * @example
   * test_accout
   */
  accountName?: string;
  /**
   * @remarks
   * The password of the database account. The password must meet the following requirements:
   * - It must contain at least three of the following character types: uppercase letters, lowercase letters, digits, and special characters.
   * - Special characters include: `!@#$%^&*()_+-=`
   * - It must be 8 to 32 characters in length.
   * 
   * This parameter is required.
   * 
   * @example
   * Test_accout1
   */
  accountPassword?: string;
  /**
   * @remarks
   * The type of the account. Valid values:
   * - **Normal**: standard account. You can create up to 256 standard accounts in a cluster.
   * - **Super** (default): privileged account. You can create only one privileged account in a cluster.
   * > - If the cluster does not have any accounts, you can create either a privileged account or a standard account when you call this operation. If the cluster already has a privileged account, you must set this parameter to Normal to create a standard account.
   * > - After an account is created, the privileged account has permissions on all databases in the cluster. By default, a standard account does not have any permissions. You must use the privileged account to manually grant permissions on specific databases to the standard account. For more information, see [Grant permissions to a user](https://help.aliyun.com/document_detail/123662.html).
   * 
   * @example
   * Normal
   */
  accountType?: string;
  /**
   * @remarks
   * The ID of the Data Warehouse Edition cluster.
   * > You can call the [DescribeDBClusters](https://help.aliyun.com/document_detail/129857.html) operation to query the cluster ID.
   * 
   * This parameter is required.
   * 
   * @example
   * am-bp1r053byu48p****
   */
  DBClusterId?: string;
  ownerAccount?: string;
  ownerId?: number;
  resourceOwnerAccount?: string;
  resourceOwnerId?: number;
  /**
   * @remarks
   * The list of tags.
   */
  tag?: CreateAccountRequestTag[];
  static names(): { [key: string]: string } {
    return {
      accountDescription: 'AccountDescription',
      accountName: 'AccountName',
      accountPassword: 'AccountPassword',
      accountType: 'AccountType',
      DBClusterId: 'DBClusterId',
      ownerAccount: 'OwnerAccount',
      ownerId: 'OwnerId',
      resourceOwnerAccount: 'ResourceOwnerAccount',
      resourceOwnerId: 'ResourceOwnerId',
      tag: 'Tag',
    };
  }

  static types(): { [key: string]: any } {
    return {
      accountDescription: 'string',
      accountName: 'string',
      accountPassword: 'string',
      accountType: 'string',
      DBClusterId: 'string',
      ownerAccount: 'string',
      ownerId: 'number',
      resourceOwnerAccount: 'string',
      resourceOwnerId: 'number',
      tag: { 'type': 'array', 'itemType': CreateAccountRequestTag },
    };
  }

  validate() {
    if(Array.isArray(this.tag)) {
      $dara.Model.validateArray(this.tag);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

