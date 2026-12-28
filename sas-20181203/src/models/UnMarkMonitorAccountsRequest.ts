// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UnMarkMonitorAccountsRequest extends $dara.Model {
  /**
   * @remarks
   * The list of IDs of member accounts.
   * > You can invoke the [ListAccountsInResourceDirectory](~~ListAccountsInResourceDirectory~~) operation to obtain the IDs of member accounts.
   * 
   * This parameter is required.
   * 
   * @example
   * 125267953644XXXX,125807832682XXXX
   */
  accountIds?: string;
  /**
   * @remarks
   * The ID of the member accounts in the resource folder (Alibaba Cloud account).
   * > You can invoke the [DescribeMonitorAccounts](~~DescribeMonitorAccounts~~) operation to obtain this parameter.
   * 
   * @example
   * 127608589417****
   */
  resourceDirectoryAccountId?: number;
  static names(): { [key: string]: string } {
    return {
      accountIds: 'AccountIds',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      accountIds: 'string',
      resourceDirectoryAccountId: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

