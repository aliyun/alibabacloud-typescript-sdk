// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CancelSaseTasksRequest extends $dara.Model {
  /**
   * @remarks
   * The business channel.
   * 
   * @example
   * ENTERPRISE
   */
  businessChannel?: string;
  /**
   * @remarks
   * The IDs of the SASE tasks to cancel.
   */
  taskIds?: string[];
  static names(): { [key: string]: string } {
    return {
      businessChannel: 'BusinessChannel',
      taskIds: 'TaskIds',
    };
  }

  static types(): { [key: string]: any } {
    return {
      businessChannel: 'string',
      taskIds: { 'type': 'array', 'itemType': 'string' },
    };
  }

  validate() {
    if(Array.isArray(this.taskIds)) {
      $dara.Model.validateArray(this.taskIds);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

