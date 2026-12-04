// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetCheckConfigRequest extends $dara.Model {
  /**
   * @remarks
   * The policy ID.
   * 
   * @example
   * 22222f91-57af-4907-87f1-f9046da*****
   */
  configId?: string;
  /**
   * @remarks
   * The ID of the Alibaba Cloud account to which the resource directory member account belongs.
   * >You can invoke the [DescribeMonitorAccounts](~~DescribeMonitorAccounts~~) operation to query this parameter.
   * 
   * @example
   * 1234567890123456
   */
  resourceDirectoryAccountId?: number;
  static names(): { [key: string]: string } {
    return {
      configId: 'ConfigId',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      configId: 'string',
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

