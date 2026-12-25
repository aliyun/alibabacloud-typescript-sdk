// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DeleteResourceReportTaskRequest extends $dara.Model {
  regionId?: string;
  /**
   * @remarks
   * The UUID of the resource report task to delete.
   * 
   * This parameter is required.
   * 
   * @example
   * 7b5f2c8e-3a91-4d62-8e17-2c6a40f9d3b5
   */
  reportTaskUuid?: string;
  static names(): { [key: string]: string } {
    return {
      regionId: 'RegionId',
      reportTaskUuid: 'ReportTaskUuid',
    };
  }

  static types(): { [key: string]: any } {
    return {
      regionId: 'string',
      reportTaskUuid: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

