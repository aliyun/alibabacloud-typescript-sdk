// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetFileProtectClientEventRequest extends $dara.Model {
  /**
   * @remarks
   * The unique ID of the alert event.
   * 
   * This parameter is required. If you do not specify this parameter, the API returns an HTTP 400 error.
   * 
   * @example
   * 131231
   */
  id?: number;
  /**
   * @remarks
   * The ID of the resource folder member accounts, which is an Alibaba Cloud account.
   * >You can invoke the [DescribeMonitorAccounts](~~DescribeMonitorAccounts~~) operation to obtain this parameter.
   * 
   * @example
   * 127608589417****
   */
  resourceDirectoryAccountId?: number;
  static names(): { [key: string]: string } {
    return {
      id: 'Id',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      id: 'number',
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

