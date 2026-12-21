// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class SubmitCspmAiReportResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The reserved field. The server in the current version does not return this field, and the value is always empty.
   * 
   * @example
   * 1779182000000
   */
  createdTime?: number;
  /**
   * @remarks
   * The report generation pattern, which serves as an echo request for the Mode parameter. Currently, only HISTORY_DATA (generates a report based on historical check data) is supported.
   * 
   * @example
   * HISTORY_DATA
   */
  mode?: string;
  /**
   * @remarks
   * The ID of the report, which is the unique identifier of the report task. The value is a 32-character hexadecimal string (a UUID without hyphens). You can use this ID to query the report by calling ListCspmAiReportHistory or export the report by calling ExportCspmAiReport.
   * 
   * @example
   * e25d171bf21a487b819a96d607641e36
   */
  reportId?: string;
  /**
   * @remarks
   * The status of the report task (the value displayed externally). Valid values:
   * - **PROCESSING**: The task is being processed.
   * - **SUCCESS**: The report is generated.
   * - **FAILED**: The task failed, including timeouts.
   * When the submission API returns a response, the task is just created, and this field is always PROCESSING. To query the final status, call ListCspmAiReportHistory.
   * 
   * @example
   * PROCESSING
   */
  status?: string;
  static names(): { [key: string]: string } {
    return {
      createdTime: 'CreatedTime',
      mode: 'Mode',
      reportId: 'ReportId',
      status: 'Status',
    };
  }

  static types(): { [key: string]: any } {
    return {
      createdTime: 'number',
      mode: 'string',
      reportId: 'string',
      status: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class SubmitCspmAiReportResponseBody extends $dara.Model {
  /**
   * @remarks
   * The status code of the API call. A value of 200 indicates success. If the call fails, an error code is returned, such as InvalidParam (invalid parameter) or InternalError (internal system error).
   * 
   * @example
   * 200
   */
  code?: number;
  /**
   * @remarks
   * The information about the report task. This parameter is returned after the task is submitted and includes the report ID, initial status, and generation mode.
   */
  data?: SubmitCspmAiReportResponseBodyData;
  /**
   * @remarks
   * The ID of the request. Alibaba Cloud generates a unique identifier for each request to help you troubleshoot issues.
   * 
   * @example
   * CB03A801-7A37-5686-8DC2-0B2A5E8B0011
   */
  requestId?: string;
  /**
   * @remarks
   * Indicates whether the call is successful. Valid values:
   * - true: The call is successful.
   * - false: The call fails. If the call fails, the Code and Message parameters return the error code and error message.
   */
  success?: boolean;
  static names(): { [key: string]: string } {
    return {
      code: 'Code',
      data: 'Data',
      requestId: 'RequestId',
      success: 'Success',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'number',
      data: SubmitCspmAiReportResponseBodyData,
      requestId: 'string',
      success: 'boolean',
    };
  }

  validate() {
    if(this.data && typeof (this.data as any).validate === 'function') {
      (this.data as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

