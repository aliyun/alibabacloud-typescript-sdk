// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DeleteCycleTaskRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the configuration.
   * > You can call the [DescribeCycleTaskList](~~DescribeCycleTaskList~~) operation to query this parameter.
   * 
   * This parameter is required.
   * 
   * @example
   * 435f626256ebf564cf5ba966a539****
   */
  configId?: string;
  /**
   * @remarks
   * The ID of the member accounts in the resource folder, which is an Alibaba Cloud account.
   * > You can invoke the [DescribeMonitorAccounts](~~DescribeMonitorAccounts~~) operation to query this parameter.
   * 
   * @example
   * 127608589417****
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

