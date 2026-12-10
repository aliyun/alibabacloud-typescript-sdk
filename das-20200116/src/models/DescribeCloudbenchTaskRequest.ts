// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeCloudbenchTaskRequest extends $dara.Model {
  /**
   * @remarks
   * The task ID. You can obtain the task ID by calling the [DescribeCloudBenchTasks](https://help.aliyun.com/document_detail/230670.html) operation.
   * 
   * This parameter is required.
   * 
   * @example
   * e5cec704-0518-430f-8263-76f4dcds****
   */
  taskId?: string;
  static names(): { [key: string]: string } {
    return {
      taskId: 'TaskId',
    };
  }

  static types(): { [key: string]: any } {
    return {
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

