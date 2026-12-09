// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class RLJobCheckpointConfig extends $dara.Model {
  /**
   * @remarks
   * The absolute path in the working container, which must be located in a read/write data source mount directory.
   * 
   * This parameter is required.
   * 
   * @example
   * /mnt/output
   */
  path?: string;
  /**
   * @remarks
   * The checkpoint save interval. A value of -1 disables this feature, and a positive integer specifies that a checkpoint is saved every N training steps.
   * 
   * @example
   * 10
   */
  saveIntervalSteps?: number;
  static names(): { [key: string]: string } {
    return {
      path: 'Path',
      saveIntervalSteps: 'SaveIntervalSteps',
    };
  }

  static types(): { [key: string]: any } {
    return {
      path: 'string',
      saveIntervalSteps: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

