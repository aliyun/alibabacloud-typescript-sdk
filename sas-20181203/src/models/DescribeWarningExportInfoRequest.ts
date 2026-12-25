// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeWarningExportInfoRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the export task.
   * > The **ExportWarning** operation is deprecated. Call the [ExportRecord](~~ExportRecord~~) operation, set **ExportType** to **exportHcWarning** (system baseline risk list) to initiate the export, and use the returned **Id** as the value for this parameter.
   * 
   * This parameter is required.
   * 
   * @example
   * 14356
   */
  exportId?: number;
  resourceDirectoryAccountId?: number;
  static names(): { [key: string]: string } {
    return {
      exportId: 'ExportId',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      exportId: 'number',
      resourceDirectoryAccountId: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

