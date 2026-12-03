// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListRdDefaultSyncListRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the member account in the resource directory (Alibaba Cloud account).
   * > To obtain this parameter, call the [DescribeMonitorAccounts](~~DescribeMonitorAccounts~~) operation.
   * 
   * @example
   * 127608589417****
   */
  resourceDirectoryAccountId?: number;
  static names(): { [key: string]: string } {
    return {
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
    };
  }

  static types(): { [key: string]: any } {
    return {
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

