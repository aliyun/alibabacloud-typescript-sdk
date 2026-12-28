// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeTaskErrorLogRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the image fix task.
   * 
   * > You can obtain the BuildTaskId by calling the [DescribeImageFixTask](~~DescribeImageFixTask~~) operation to query image vulnerability fix tasks.
   * 
   * This parameter is required.
   * 
   * @example
   * ivf-6e520160-205d-4801-b8e9-9e7e****
   */
  buildTaskId?: string;
  /**
   * @remarks
   * The ID of the member account of the resource directory (Alibaba Cloud account).
   * > Invoke the [DescribeMonitorAccounts](~~DescribeMonitorAccounts~~) operation to obtain this parameter.
   * 
   * @example
   * 127608589417****
   */
  resourceDirectoryAccountId?: number;
  static names(): { [key: string]: string } {
    return {
      buildTaskId: 'BuildTaskId',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      buildTaskId: 'string',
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

