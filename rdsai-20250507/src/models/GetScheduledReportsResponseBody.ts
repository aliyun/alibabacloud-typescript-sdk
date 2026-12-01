// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetScheduledReportsResponseBodyReports extends $dara.Model {
  /**
   * @remarks
   * The creation time.
   * 
   * @example
   * 2025-01-01T22:59:59Z
   */
  createdTime?: string;
  /**
   * @remarks
   * The end time of the inspection in the YYYY-MM-DDTHH:mm:ssZ format.
   * 
   * @example
   * 2025-01-01T23:59:59Z
   */
  endTime?: string;
  /**
   * @remarks
   * The list of legacy inspection items. Separate multiple values with commas. This field is maintained for compatibility with existing clients. The complete execution scope of a custom template is subject to the template content.
   * 
   * @example
   * instance_info,resource_usage
   */
  inspectionItems?: string;
  /**
   * @remarks
   * The region ID.
   * 
   * @example
   * cn-beijing
   */
  regionId?: string;
  /**
   * @remarks
   * The language of the report. Valid values: zh-CN for Simplified Chinese, zh-TW for Traditional Chinese, en-US for English, and ja-JP for Japanese.
   * 
   * @example
   * zh-CN
   */
  reportLanguage?: string;
  /**
   * @remarks
   * The report type. Valid values: mysql for the standard inspection compatibility type and rds_custom_report for the extended report type.
   * 
   * @example
   * mysql
   */
  reportType?: string;
  /**
   * @remarks
   * The start time of the inspection in the YYYY-MM-DDTHH:mm:ssZ format.
   * 
   * @example
   * 2025-01-01T00:00:00Z
   */
  startTime?: string;
  /**
   * @remarks
   * The status.
   * 
   * @example
   * success
   */
  status?: string;
  /**
   * @remarks
   * The ID of the inspection report.
   * 
   * @example
   * 65f0053b-f933-49f5-bf65-4e4593e1****
   */
  taskId?: string;
  static names(): { [key: string]: string } {
    return {
      createdTime: 'CreatedTime',
      endTime: 'EndTime',
      inspectionItems: 'InspectionItems',
      regionId: 'RegionId',
      reportLanguage: 'ReportLanguage',
      reportType: 'ReportType',
      startTime: 'StartTime',
      status: 'Status',
      taskId: 'TaskId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      createdTime: 'string',
      endTime: 'string',
      inspectionItems: 'string',
      regionId: 'string',
      reportLanguage: 'string',
      reportType: 'string',
      startTime: 'string',
      status: 'string',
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

export class GetScheduledReportsResponseBody extends $dara.Model {
  /**
   * @remarks
   * The returned message.
   * 
   * @example
   * Successfully retrieved the inspection report list
   */
  message?: string;
  /**
   * @remarks
   * The page number. Default value: 1.
   * 
   * @example
   * 1
   */
  pageNumber?: number;
  /**
   * @remarks
   * The number of records per page.
   * 
   * @example
   * 10
   */
  pageSize?: number;
  /**
   * @remarks
   * The report details.
   */
  reports?: GetScheduledReportsResponseBodyReports[];
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * FE9C65D7-930F-57A5-A207-8C396329****
   */
  requestId?: string;
  /**
   * @remarks
   * Indicates whether the request was successful.
   * 
   * @example
   * true
   */
  success?: boolean;
  /**
   * @remarks
   * The total number of records.
   * 
   * @example
   * 20
   */
  totalCount?: number;
  static names(): { [key: string]: string } {
    return {
      message: 'Message',
      pageNumber: 'PageNumber',
      pageSize: 'PageSize',
      reports: 'Reports',
      requestId: 'RequestId',
      success: 'Success',
      totalCount: 'TotalCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      message: 'string',
      pageNumber: 'number',
      pageSize: 'number',
      reports: { 'type': 'array', 'itemType': GetScheduledReportsResponseBodyReports },
      requestId: 'string',
      success: 'boolean',
      totalCount: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.reports)) {
      $dara.Model.validateArray(this.reports);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

