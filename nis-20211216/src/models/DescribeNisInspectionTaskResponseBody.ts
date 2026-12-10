// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeNisInspectionTaskResponseBodyCheckResourceList extends $dara.Model {
  /**
   * @remarks
   * The inspection rules.
   * 
   * @example
   * CheckAll
   */
  checkScope?: string;
  /**
   * @remarks
   * The type of the resource.
   * 
   * @example
   * EIP
   */
  resourceType?: string;
  static names(): { [key: string]: string } {
    return {
      checkScope: 'CheckScope',
      resourceType: 'ResourceType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      checkScope: 'string',
      resourceType: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeNisInspectionTaskResponseBody extends $dara.Model {
  /**
   * @remarks
   * The resource configurations for the inspection.
   */
  checkResourceList?: DescribeNisInspectionTaskResponseBodyCheckResourceList[];
  /**
   * @remarks
   * The creation time. The time follows the yyyy-MM-ddTHH:mm:ssZ format and is displayed in UTC.
   * 
   * @example
   * 2025-04-15T03:20:03Z
   */
  createTime?: string;
  /**
   * @remarks
   * The execution interval of the inspection. Unit: **days**.
   * 
   * @example
   * 1
   */
  inspectionInterval?: string;
  /**
   * @remarks
   * The name of the inspection task.
   * 
   * @example
   * Default
   */
  inspectionName?: string;
  /**
   * @remarks
   * The category of the inspection plan used by the inspection task. Valid values: basic and customized.
   * 
   * @example
   * basic
   */
  inspectionProject?: string;
  /**
   * @remarks
   * The ID of the inspection task.
   * 
   * @example
   * ni-8svmpe0yso2bhzr7fh79
   */
  inspectionTaskId?: string;
  /**
   * @remarks
   * The time when the inspection task is triggered. The time follows the yyyy-MM-ddTHH:mm:ssZ format and is displayed in UTC.
   * 
   * @example
   * 2025-04-15T03:20:04Z
   */
  inspectionTriggerTime?: string;
  /**
   * @remarks
   * The ID of the latest report.
   * 
   * @example
   * nir-7c3dd178738a429abe6d
   */
  lastUpdateReportId?: string;
  /**
   * @remarks
   * The time of the last update. The time follows the yyyy-MM-ddTHH:mm:ssZ format and is displayed in UTC.
   * 
   * @example
   * 2026-08-18T04:06:42Z
   */
  lastUpdateTime?: string;
  /**
   * @remarks
   * The ID of the request.
   * 
   * @example
   * A7F0D6EC-E19E-58AC-AC9F-08036763960F
   */
  requestId?: string;
  /**
   * @remarks
   * The running status of the task. Valid values:
   * 
   * - Creating: The task is being created.
   * 
   * - Active: The task is enabled.
   * 
   * - Running: The task is running.
   * 
   * - Inactive: The task is disabled.
   * 
   * @example
   * Active
   */
  status?: string;
  static names(): { [key: string]: string } {
    return {
      checkResourceList: 'CheckResourceList',
      createTime: 'CreateTime',
      inspectionInterval: 'InspectionInterval',
      inspectionName: 'InspectionName',
      inspectionProject: 'InspectionProject',
      inspectionTaskId: 'InspectionTaskId',
      inspectionTriggerTime: 'InspectionTriggerTime',
      lastUpdateReportId: 'LastUpdateReportId',
      lastUpdateTime: 'LastUpdateTime',
      requestId: 'RequestId',
      status: 'Status',
    };
  }

  static types(): { [key: string]: any } {
    return {
      checkResourceList: { 'type': 'array', 'itemType': DescribeNisInspectionTaskResponseBodyCheckResourceList },
      createTime: 'string',
      inspectionInterval: 'string',
      inspectionName: 'string',
      inspectionProject: 'string',
      inspectionTaskId: 'string',
      inspectionTriggerTime: 'string',
      lastUpdateReportId: 'string',
      lastUpdateTime: 'string',
      requestId: 'string',
      status: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.checkResourceList)) {
      $dara.Model.validateArray(this.checkResourceList);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

