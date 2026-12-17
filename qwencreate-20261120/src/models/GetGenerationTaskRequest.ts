// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetGenerationTaskRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the task to query. Obtain this value from the data.taskId field returned by the CreateVideoTask or CreateViralReplicaTask operation. This parameter is passed once as a URL query parameter. You can only query tasks that belong to the Alibaba Cloud account.
   * 
   * This parameter is required.
   * 
   * @example
   * tsk_8a7247f39b2c4d80a6e51c70fd93b142
   */
  taskId?: string;
  static names(): { [key: string]: string } {
    return {
      taskId: 'taskId',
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

