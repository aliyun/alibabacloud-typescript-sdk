// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { QueueMeta } from "./QueueMeta";


export class WorkloadInfo extends $dara.Model {
  /**
   * @remarks
   * The scheduling status of the task.
   * 
   * @example
   * true
   */
  isScheduled?: string;
  /**
   * @remarks
   * The priority of the task.
   * 
   * @example
   * 0
   */
  priority?: number;
  /**
   * @remarks
   * The information about the queue to which the task belongs.
   */
  queueMetas?: QueueMeta[];
  /**
   * @remarks
   * The Alibaba Cloud account ID of the task creator.
   * 
   * @example
   * 123456789
   */
  tenantId?: string;
  /**
   * @remarks
   * The RAM user ID of the task creator.
   * 
   * @example
   * 123456789
   */
  userId?: string;
  /**
   * @remarks
   * The username of the task creator.
   * 
   * @example
   * test
   */
  userName?: string;
  /**
   * @remarks
   * The creation time of the task.
   * 
   * @example
   * 2023-06-22T00:00:00Z
   */
  workloadCreatedTime?: string;
  /**
   * @remarks
   * The ID of the task.
   * 
   * @example
   * dlcxxxx
   */
  workloadId?: string;
  /**
   * @remarks
   * The name of the task.
   * 
   * @example
   * test-job
   */
  workloadName?: string;
  /**
   * @remarks
   * The status of the task.
   * 
   * @example
   * Running
   */
  workloadStatus?: string;
  /**
   * @remarks
   * The type of the task.
   * 
   * @example
   * dlc
   */
  workloadType?: string;
  /**
   * @remarks
   * The ID of the workspace to which the task belongs.
   * 
   * @example
   * 12345
   */
  workspaceId?: string;
  /**
   * @remarks
   * The name of the workspace to which the task belongs.
   * 
   * @example
   * myshellprod
   */
  workspaceName?: string;
  static names(): { [key: string]: string } {
    return {
      isScheduled: 'IsScheduled',
      priority: 'Priority',
      queueMetas: 'QueueMetas',
      tenantId: 'TenantId',
      userId: 'UserId',
      userName: 'UserName',
      workloadCreatedTime: 'WorkloadCreatedTime',
      workloadId: 'WorkloadId',
      workloadName: 'WorkloadName',
      workloadStatus: 'WorkloadStatus',
      workloadType: 'WorkloadType',
      workspaceId: 'WorkspaceId',
      workspaceName: 'WorkspaceName',
    };
  }

  static types(): { [key: string]: any } {
    return {
      isScheduled: 'string',
      priority: 'number',
      queueMetas: { 'type': 'array', 'itemType': QueueMeta },
      tenantId: 'string',
      userId: 'string',
      userName: 'string',
      workloadCreatedTime: 'string',
      workloadId: 'string',
      workloadName: 'string',
      workloadStatus: 'string',
      workloadType: 'string',
      workspaceId: 'string',
      workspaceName: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.queueMetas)) {
      $dara.Model.validateArray(this.queueMetas);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

