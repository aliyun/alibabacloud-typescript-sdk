// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ModifyScheduledTaskRequest extends $dara.Model {
  /**
   * @remarks
   * The new description of the inspection configuration.
   * 
   * @example
   * Scheduled RDS instance inspection task
   */
  description?: string;
  /**
   * @remarks
   * The new inspection frequency. Separate multiple values with commas (,). Default value: DAILY. Valid values:
   * - DAILY: Every day.
   * - Monday: Monday.
   * - Tuesday: Tuesday.
   * - Wednesday: Wednesday.
   * - Thursday: Thursday.
   * - Friday: Friday.
   * - Saturday: Saturday.
   * - Sunday: Sunday.
   * ### Note: DAILY overrides specific days of the week. For example, if you specify DAILY,Monday, the system uses DAILY as the inspection frequency.
   * 
   * @example
   * Monday
   */
  frequency?: string;
  /**
   * @remarks
   * The filter parameter for legacy inspection items. Separate multiple values with commas (,). This parameter takes effect only in the default MySQL template scenario. For custom templates, the inspection is performed based on the template content. If you do not specify this parameter or no valid items are provided, the original settings are retained.
   * 
   * @example
   * instance_info, resource_usage
   */
  inspectionItems?: string;
  /**
   * @remarks
   * The new list of associated instance IDs. Separate multiple IDs with commas (,).
   * 
   * @example
   * rm-2ze6mk259v322****,rm-2zef3b65430j0****
   */
  instanceIds?: string;
  /**
   * @remarks
   * The new name of the inspection configuration.
   * 
   * @example
   * RDS inspection task
   */
  name?: string;
  /**
   * @remarks
   * The new language of the report. If you do not specify this parameter, the original configuration is retained. Valid values: zh-CN (Simplified Chinese), zh-TW (Traditional Chinese), en-US (English), and ja-JP (Japanese).
   * 
   * @example
   * zh-CN
   */
  reportLanguage?: string;
  /**
   * @remarks
   * The ID of the scheduled inspection configuration.
   * 
   * This parameter is required.
   * 
   * @example
   * 847268a4-196f-416b-aa12-bfe0c115****
   */
  scheduledId?: string;
  /**
   * @remarks
   * The new time to execute the inspection task. Format: HH:mm:ssZ (UTC time).
   * 
   * @example
   * 02:00:00Z
   */
  startTime?: string;
  /**
   * @remarks
   * The new ID of the inspection template. You can call the ListInspectionConfigs operation with ConfigType set to template to query the templates accessible to the current user. If you specify a non-empty and accessible template ID, the original template is replaced. If you do not specify this parameter or leave it empty, the original template is retained.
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
      reportLanguage: 'ReportLanguage',
      scheduledId: 'ScheduledId',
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
      reportLanguage: 'string',
      scheduledId: 'string',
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

