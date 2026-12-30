// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class BatchEditWorkspaceQueuesReceipt extends $dara.Model {
  /**
   * @remarks
   * 这些队列的目标形态会在工作流里被逐步写下去。
   */
  acceptedQueues?: string[];
  /**
   * @remarks
   * 现值已经等于目标值，无需任何写入。
   */
  skippedQueues?: string[];
  /**
   * @remarks
   * 为 null 表示本次请求的全部队列都已经是目标形态，没有起工作流（幂等 no-op）。
   * 
   * @example
   * 9527
   */
  workflowInstanceId?: number;
  /**
   * @remarks
   * 工作空间id。
   * 
   * @example
   * w-1234abcd
   */
  workspaceId?: string;
  static names(): { [key: string]: string } {
    return {
      acceptedQueues: 'acceptedQueues',
      skippedQueues: 'skippedQueues',
      workflowInstanceId: 'workflowInstanceId',
      workspaceId: 'workspaceId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      acceptedQueues: { 'type': 'array', 'itemType': 'string' },
      skippedQueues: { 'type': 'array', 'itemType': 'string' },
      workflowInstanceId: 'number',
      workspaceId: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.acceptedQueues)) {
      $dara.Model.validateArray(this.acceptedQueues);
    }
    if(Array.isArray(this.skippedQueues)) {
      $dara.Model.validateArray(this.skippedQueues);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

