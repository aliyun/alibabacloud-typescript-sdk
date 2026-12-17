// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class InstanceActiveOpsTask extends $dara.Model {
  /**
   * @remarks
   * instance active ops task id
   * 
   * @example
   * FF53E96D-3F1A-42F0-8373-1C2B39D72D44
   */
  instanceActiveOpsTaskId?: string;
  /**
   * @remarks
   * the status of instance active ops task
   * 
   * @example
   * RUNNING
   */
  instanceActiveOpsTaskStatus?: string;
  static names(): { [key: string]: string } {
    return {
      instanceActiveOpsTaskId: 'InstanceActiveOpsTaskId',
      instanceActiveOpsTaskStatus: 'InstanceActiveOpsTaskStatus',
    };
  }

  static types(): { [key: string]: any } {
    return {
      instanceActiveOpsTaskId: 'string',
      instanceActiveOpsTaskStatus: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

