// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ResumeC2paBucketSignTaskRequest extends $dara.Model {
  /**
   * @remarks
   * The parent task ID for the bucket returned by CreateC2paBucketSignTask.
   * 
   * This parameter is required.
   * 
   * @example
   * 047b8305-9572-4eed-b7fb-8588b989b6e5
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

