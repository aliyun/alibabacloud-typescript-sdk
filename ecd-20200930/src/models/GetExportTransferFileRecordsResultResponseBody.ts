// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetExportTransferFileRecordsResultResponseBody extends $dara.Model {
  /**
   * @remarks
   * Indicates whether the export task is complete.
   */
  isCompleted?: boolean;
  /**
   * @remarks
   * The unique identifier of the API request.
   * 
   * @example
   * A87DBB05-653A-5E4B-B72B-5F4A1E07****
   */
  requestId?: string;
  /**
   * @remarks
   * The URL of the exported result file.
   * 
   * @example
   * https://example-bucket.oss-cn-shanghai.aliyuncs.com/export_folder//export-transferfile-auditlogs.csv
   */
  url?: string;
  static names(): { [key: string]: string } {
    return {
      isCompleted: 'IsCompleted',
      requestId: 'RequestId',
      url: 'Url',
    };
  }

  static types(): { [key: string]: any } {
    return {
      isCompleted: 'boolean',
      requestId: 'string',
      url: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

