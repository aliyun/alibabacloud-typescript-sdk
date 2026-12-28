// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateHybridProxyRequest extends $dara.Model {
  /**
   * @remarks
   * The UUID of the proxy client.
   * 
   * This parameter is required.
   * 
   * @example
   * inet-proxy-14bbbb37-c4b9-4e86-83bd-137a940a6ec4
   */
  proxyUuid?: string;
  /**
   * @remarks
   * The ID of the member accounts in the resource folder (Alibaba Cloud account). You can invoke the [DescribeMonitorAccounts](~~DescribeMonitorAccounts~~) operation to obtain this parameter.
   * 
   * @example
   * 127608589417****
   */
  resourceDirectoryAccountId?: number;
  static names(): { [key: string]: string } {
    return {
      proxyUuid: 'ProxyUuid',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      proxyUuid: 'string',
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

