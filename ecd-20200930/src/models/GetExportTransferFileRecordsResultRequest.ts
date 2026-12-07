// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetExportTransferFileRecordsResultRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the file transfer record export task to query.
   * 
   * @example
   * 63f19b4c-27d0-4e85-b6a2-9cd817e4****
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

