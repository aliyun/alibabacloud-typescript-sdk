// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetAccountResponseBody extends $dara.Model {
  /**
   * @remarks
   * The modified description of the account. The description must meet the following requirements:
   * 
   * - It must start with a Chinese or English letter.
   * - It cannot start with `http://` or `https://`.
   * - It can contain Chinese characters, English letters, underscores (_), hyphens (-), and digits.
   * - It must be 2 to 256 characters in length.
   * 
   * @example
   * The instance used for logon is DBInstanceId. The logon name is AccountName
   */
  accountDescription?: string;
  /**
   * @remarks
   * The initial account name. The name must meet the following requirements:
   * 
   * - It can contain lowercase letters, digits, and underscores (_).
   * - It must start with a lowercase letter and end with a lowercase letter or a digit.
   * - It cannot start with gp.
   * - It must be 2 to 16 characters in length.
   * 
   * @example
   * testaccount
   */
  accountName?: string;
  /**
   * @remarks
   * The status of the database account. Valid values:
   * 
   * - **0**: Creating.
   * - **1**: Active.
   * - **3**: Deleting.
   * 
   * @example
   * 1
   */
  accountStatus?: string;
  /**
   * @remarks
   * The type of the host account. Valid values:
   * - **Normal**: standard account.
   * - **Admin**: administrator account.
   * 
   * For more information about the permissions of host accounts, see [Host permissions](https://help.aliyun.com/document_detail/176240.html).
   * 
   * @example
   * Normal
   */
  accountType?: string;
  /**
   * @remarks
   * The instance ID.
   * 
   * > You can call the [DescribeDBInstances](https://help.aliyun.com/document_detail/86911.html) operation to query the details of all AnalyticDB for PostgreSQL instances in a specific region, including the instance IDs.
   * 
   * @example
   * gp-xxxxxxxxx
   */
  DBInstanceId?: string;
  /**
   * @remarks
   * Id of the request
   * 
   * @example
   * CA7E4276-E2D5-5F8D-AF06-9EAB3F6C****
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      accountDescription: 'AccountDescription',
      accountName: 'AccountName',
      accountStatus: 'AccountStatus',
      accountType: 'AccountType',
      DBInstanceId: 'DBInstanceId',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      accountDescription: 'string',
      accountName: 'string',
      accountStatus: 'string',
      accountType: 'string',
      DBInstanceId: 'string',
      requestId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

