// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetInstanceGroupInspectReportListResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The time when the task was created. The format is YYYY-MM-DD HH:mm:ss.
   * 
   * @example
   * 2025-12-11 00:39:00
   */
  createTime?: string;
  /**
   * @remarks
   * The end date of the report period. The format is yyyy-MM-dd. This parameter may return null for daily reports.
   * 
   * @example
   * 2026-10-30
   */
  endDate?: string;
  /**
   * @remarks
   * The aggregated region to which the report belongs. For security daily reports, this value is fixed to cn-shanghai. This parameter is returned only for security daily reports.
   * 
   * @example
   * cn-shanghai
   */
  region?: string;
  /**
   * @remarks
   * The diagnosis date. The format is YYYY-MM-DD.
   * 
   * @example
   * 2025-12-10
   */
  reportDate?: string;
  /**
   * @remarks
   * The ID of the report.
   * 
   * @example
   * 13f52040-5a6e-42c3-bb84-051f5d6d****
   */
  reportId?: string;
  /**
   * @remarks
   * The language of the report, such as zh-CN or en-US. This parameter is returned only for security daily reports.
   * 
   * @example
   * zh-CN
   */
  reportLanguage?: string;
  /**
   * @remarks
   * The type of the report. Valid values: daily (daily report), weekly (weekly report), and monthly (monthly report). If null is returned for historical data, it is processed as a daily report.
   * 
   * @example
   * monthly
   */
  reportType?: string;
  /**
   * @remarks
   * The sections enabled for the security daily report. This parameter is returned only for security daily reports.
   */
  sections?: string[];
  /**
   * @remarks
   * The start date of the report period. The format is yyyy-MM-dd. This parameter may return null for daily reports.
   * 
   * @example
   * 2026-10-01
   */
  startDate?: string;
  /**
   * @remarks
   * The task status. Valid values: WAITING_UNREADY = 0, WAITING_READY = 1, PROCESSING = 2, FINISHED = 3, ERROR = 4, and STOPPED = -1.
   * 
   * @example
   * 3
   */
  status?: string;
  static names(): { [key: string]: string } {
    return {
      createTime: 'CreateTime',
      endDate: 'EndDate',
      region: 'Region',
      reportDate: 'ReportDate',
      reportId: 'ReportId',
      reportLanguage: 'ReportLanguage',
      reportType: 'ReportType',
      sections: 'Sections',
      startDate: 'StartDate',
      status: 'Status',
    };
  }

  static types(): { [key: string]: any } {
    return {
      createTime: 'string',
      endDate: 'string',
      region: 'string',
      reportDate: 'string',
      reportId: 'string',
      reportLanguage: 'string',
      reportType: 'string',
      sections: { 'type': 'array', 'itemType': 'string' },
      startDate: 'string',
      status: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.sections)) {
      $dara.Model.validateArray(this.sections);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetInstanceGroupInspectReportListResponseBody extends $dara.Model {
  /**
   * @remarks
   * The returned status code.
   * 
   * @example
   * 200
   */
  code?: string;
  /**
   * @remarks
   * List<ReportStatus>
   */
  data?: GetInstanceGroupInspectReportListResponseBodyData[];
  /**
   * @remarks
   * The message returned for the request.
   * >If the request is successful, **Successful** is returned. If the request fails, an exception message such as an error code is returned.
   * 
   * @example
   * Successful
   */
  message?: string;
  /**
   * @remarks
   * The ID of the request.
   * 
   * @example
   * B6D17591-B48B-4D31-9CD6-9B9796B2****
   */
  requestId?: string;
  /**
   * @remarks
   * Indicates whether the request was successful. Valid values:
   * * **true**: The request was successful.
   * * **false**: The request failed.
   * 
   * @example
   * true
   */
  success?: string;
  static names(): { [key: string]: string } {
    return {
      code: 'Code',
      data: 'Data',
      message: 'Message',
      requestId: 'RequestId',
      success: 'Success',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'string',
      data: { 'type': 'array', 'itemType': GetInstanceGroupInspectReportListResponseBodyData },
      message: 'string',
      requestId: 'string',
      success: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.data)) {
      $dara.Model.validateArray(this.data);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

