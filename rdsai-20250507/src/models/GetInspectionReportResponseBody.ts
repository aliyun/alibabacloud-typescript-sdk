// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetInspectionReportResponseBodyDataDataItemsData extends $dara.Model {
  /**
   * @remarks
   * The tag key.
   * 
   * @example
   * DBInstanceStatus
   */
  key?: string;
  /**
   * @remarks
   * The tag value.
   * 
   * @example
   * Running
   */
  value?: string;
  static names(): { [key: string]: string } {
    return {
      key: 'Key',
      value: 'Value',
    };
  }

  static types(): { [key: string]: any } {
    return {
      key: 'string',
      value: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetInspectionReportResponseBodyDataDataItems extends $dara.Model {
  /**
   * @remarks
   * The request result.
   */
  data?: GetInspectionReportResponseBodyDataDataItemsData[];
  /**
   * @remarks
   * The alert level.
   * 
   * @example
   * Normal
   */
  level?: string;
  /**
   * @remarks
   * The result message.
   * 
   * @example
   * The instance is running normally
   */
  message?: string;
  /**
   * @remarks
   * The name of the category.
   * 
   * @example
   * instance_runningstatus
   */
  name?: string;
  static names(): { [key: string]: string } {
    return {
      data: 'Data',
      level: 'Level',
      message: 'Message',
      name: 'Name',
    };
  }

  static types(): { [key: string]: any } {
    return {
      data: { 'type': 'array', 'itemType': GetInspectionReportResponseBodyDataDataItemsData },
      level: 'string',
      message: 'string',
      name: 'string',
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

export class GetInspectionReportResponseBodyDataData extends $dara.Model {
  /**
   * @remarks
   * The group ID.
   * 
   * @example
   * instance_info
   */
  group?: string;
  /**
   * @remarks
   * The name of the attached resource.
   */
  items?: GetInspectionReportResponseBodyDataDataItems[];
  static names(): { [key: string]: string } {
    return {
      group: 'Group',
      items: 'Items',
    };
  }

  static types(): { [key: string]: any } {
    return {
      group: 'string',
      items: { 'type': 'array', 'itemType': GetInspectionReportResponseBodyDataDataItems },
    };
  }

  validate() {
    if(Array.isArray(this.items)) {
      $dara.Model.validateArray(this.items);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetInspectionReportResponseBodyDataLevelSummary extends $dara.Model {
  /**
   * @remarks
   * Error.
   * 
   * @example
   * 2
   */
  error?: number;
  /**
   * @remarks
   * Failed.
   * 
   * @example
   * 3
   */
  failed?: number;
  /**
   * @remarks
   * Normal.
   * 
   * @example
   * 10
   */
  normal?: number;
  /**
   * @remarks
   * Warning.
   * 
   * @example
   * 1
   */
  warning?: number;
  static names(): { [key: string]: string } {
    return {
      error: 'Error',
      failed: 'Failed',
      normal: 'Normal',
      warning: 'Warning',
    };
  }

  static types(): { [key: string]: any } {
    return {
      error: 'number',
      failed: 'number',
      normal: 'number',
      warning: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetInspectionReportResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The request result.
   */
  data?: GetInspectionReportResponseBodyDataData[];
  /**
   * @remarks
   * The end time of the inspection. Format: YYYY-MM-DDTHH:mm:ssZ.
   * 
   * @example
   * 2026-01-31T02:05:04Z
   */
  endTime?: string;
  /**
   * @remarks
   * The engine type.
   * 
   * @example
   * MySQL
   */
  engineType?: string;
  /**
   * @remarks
   * The instance description.
   * 
   * @example
   * Test instance
   */
  instanceDesc?: string;
  /**
   * @remarks
   * The instance ID.
   * 
   * @example
   * rm-2zep6e5u6l2yu****
   */
  instanceId?: string;
  /**
   * @remarks
   * The level summary.
   */
  levelSummary?: GetInspectionReportResponseBodyDataLevelSummary;
  /**
   * @remarks
   * The Markdown text.
   * * If the InstanceId request parameter is not specified: the reports for all instances in this inspection report are returned, but the MarkdownText field is empty ("").
   * * If the InstanceId request parameter is specified: the report for the specified instance is returned, and the MarkdownText field contains the specific content.
   * 
   * @example
   * # RDS Instance Inspection Report\n\n**Instance ID**: `rm-2zep6e5u6l2yu****`\n\n**Engine Type**: MySQL\n\n**Region**: cn-beijing\n\n**Time Range (UTC)**: 2026-02-04T03:31:00Z ~ 2026-02-05T03:31:00Z\n\n> This inspection includes a total of **60** checks, including 1 warning, 57 normal items, and 2 data retrieval failures..
   */
  markdownText?: string;
  /**
   * @remarks
   * The region information.
   * 
   * @example
   * cn-beijing
   */
  region?: string;
  /**
   * @remarks
   * The start time of the inspection. Format: YYYY-MM-DDTHH:mm:ssZ.
   * 
   * @example
   * 2025-11-06T16:00:00Z
   */
  startTime?: string;
  static names(): { [key: string]: string } {
    return {
      data: 'Data',
      endTime: 'EndTime',
      engineType: 'EngineType',
      instanceDesc: 'InstanceDesc',
      instanceId: 'InstanceId',
      levelSummary: 'LevelSummary',
      markdownText: 'MarkdownText',
      region: 'Region',
      startTime: 'StartTime',
    };
  }

  static types(): { [key: string]: any } {
    return {
      data: { 'type': 'array', 'itemType': GetInspectionReportResponseBodyDataData },
      endTime: 'string',
      engineType: 'string',
      instanceDesc: 'string',
      instanceId: 'string',
      levelSummary: GetInspectionReportResponseBodyDataLevelSummary,
      markdownText: 'string',
      region: 'string',
      startTime: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.data)) {
      $dara.Model.validateArray(this.data);
    }
    if(this.levelSummary && typeof (this.levelSummary as any).validate === 'function') {
      (this.levelSummary as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetInspectionReportResponseBody extends $dara.Model {
  /**
   * @remarks
   * The result details.
   */
  data?: GetInspectionReportResponseBodyData[];
  /**
   * @remarks
   * The Markdown text.
   * 
   * @example
   * # RDS Batch Inspection Summary Report\n\n> This batch inspection checked a total of **1** instance and found **1** instance with warnings (1 warning in total)..
   */
  markdownText?: string;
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
   * The inspection report ID.
   * 
   * @example
   * 9d246af2-a0cd-4f69-857d-3785048f****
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
      data: 'Data',
      markdownText: 'MarkdownText',
      requestId: 'RequestId',
      taskId: 'TaskId',
      templateId: 'TemplateId',
      templateName: 'TemplateName',
    };
  }

  static types(): { [key: string]: any } {
    return {
      data: { 'type': 'array', 'itemType': GetInspectionReportResponseBodyData },
      markdownText: 'string',
      requestId: 'string',
      taskId: 'string',
      templateId: 'string',
      templateName: 'string',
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

