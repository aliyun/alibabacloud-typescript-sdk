// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateScheduledTaskRequest extends $dara.Model {
  /**
   * @remarks
   * The description of the scheduled inspection task.
   * 
   * @example
   * Scheduled RDS instance inspection task
   */
  description?: string;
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
   * ### Note: DAILY overrides the days of the week. For example, if you specify DAILY,Monday, the backend uses DAILY as the inspection frequency.
   * 
   * @example
   * Monday
   */
  frequency?: string;
  /**
   * @remarks
   * The filter parameter for legacy inspection items. Separate multiple values with commas (,). This parameter takes effect only in the default MySQL template scenario. For custom templates, the inspection is executed based on the template content. If this parameter is not specified or no valid items are provided, the default template is not trimmed.
   * 
   * @example
   * instance_info, resource_usage
   */
  inspectionItems?: string;
  /**
   * @remarks
   * The list of associated instance IDs. Separate multiple instance IDs with commas (,).
   * 
   * @example
   * rm-2ze6mk259v322****,rm-2zef3b65430j0****
   */
  instanceIds?: string;
  /**
   * @remarks
   * The name of the scheduled inspection task. The name cannot exceed 64 characters in length.
   * 
   * This parameter is required.
   * 
   * @example
   * RDS Inspection
   */
  name?: string;
  /**
   * @remarks
   * The region ID for the API request.
   * 
   * @example
   * cn-beijing
   */
  regionId?: string;
  /**
   * @remarks
   * The language of the report. Default value: zh-CN. Valid values: zh-CN, zh-TW, ja-JP, and en-US.
   * 
   * @example
   * zh-CN
   */
  reportLanguage?: string;
  /**
   * @remarks
   * The region ID to which the report business belongs. This parameter takes effect only when ReportType is set to rds_custom_report. You do not need to specify this parameter for standard inspections.
   * 
   * @example
   * cn-beijing
   */
  reportRegionId?: string;
  /**
   * @remarks
   * The type of the report. A value of mysql indicates the standard inspection compatibility type. A value of rds_custom_report indicates the extended report type. If this parameter is not specified, the standard inspection pipeline is used.
   * 
   * @example
   * mysql
   */
  reportType?: string;
  /**
   * @remarks
   * The time when the inspection task is executed. Format: HH:mm:ssZ (UTC). Default value: 02:00:00.
   * 
   * @example
   * 02:00:00Z
   */
  startTime?: string;
  /**
   * @remarks
   * The ID of the inspection template. You can call the ListInspectionConfigs operation with ConfigType set to template to query the templates accessible to the current user. If this parameter is not specified for standard MySQL inspections, the system default template is used. For other database engines, specify a template that matches the target engine.
   * 
   * @example
   * system-default-mysql-template
   */
  templateId?: string;
  /**
   * @remarks
   * The time range for the inspection. Default value: the last 24 hours. Valid values: 1 to 168 (up to 7 days).
   * 
   * @example
   * 24
   */
  timeRange?: string;
  static names(): { [key: string]: string } {
    return {
      description: 'Description',
      frequency: 'Frequency',
      inspectionItems: 'InspectionItems',
      instanceIds: 'InstanceIds',
      name: 'Name',
      regionId: 'RegionId',
      reportLanguage: 'ReportLanguage',
      reportRegionId: 'ReportRegionId',
      reportType: 'ReportType',
      startTime: 'StartTime',
      templateId: 'TemplateId',
      timeRange: 'TimeRange',
    };
  }

  static types(): { [key: string]: any } {
    return {
      description: 'string',
      frequency: 'string',
      inspectionItems: 'string',
      instanceIds: 'string',
      name: 'string',
      regionId: 'string',
      reportLanguage: 'string',
      reportRegionId: 'string',
      reportType: 'string',
      startTime: 'string',
      templateId: 'string',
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

