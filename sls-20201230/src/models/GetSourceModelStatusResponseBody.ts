// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetSourceModelStatusResponseBody extends $dara.Model {
  /**
   * @remarks
   * The number of elements in the current model. The value is less than the final value while modeling is in progress and may be 0 when the task is initially submitted.
   * 
   * @example
   * 128
   */
  elementCount?: number;
  /**
   * @remarks
   * The status of the most recent modeling task. Valid values: pending (Queued), running (Generating), succeeded (Completed), failed (Failed), and none (No corresponding task exists and the model has no data).
   * 
   * @example
   * succeeded
   */
  taskState?: string;
  static names(): { [key: string]: string } {
    return {
      elementCount: 'elementCount',
      taskState: 'taskState',
    };
  }

  static types(): { [key: string]: any } {
    return {
      elementCount: 'number',
      taskState: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

