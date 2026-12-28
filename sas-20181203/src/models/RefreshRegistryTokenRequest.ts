// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class RefreshRegistryTokenRequest extends $dara.Model {
  /**
   * @remarks
   * The image registry ID. You can call the [PageImageRegistry](~~PageImageRegistry~~) operation to retrieve this parameter.
   * 
   * This parameter is required.
   * 
   * @example
   * 1
   */
  registryId?: number;
  /**
   * @remarks
   * The ID of the member account in the resource folder, which is an Alibaba Cloud account. You can call the [DescribeMonitorAccounts](~~DescribeMonitorAccounts~~) operation to retrieve this parameter.
   * 
   * @example
   * 127608589417****
   */
  resourceDirectoryAccountId?: number;
  static names(): { [key: string]: string } {
    return {
      registryId: 'RegistryId',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      registryId: 'number',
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

