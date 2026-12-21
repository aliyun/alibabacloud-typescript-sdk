// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetCspmAiReportExportInfoResponseBody extends $dara.Model {
  /**
   * @remarks
   * The signed OSS download URL of the report PDF file. This is the value saved in the export record and points to the cspm-ai-report/{aliUid}/{reportId}.pdf object. This parameter is available when ExportStatus is set to SUCCESS. If the export fails, an empty string is returned. This operation does not regenerate the URL. If the URL expires, you must call ExportCspmAiReport again.
   * 
   * @example
   * https://example-bucket.oss-cn-hangzhou.aliyuncs.com/cspm-ai-report/1234567890/e25d171bf21a487b819a96d607641e36.pdf?Expires=1779182000&OSSAccessKeyId=****&Signature=****
   */
  downloadUrl?: string;
  /**
   * @remarks
   * A reserved field. The server does not return this field in the current version. The value is always empty.
   * 
   * @example
   * 2026-05-19
   */
  exportDate?: string;
  /**
   * @remarks
   * The ID of the export task. The value is a 32-character hexadecimal string and echoes the ExportId in the request.
   * 
   * @example
   * a3f5c9d2e7b1486092d4f6a8c0e2b4d6
   */
  exportId?: string;
  /**
   * @remarks
   * The export status. Valid values:
   * - **PENDING**: Pending. This is a reserved value and is not returned in the current version.
   * - **PROCESSING**: Processing. This is a reserved value and is not returned in the current version.
   * - **SUCCESS**: The export succeeded and the report is available for download.
   * - **FAILED**: The export failed.
   * The current export process is synchronous. Only SUCCESS or FAILED is returned.
   * 
   * @example
   * SUCCESS
   */
  exportStatus?: string;
  /**
   * @remarks
   * The name of the exported file. This is a reserved field. The server does not return this field in the current version. The value is always empty. The actual name of the OSS object is {reportId}.pdf, which is not returned in this field.
   * 
   * @example
   * e25d171bf21a487b819a96d607641e36.pdf
   */
  fileName?: string;
  /**
   * @remarks
   * The prompt message. This is a reserved field. The server does not return this field in the current version. The value is always empty. If a call fails, the error message is located in the top-level Message parameter of the response, not in this field.
   * 
   * @example
   * demo-message
   */
  message?: string;
  /**
   * @remarks
   * The ID of the associated report. The value is a 32-character hexadecimal string and is the same as the ReportId parameter returned by the SubmitCspmAiReport operation or included in the ListCspmAiReportHistory response.
   * 
   * @example
   * e25d171bf21a487b819a96d607641e36
   */
  reportId?: string;
  /**
   * @remarks
   * **The request ID.**
   * 
   * @example
   * CB03A801-7A37-5686-8DC2-0B2A5E8B0011
   */
  requestId?: string;
  /**
   * @remarks
   * The expiration time of the download URL. The value is a UNIX timestamp in milliseconds. This corresponds to the url_expire_time field in the export record, which is calculated by adding the validity period in seconds multiplied by 1,000 to the time when the signature is generated. For example, the validity period can be configured as 3,600 seconds. If the URL expires, you must call ExportCspmAiReport again to refresh the download URL.
   * 
   * @example
   * 1779182000000
   */
  urlExpiredTime?: number;
  static names(): { [key: string]: string } {
    return {
      downloadUrl: 'DownloadUrl',
      exportDate: 'ExportDate',
      exportId: 'ExportId',
      exportStatus: 'ExportStatus',
      fileName: 'FileName',
      message: 'Message',
      reportId: 'ReportId',
      requestId: 'RequestId',
      urlExpiredTime: 'UrlExpiredTime',
    };
  }

  static types(): { [key: string]: any } {
    return {
      downloadUrl: 'string',
      exportDate: 'string',
      exportId: 'string',
      exportStatus: 'string',
      fileName: 'string',
      message: 'string',
      reportId: 'string',
      requestId: 'string',
      urlExpiredTime: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

