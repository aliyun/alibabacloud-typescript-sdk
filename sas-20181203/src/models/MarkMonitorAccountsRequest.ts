// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class MarkMonitorAccountsRequest extends $dara.Model {
  /**
   * @remarks
   * The IDs of the member accounts.
   * 
   * This parameter is required.
   * 
   * @example
   * 131331822340XXXX,140649175187XXXX
   */
  accountIds?: string;
  /**
   * @remarks
   * The ID of the member accounts (Alibaba Cloud account) in the resource folder.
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

