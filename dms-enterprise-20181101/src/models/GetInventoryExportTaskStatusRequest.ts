// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetInventoryExportTaskStatusRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the asynchronous export task, which is returned by AsyncExportInventoryKnowledge or AsyncExportInventoryAsset.
   * 
   * This parameter is required.
   * 
   * @example
   * 501
   */
  exportTaskId?: number;
  static names(): { [key: string]: string } {
    return {
      exportTaskId: 'ExportTaskId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      exportTaskId: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

