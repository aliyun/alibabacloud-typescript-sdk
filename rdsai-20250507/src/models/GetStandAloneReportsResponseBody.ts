// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetStandAloneReportsResponseBodyReports extends $dara.Model {
  /**
   * @remarks
   * The creation time.
   * 
   * @example
   * 2026-01-22T08:20:31Z
   */
  createdTime?: string;
  /**
   * @remarks
   * The end time of the inspection in the YYYY-MM-DDTHH:mm:ssZ format.
   * 
   * @example
   * 2026-01-23T08:20:31Z
   */
  endTime?: string;
  /**
   * @remarks
   * The list of legacy inspection items. Separate multiple values with commas (,). This field is used for compatibility with existing clients. For custom templates, the complete execution scope is subject to the template content.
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
   * The language used in the report. Valid values: zh-CN: Simplified Chinese. zh-TW: Traditional Chinese. en-US: English. ja-JP: Japanese.
   * 
   * @example
   * zh-CN
   */
  reportLanguage?: string;
  /**
   * @remarks
   * The report type. Valid values: mysql: standard inspection compatible type. rds_custom_report: extended report type.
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
   * 2026-01-23T08:00:31Z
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
   * 0f19210c-7bb8-4e38-a099-f94152df****
   */
  taskId?: string;
  /**
   * @remarks
   * The ID of the inspection template used to generate the inspection report.
   * 
   * @example
   * system-default-mysql-template
   */
  templateId?: string;
  /**
   * @remarks
   * The name of the inspection template used to generate the inspection report.
   * 
   * @example
   * MySQL default inspection template
   */
  templateName?: string;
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
      templateId: 'TemplateId',
      templateName: 'TemplateName',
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
      templateId: 'string',
      templateName: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetStandAloneReportsResponseBody extends $dara.Model {
  /**
   * @remarks
   * The returned message.
   * 
   * @example
   * The inspection report list was retrieved successfully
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
   * The number of entries per page. Default value: 20. Maximum value: 100.
   * 
   * @example
   * 10
   */
  pageSize?: number;
  /**
   * @remarks
   * The list of reports.
   */
  reports?: GetStandAloneReportsResponseBodyReports[];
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
   * Indicates whether the request is successful.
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
      reports: { 'type': 'array', 'itemType': GetStandAloneReportsResponseBodyReports },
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

