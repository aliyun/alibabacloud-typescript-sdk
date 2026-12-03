// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetReportRequestTaskRef extends $dara.Model {
  /**
   * @remarks
   * 业务任务 ID。
   * 
   * @example
   * 63921e09-38ec-515f-b50f-7c914f1f10e0
   */
  businessTaskId?: string;
  /**
   * @remarks
   * 对话 ID。
   * 
   * @example
   * f82b63b0-3703-54e8-9fde-1b967ef09b8e
   */
  conversationId?: string;
  /**
   * @remarks
   * 所引用资源的标识，须与引用类型匹配。
   * 
   * This parameter is required.
   * 
   * @example
   * 124f1851-aa33-5046-9089-7cbf1149338e
   */
  id?: string;
  /**
   * @remarks
   * 类型。
   * 
   * This parameter is required.
   * 
   * @example
   * testing_task
   */
  type?: string;
  static names(): { [key: string]: string } {
    return {
      businessTaskId: 'BusinessTaskId',
      conversationId: 'ConversationId',
      id: 'Id',
      type: 'Type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      businessTaskId: 'string',
      conversationId: 'string',
      id: 'string',
      type: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetReportRequest extends $dara.Model {
  /**
   * @remarks
   * 报告 ID。
   * 
   * This parameter is required.
   * 
   * @example
   * dd16db5f-5870-5714-ba84-04815d924c4b
   */
  reportId?: string;
  /**
   * @remarks
   * 修订版本。
   * 
   * @example
   * 1
   */
  revision?: number;
  /**
   * @remarks
   * 任务引用。
   * 
   * This parameter is required.
   */
  taskRef?: GetReportRequestTaskRef;
  /**
   * @remarks
   * 工作空间 ID。使用目标工作空间的标识，可从 ListWorkspaces 的返回结果获取。
   * 
   * This parameter is required.
   * 
   * @example
   * de608ced-5ecb-5e84-bb6a-ce3147af80f9
   */
  workspaceId?: string;
  static names(): { [key: string]: string } {
    return {
      reportId: 'ReportId',
      revision: 'Revision',
      taskRef: 'TaskRef',
      workspaceId: 'WorkspaceId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      reportId: 'string',
      revision: 'number',
      taskRef: GetReportRequestTaskRef,
      workspaceId: 'string',
    };
  }

  validate() {
    if(this.taskRef && typeof (this.taskRef as any).validate === 'function') {
      (this.taskRef as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

