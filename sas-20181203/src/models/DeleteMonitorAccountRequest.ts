// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DeleteMonitorAccountRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the member account to be deleted from the Security Center monitoring account list.
   * 
   * > You can call the [DescribeMonitorAccounts](~~DescribeMonitorAccounts~~) operation to retrieve the list of member account IDs managed by Security Center.
   * 
   * This parameter is required.
   * 
   * @example
   * 1840517068******
   */
  accountId?: string;
  /**
   * @remarks
   * The ID of the member account in the resource directory (Alibaba Cloud account).
   * > You can call the [DescribeMonitorAccounts](~~DescribeMonitorAccounts~~) operation to retrieve this parameter.
   * 
   * @example
   * 127608589417****
   */
  resourceDirectoryAccountId?: number;
  static names(): { [key: string]: string } {
    return {
      accountId: 'AccountId',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      accountId: 'string',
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

