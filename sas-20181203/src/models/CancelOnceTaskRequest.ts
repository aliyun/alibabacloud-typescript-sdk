// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CancelOnceTaskRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the member accounts in the resource folder, which is an Alibaba Cloud account. You can invoke the [DescribeMonitorAccounts](~~DescribeMonitorAccounts~~) operation to obtain this parameter.
   * 
   * @example
   * 127608589417****
   */
  resourceDirectoryAccountId?: number;
  /**
   * @remarks
   * The ID of the task to terminate. You can call the [GenerateOnceTask](~~GenerateOnceTask~~) operation to obtain this parameter.
   * 
   * This parameter is required.
   * 
   * @example
   * ec9c0d88f36cc27765a98c554ee2****
   */
  taskId?: string;
  static names(): { [key: string]: string } {
    return {
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
      taskId: 'TaskId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      resourceDirectoryAccountId: 'number',
      taskId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

