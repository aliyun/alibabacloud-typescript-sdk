// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeHybridMonitorTaskListRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the application group.
   * 
   * For more information about how to obtain the ID of an application group, see [DescribeMonitorGroups](https://help.aliyun.com/document_detail/115032.html).
   * 
   * @example
   * 3607****
   */
  groupId?: string;
  /**
   * @remarks
   * Specifies whether the response includes data import tasks for Alibaba Cloud services. Valid values:
   * 
   * - true: The response includes data import tasks for Alibaba Cloud services. This is the default value.
   * - false: The response does not include data import tasks for Alibaba Cloud services.
   * 
   * @example
   * true
   */
  includeAliyunTask?: boolean;
  /**
   * @remarks
   * The search keyword.
   * 
   * @example
   * task
   */
  keyword?: string;
  /**
   * @remarks
   * The name of the namespace.
   * 
   * For more information about how to obtain the name of a namespace, see [DescribeHybridMonitorNamespaceList](https://help.aliyun.com/document_detail/428880.html).
   * 
   * @example
   * aliyun
   */
  namespace?: string;
  /**
   * @remarks
   * The page number.
   * 
   * Minimum value: 1. Default value: 1.
   * 
   * @example
   * 1
   */
  pageNumber?: number;
  /**
   * @remarks
   * The number of entries to return on each page.
   * 
   * Minimum value: 1. Default value: 10.
   * 
   * @example
   * 10
   */
  pageSize?: number;
  regionId?: string;
  /**
   * @remarks
   * The ID of the member.
   * 
   * > This parameter is required only when you use a management account to call this operation to delete an Alibaba Cloud data import task (where TaskType is aliyun_fc) of a member.
   * 
   * @example
   * 120886317861****
   */
  targetUserId?: number;
  /**
   * @remarks
   * The ID of the monitoring task.
   * 
   * @example
   * 36****
   */
  taskId?: string;
  /**
   * @remarks
   * The type of the monitoring task. Valid values:
   * 
   * - aliyun_fc: data import tasks for Alibaba Cloud services.
   * - aliyun_sls: metrics for Simple Log Service (SLS) logs.
   * 
   * @example
   * aliyun_fc
   */
  taskType?: string;
  static names(): { [key: string]: string } {
    return {
      groupId: 'GroupId',
      includeAliyunTask: 'IncludeAliyunTask',
      keyword: 'Keyword',
      namespace: 'Namespace',
      pageNumber: 'PageNumber',
      pageSize: 'PageSize',
      regionId: 'RegionId',
      targetUserId: 'TargetUserId',
      taskId: 'TaskId',
      taskType: 'TaskType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      groupId: 'string',
      includeAliyunTask: 'boolean',
      keyword: 'string',
      namespace: 'string',
      pageNumber: 'number',
      pageSize: 'number',
      regionId: 'string',
      targetUserId: 'number',
      taskId: 'string',
      taskType: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

