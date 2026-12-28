// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetVulWhitelistRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the member accounts in the resource folder (Alibaba Cloud account).
   * > You can invoke the [DescribeMonitorAccounts](~~DescribeMonitorAccounts~~) operation to obtain this parameter.
   * 
   * @example
   * 127608589417****
   */
  resourceDirectoryAccountId?: number;
  /**
   * @remarks
   * The ID of the vulnerability whitelist.
   * > Call the [DescribeVulWhitelist](~~DescribeVulWhitelist~~) operation to obtain this parameter. If DescribeVulWhitelist returns an empty list, call [ModifyCreateVulWhitelist](~~ModifyCreateVulWhitelist~~) to create a whitelist entry first, and then obtain its ID. The ID must belong to an existing whitelist record under the current account. Otherwise, the VulWhitelistNotExist error is returned.
   * 
   * @example
   * 1275
   */
  vulWhitelistId?: number;
  static names(): { [key: string]: string } {
    return {
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
      vulWhitelistId: 'VulWhitelistId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      resourceDirectoryAccountId: 'number',
      vulWhitelistId: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

