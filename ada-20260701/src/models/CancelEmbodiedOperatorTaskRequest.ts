// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CancelEmbodiedOperatorTaskRequest extends $dara.Model {
  /**
   * @remarks
   * The unique identifier of the task to be canceled under the current tenant. The format is `opt_` followed by 32 lowercase hexadecimal characters.
   * 
   * This parameter is required.
   * 
   * @example
   * opt_0123456789abcdef0123456789abcdef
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

