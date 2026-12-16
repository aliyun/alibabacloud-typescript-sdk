// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetCspmAiReportExportInfoRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the export task. Obtain the value from the ExportId parameter returned by the ExportCspmAiReport operation. The value is a 32-character hexadecimal string. This parameter is required. If the value is empty, does not exist, or does not belong to the current account, the InvalidParam error is returned.
   * 
   * @example
   * a3f5c9d2e7b1486092d4f6a8c0e2b4d6
   */
  exportId?: string;
  static names(): { [key: string]: string } {
    return {
      exportId: 'ExportId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      exportId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

