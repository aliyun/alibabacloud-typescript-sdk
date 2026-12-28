// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateWhiteListRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the image repository.
   * You can call the [PageImageRegistry](~~PageImageRegistry~~) operation to obtain this parameter.
   * 
   * This parameter is required.
   * 
   * @example
   * 19882
   */
  registryId?: number;
  /**
   * @remarks
   * The ID of the member account in the resource directory. The member account is an Alibaba Cloud account.
   * You can call the [DescribeMonitorAccounts](~~DescribeMonitorAccounts~~) operation to obtain this parameter.
   * 
   * @example
   * 127608589417****
   */
  resourceDirectoryAccountId?: number;
  /**
   * @remarks
   * The whitelist. If multiple IP addresses are added to the whitelist, separate them with semicolons (;). You can add up to 20 IP addresses. Each address can be a single IPv4 address or a CIDR block. Only the /8, /16, and /24 subnet masks are supported. If you use commas (,) as separators, the verification fails and the IllegalParameter error (HTTP 400, error code -101) is returned.
   * 
   * This parameter is required.
   * 
   * @example
   * 192.168.XXX.XXX;192.180.XXX.XXX
   */
  whiteList?: string;
  static names(): { [key: string]: string } {
    return {
      registryId: 'RegistryId',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
      whiteList: 'WhiteList',
    };
  }

  static types(): { [key: string]: any } {
    return {
      registryId: 'number',
      resourceDirectoryAccountId: 'number',
      whiteList: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

