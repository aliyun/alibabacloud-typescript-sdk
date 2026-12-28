// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ReportSyntheticFileUploadedResponseBody extends $dara.Model {
  /**
   * @remarks
   * The report result of the CA certificate file for site monitoring. A value of `true` indicates that the uploaded file passed the check and was stored and registered. A value of `false` indicates that the file check, storage, or registration failed.
   */
  fileReportResult?: boolean;
  /**
   * @remarks
   * Id of the request
   * 
   * @example
   * 5C772A91-3F6E-4D2B-8AE7-49C196027F33
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      fileReportResult: 'FileReportResult',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      fileReportResult: 'boolean',
      requestId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

