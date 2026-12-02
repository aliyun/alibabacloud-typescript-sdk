// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class QueryRCSMobileCapableTaskResultRequest extends $dara.Model {
  /**
   * @remarks
   * The task ID. It is returned when you call the [CreateRCSMobileCapableTask](~~CreateRCSMobileCapableTask~~) operation to create a task.
   * 
   * This parameter is required.
   * 
   * @example
   * RCS_MOBILE_123***123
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

