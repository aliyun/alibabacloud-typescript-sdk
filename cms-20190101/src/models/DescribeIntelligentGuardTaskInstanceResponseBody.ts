// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeIntelligentGuardTaskInstanceResponseBodyDataGuardStatus extends $dara.Model {
  /**
   * @remarks
   * The identifier of the protection type corresponding to the status record.
   * 
   * @example
   * NetOutRatePercentageRaise
   */
  guardType?: string;
  /**
   * @remarks
   * The ID of the downstream protection job corresponding to the protection type.
   * 
   * @example
   * 123ab4c56d789e012f34ab567cdefa8b
   */
  jobId?: string;
  /**
   * @remarks
   * The task status of the protection type. A value of `running` indicates that the task is running, `stop` indicates that the task is stopped, and `fail` indicates that the task failed.
   * 
   * @example
   * running
   */
  status?: string;
  static names(): { [key: string]: string } {
    return {
      guardType: 'GuardType',
      jobId: 'JobId',
      status: 'Status',
    };
  }

  static types(): { [key: string]: any } {
    return {
      guardType: 'string',
      jobId: 'string',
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

export class DescribeIntelligentGuardTaskInstanceResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The category of the Alibaba Cloud service to which the instance belongs.
   * 
   * @example
   * eip
   */
  category?: string;
  /**
   * @remarks
   * The description of the instance recorded when the instance is added to the intelligent protection task.
   * 
   * @example
   * Elastic IP address for the service entry point
   */
  description?: string;
  /**
   * @remarks
   * The list of protection statuses for the instance under the task. Each item corresponds to a protection type.
   */
  guardStatus?: DescribeIntelligentGuardTaskInstanceResponseBodyDataGuardStatus[];
  /**
   * @remarks
   * The ID of the instance protected by the intelligent protection task.
   * 
   * @example
   * eip-bp1example00000000000
   */
  instance?: string;
  /**
   * @remarks
   * The ID of the region where the instance resides.
   * 
   * @example
   * cn-hangzhou
   */
  regionId?: string;
  /**
   * @remarks
   * The ID (UUID) of the intelligent protection task to which the instance belongs. You can use this value as the `TaskId` in a query request.
   * 
   * @example
   * 2fdcdb67-1d4c-4182-b5fe-0c13bb870ec4
   */
  taskId?: string;
  static names(): { [key: string]: string } {
    return {
      category: 'Category',
      description: 'Description',
      guardStatus: 'GuardStatus',
      instance: 'Instance',
      regionId: 'RegionId',
      taskId: 'TaskId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      category: 'string',
      description: 'string',
      guardStatus: { 'type': 'array', 'itemType': DescribeIntelligentGuardTaskInstanceResponseBodyDataGuardStatus },
      instance: 'string',
      regionId: 'string',
      taskId: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.guardStatus)) {
      $dara.Model.validateArray(this.guardStatus);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeIntelligentGuardTaskInstanceResponseBody extends $dara.Model {
  /**
   * @remarks
   * The business status code. The value is `200` if the query is successful.
   * 
   * @example
   * 200
   */
  code?: string;
  /**
   * @remarks
   * The list of instances protected by the intelligent protection task returned on the current page. Each record contains the instance information and the task status for each protection type.
   */
  data?: DescribeIntelligentGuardTaskInstanceResponseBodyData[];
  /**
   * @remarks
   * The message returned by the API. The value is `success` if the query is successful.
   * 
   * @example
   * success
   */
  message?: string;
  /**
   * @remarks
   * The page number returned in the current query.
   * 
   * @example
   * 1
   */
  pageNumber?: number;
  /**
   * @remarks
   * The number of entries returned per page in the current query. The instance IDs are deduplicated.
   * 
   * @example
   * 10
   */
  pageSize?: number;
  /**
   * @remarks
   * Id of the request
   * 
   * @example
   * a53b79dc-b3fd-4f70-825d-d4421038234b
   */
  requestId?: string;
  /**
   * @remarks
   * Indicates whether the query is successful. A value of `true` indicates success, and a value of `false` indicates failure.
   */
  success?: boolean;
  /**
   * @remarks
   * The total number of instances that meet the filter conditions. The instance IDs are deduplicated.
   * 
   * @example
   * 1
   */
  total?: number;
  static names(): { [key: string]: string } {
    return {
      code: 'Code',
      data: 'Data',
      message: 'Message',
      pageNumber: 'PageNumber',
      pageSize: 'PageSize',
      requestId: 'RequestId',
      success: 'Success',
      total: 'Total',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'string',
      data: { 'type': 'array', 'itemType': DescribeIntelligentGuardTaskInstanceResponseBodyData },
      message: 'string',
      pageNumber: 'number',
      pageSize: 'number',
      requestId: 'string',
      success: 'boolean',
      total: 'number',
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

