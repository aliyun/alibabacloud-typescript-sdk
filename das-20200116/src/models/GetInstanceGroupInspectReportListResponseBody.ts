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
   * The report type. Valid values: daily, weekly, and monthly. Historical data may return null, which is treated as a daily report.
   * 
   * @example
   * monthly
   */
  reportType?: string;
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
      reportDate: 'ReportDate',
      reportId: 'ReportId',
      reportType: 'ReportType',
      startDate: 'StartDate',
      status: 'Status',
    };
  }

  static types(): { [key: string]: any } {
    return {
      createTime: 'string',
      endDate: 'string',
      reportDate: 'string',
      reportId: 'string',
      reportType: 'string',
      startDate: 'string',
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

