// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class QueryDiscoverDatabaseRequest extends $dara.Model {
  /**
   * @remarks
   * The identifier of the scan task.
   * >You can call the [StartDiscoverDatabaseTask](~~StartDiscoverDatabaseTask~~) operation to obtain this parameter.
   * 
   * If this parameter is not provided, the response returns only RequestId and does not return TaskProgress. To query the task progress, call StartDiscoverDatabaseTask to obtain CreateMark and then pass it in the request.
   * 
   * @example
   * 7f7b051f-7d1c-46da-b253-a03f3a27****
   */
  createMark?: string;
  /**
   * @remarks
   * The ID of the member accounts in the resource folder (Alibaba Cloud account).
   * >Invoke the [DescribeMonitorAccounts](~~DescribeMonitorAccounts~~) operation to obtain this parameter.
   * 
   * @example
   * 127608589417****
   */
  resourceDirectoryAccountId?: number;
  static names(): { [key: string]: string } {
    return {
      createMark: 'CreateMark',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      createMark: 'string',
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

