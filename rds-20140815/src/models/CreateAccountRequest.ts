// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateAccountRequest extends $dara.Model {
  /**
   * @remarks
   * The description of the account. It must be 2 to 256 characters in length. It must start with a letter or a Chinese character and can contain letters, Chinese characters, digits, underscores (_), and hyphens (-).
   * >It cannot start with `http://` or `https://`.
   * 
   * @example
   * testuser
   */
  accountDescription?: string;
  /**
   * @remarks
   * The name of the database account.
   * 
   * > The name must be unique and can contain uppercase letters (supported only by MySQL), lowercase letters, digits, and underscores (_). For specific naming rules, see the tutorials for each engine: [Create an ApsaraDB RDS for MySQL account](https://help.aliyun.com/document_detail/96089.html), [Create an ApsaraDB RDS for PostgreSQL account](https://help.aliyun.com/document_detail/96753.html), [Create an ApsaraDB RDS for SQL Server account](https://help.aliyun.com/document_detail/95810.html), and [Create an ApsaraDB RDS for MariaDB account](https://help.aliyun.com/document_detail/97132.html).
   * 
   * This parameter is required.
   * 
   * @example
   * test1
   */
  accountName?: string;
  /**
   * @remarks
   * The password of the database account.
   * > * The password must be 8 to 32 characters in length.
   * > * The password must contain at least three of the following character types: uppercase letters, lowercase letters, digits, and special characters (`!@#$%^&*()_+-=`).
   * 
   * This parameter is required.
   * 
   * @example
   * Test123456
   */
  accountPassword?: string;
  /**
   * @remarks
   * The type of the account. Valid values:
   * 
   * - **Normal** (default): Standard account.
   * - **Super**: Privileged account. You can create only one privileged account for each instance.
   * - **Sysadmin** (ApsaraDB RDS for SQL Server only): Database account with SA permissions. Before you create an account of this type, check whether the instance meets the [prerequisites](https://help.aliyun.com/document_detail/170736.html).
   * - **GlobalRO** (ApsaraDB RDS for SQL Server only): Global read-only account. You can create up to two global read-only accounts for each instance. The database engine version of the instance must be SQL Server 2016 or later, and the instance family must be dedicated or general-purpose.
   * 
   * @example
   * Normal
   */
  accountType?: string;
  /**
   * @remarks
   * Specifies whether to apply the [account password policy](https://help.aliyun.com/document_detail/2845728.html) to the ApsaraDB RDS for SQL Server instance. Valid values:
   * - **true**: Applies the policy.
   * - **false**: Does not apply the policy.
   * > - If you set this parameter to true, you must [configure the account password policy for ApsaraDB RDS for SQL Server](https://help.aliyun.com/document_detail/2848317.html) in advance.
   * > - This parameter is not supported for ApsaraDB RDS for SQL Server instances of the [shared instance type](https://help.aliyun.com/document_detail/57184.html), [SQL Server 2008 R2](https://help.aliyun.com/document_detail/145468.html), or [Serverless](https://help.aliyun.com/document_detail/603466.html) type.
   * 
   * @example
   * true
   */
  checkPolicy?: boolean;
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
  ownerAccount?: string;
  ownerId?: number;
  resourceOwnerAccount?: string;
  resourceOwnerId?: number;
  static names(): { [key: string]: string } {
    return {
      accountDescription: 'AccountDescription',
      accountName: 'AccountName',
      accountPassword: 'AccountPassword',
      accountType: 'AccountType',
      checkPolicy: 'CheckPolicy',
      DBInstanceId: 'DBInstanceId',
      ownerAccount: 'OwnerAccount',
      ownerId: 'OwnerId',
      resourceOwnerAccount: 'ResourceOwnerAccount',
      resourceOwnerId: 'ResourceOwnerId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      accountDescription: 'string',
      accountName: 'string',
      accountPassword: 'string',
      accountType: 'string',
      checkPolicy: 'boolean',
      DBInstanceId: 'string',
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

