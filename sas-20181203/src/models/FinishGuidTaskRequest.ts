// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class FinishGuidTaskRequest extends $dara.Model {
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
   * The name of the task type.
   * 
   * This parameter is required.
   * 
   * @example
   * guide_sub_task_config_add_collection
   */
  taskTypeName?: string;
  static names(): { [key: string]: string } {
    return {
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
      taskTypeName: 'TaskTypeName',
    };
  }

  static types(): { [key: string]: any } {
    return {
      resourceDirectoryAccountId: 'number',
      taskTypeName: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

