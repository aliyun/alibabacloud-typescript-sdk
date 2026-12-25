// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetVulWhitelistRequest extends $dara.Model {
  resourceDirectoryAccountId?: number;
  /**
   * @remarks
   * The ID of the vulnerability whitelist.
   * > You can call the [DescribeVulWhitelist](~~DescribeVulWhitelist~~) operation to obtain this parameter. If DescribeVulWhitelist returns an empty list, you must first call [ModifyCreateVulWhitelist](~~ModifyCreateVulWhitelist~~) to create a whitelist entry and then obtain its ID. The ID must belong to an existing whitelist record under the current account. Otherwise, the error VulWhitelistNotExist (The vulnerability whitelist does not exist.) is returned.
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

