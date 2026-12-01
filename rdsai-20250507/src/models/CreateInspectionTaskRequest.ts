// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateInspectionTaskRequest extends $dara.Model {
  /**
   * @remarks
   * The end time of the inspection range. Format: YYYY-MM-DDTHH:mm:ssZ (ISO 8601 standard UTC time format). Default value: the last 24 hours.
   * 
   * @example
   * 2026-01-30T02:10:48Z
   */
  endTime?: string;
  /**
   * @remarks
   * The inspection items. Separate multiple items with commas (,). If this parameter is empty or not provided, all inspection items are executed.
   * ### Available inspection items:
   * * instance_info (Instance information)
   * * resource_usage (Resource usage)
   * * connection_session_management (Connection and session management)
   * * performance_metrics (Performance metrics)
   * * slow_query_analysis (Slow query analysis)
   * * error_log_analysis (Error log analysis)
   * * lock_wait_deadlock_analysis (Lock wait and deadlock analysis)
   * * backup_recovery_analysis (Backup and recovery analysis)
   * * high_availability_disaster_recovery_analysis (High availability and disaster recovery inspection)
   * * security_configuration_analysis (Security configuration inspection)
   * * storage_engine_analysis (Storage engine inspection)
   * * schema_object_analysis (Schema and object inspection)
   * 
   * @example
   * instance_info, resource_usage
   */
  inspectionItems?: string;
  /**
   * @remarks
   * The list of associated instance IDs. Separate multiple values with commas (,).
   * 
   * @example
   * rm-2ze6mk259v322****,rm-2zef3b65430j0****
   */
  instanceIds?: string;
  /**
   * @remarks
   * The region ID of the OpenAPI request.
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
   * The region ID to which the report business belongs. This parameter takes effect only when ReportType is set to rds_custom_report. It is not required for standard inspections.
   * 
   * @example
   * cn-beijing
   */
  reportRegionId?: string;
  /**
   * @remarks
   * The report type. A value of mysql indicates the standard inspection compatibility type. A value of rds_custom_report indicates the extended report type. If this parameter is not specified, the standard inspection pipeline is used.
   * 
   * @example
   * mysql
   */
  reportType?: string;
  /**
   * @remarks
   * The start time of the inspection range. Format: YYYY-MM-DDTHH:mm:ssZ (ISO 8601 standard UTC time format). Default value: the last 24 hours.
   * 
   * @example
   * 2025-12-28T16:00:00Z
   */
  startTime?: string;
  /**
   * @remarks
   * The ID of the inspection template. You can call the ListInspectionConfigs operation with ConfigType set to template to query the templates accessible to the current user. If this parameter is not specified for a standard MySQL inspection, the system default template is used. For other database engines, specify a template that matches the target engine.
   * 
   * @example
   * system-default-mysql-template
   */
  templateId?: string;
  static names(): { [key: string]: string } {
    return {
      endTime: 'EndTime',
      inspectionItems: 'InspectionItems',
      instanceIds: 'InstanceIds',
      regionId: 'RegionId',
      reportLanguage: 'ReportLanguage',
      reportRegionId: 'ReportRegionId',
      reportType: 'ReportType',
      startTime: 'StartTime',
      templateId: 'TemplateId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      endTime: 'string',
      inspectionItems: 'string',
      instanceIds: 'string',
      regionId: 'string',
      reportLanguage: 'string',
      reportRegionId: 'string',
      reportType: 'string',
      startTime: 'string',
      templateId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

