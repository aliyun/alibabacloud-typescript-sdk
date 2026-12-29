// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListScheduledTasksResponseBodySchedules extends $dara.Model {
  /**
   * @remarks
   * The creation time.
   * 
   * @example
   * 2026-02-04T06:51:24Z
   */
  createTime?: string;
  /**
   * @remarks
   * The description of the inspection.
   * 
   * @example
   * Automatically inspect production ApsaraDB RDS instances at 2:00 AM every day
   */
  description?: string;
  /**
   * @remarks
   * Indicates whether the scheduled inspection is enabled. A value of false indicates that the inspection is paused.
   */
  enabled?: boolean;
  /**
   * @remarks
   * The inspection frequency. Separate multiple values with commas (,). Default value: DAILY. Valid values:
   * * DAILY: Every day.
   * * Monday: Monday.
   * * Tuesday: Tuesday.
   * * Wednesday: Wednesday.
   * * Thursday: Thursday.
   * * Friday: Friday.
   * * Saturday: Saturday.
   * * Sunday: Sunday.
   * ### Note: DAILY overrides specific days of the week. For example, if you specify DAILY,Monday, the system uses DAILY as the inspection frequency.
   * 
   * @example
   * Monday
   */
  frequency?: string;
  /**
   * @remarks
   * The list of legacy inspection items. Separate multiple values with commas (,). This field is used for compatibility with existing clients. The complete execution scope of a custom template is subject to the template content.
   * 
   * @example
   * instance_info,resource_usage
   */
  inspectionItems?: string;
  /**
   * @remarks
   * The number of task instances.
   * 
   * @example
   * 1
   */
  instanceCount?: number;
  /**
   * @remarks
   * The name of the task.
   * 
   * @example
   * Inspection test
   */
  name?: string;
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
   * The language of the report. zh-CN indicates Simplified Chinese, zh-TW indicates Traditional Chinese, en-US indicates English, and ja-JP indicates Japanese.
   * 
   * @example
   * zh-CN
   */
  reportLanguage?: string;
  /**
   * @remarks
   * The report type. mysql indicates the standard inspection compatibility type, and rds_custom_report indicates the extended report type.
   * 
   * @example
   * mysql
   */
  reportType?: string;
  /**
   * @remarks
   * The ID of the scheduled inspection configuration.
   * 
   * @example
   * 9d246af2-a0cd-4f69-857d-3785048f****
   */
  scheduledId?: string;
  /**
   * @remarks
   * The actual start time of the task.
   * 
   * @example
   * 18:00:00Z
   */
  taskStartTime?: string;
  /**
   * @remarks
   * The ID of the inspection template associated with the scheduled inspection task.
   * 
   * @example
   * system-default-mysql-template
   */
  templateId?: string;
  /**
   * @remarks
   * The name of the inspection template associated with the scheduled inspection task.
   * 
   * @example
   * MySQL default inspection template
   */
  templateName?: string;
  /**
   * @remarks
   * The inspection time range. Default value: the last 24 hours. Valid values: 1 to 168 (up to 7 days).
   * 
   * @example
   * 24 hours
   */
  timeRange?: string;
  static names(): { [key: string]: string } {
    return {
      createTime: 'CreateTime',
      description: 'Description',
      enabled: 'Enabled',
      frequency: 'Frequency',
      inspectionItems: 'InspectionItems',
      instanceCount: 'InstanceCount',
      name: 'Name',
      regionId: 'RegionId',
      reportLanguage: 'ReportLanguage',
      reportType: 'ReportType',
      scheduledId: 'ScheduledId',
      taskStartTime: 'TaskStartTime',
      templateId: 'TemplateId',
      templateName: 'TemplateName',
      timeRange: 'TimeRange',
    };
  }

  static types(): { [key: string]: any } {
    return {
      createTime: 'string',
      description: 'string',
      enabled: 'boolean',
      frequency: 'string',
      inspectionItems: 'string',
      instanceCount: 'number',
      name: 'string',
      regionId: 'string',
      reportLanguage: 'string',
      reportType: 'string',
      scheduledId: 'string',
      taskStartTime: 'string',
      templateId: 'string',
      templateName: 'string',
      timeRange: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListScheduledTasksResponseBody extends $dara.Model {
  /**
   * @remarks
   * The returned message.
   * 
   * @example
   * Task information queried successfully
   */
  message?: string;
  /**
   * @remarks
   * The page number.
   * 
   * @example
   * 1
   */
  pageNumber?: number;
  /**
   * @remarks
   * The number of entries per page.
   * 
   * @example
   * 10
   */
  pageSize?: number;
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
   * The list of scheduled inspection tasks.
   */
  schedules?: ListScheduledTasksResponseBodySchedules[];
  /**
   * @remarks
   * The request result.
   * 
   * @example
   * true
   */
  success?: boolean;
  /**
   * @remarks
   * The total number of entries.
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
      requestId: 'RequestId',
      schedules: 'Schedules',
      success: 'Success',
      totalCount: 'TotalCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      message: 'string',
      pageNumber: 'number',
      pageSize: 'number',
      requestId: 'string',
      schedules: { 'type': 'array', 'itemType': ListScheduledTasksResponseBodySchedules },
      success: 'boolean',
      totalCount: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.schedules)) {
      $dara.Model.validateArray(this.schedules);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

