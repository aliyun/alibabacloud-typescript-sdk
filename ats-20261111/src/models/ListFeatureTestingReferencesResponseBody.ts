// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListFeatureTestingReferencesResponseBodyDataItems extends $dara.Model {
  /**
   * @remarks
   * This parameter is required.
   */
  conversationId?: string;
  executionId?: string;
  /**
   * @remarks
   * 功能目录中的真实功能 UUID。
   * 
   * This parameter is required.
   */
  featureId?: string;
  /**
   * @remarks
   * 确认任务时保存的功能修订。
   */
  featureRevision?: number;
  /**
   * @remarks
   * task_scope 读取已确认任务，execution 读取已持久化执行范围中的引用。
   * 
   * This parameter is required.
   */
  referenceType?: string;
  reportId?: string;
  /**
   * @remarks
   * 执行报告当前的修订号。
   */
  reportRevision?: number;
  /**
   * @remarks
   * 已确认的会话任务 ID。
   * 
   * This parameter is required.
   */
  taskId?: string;
  static names(): { [key: string]: string } {
    return {
      conversationId: 'ConversationId',
      executionId: 'ExecutionId',
      featureId: 'FeatureId',
      featureRevision: 'FeatureRevision',
      referenceType: 'ReferenceType',
      reportId: 'ReportId',
      reportRevision: 'ReportRevision',
      taskId: 'TaskId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      conversationId: 'string',
      executionId: 'string',
      featureId: 'string',
      featureRevision: 'number',
      referenceType: 'string',
      reportId: 'string',
      reportRevision: 'number',
      taskId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListFeatureTestingReferencesResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * This parameter is required.
   */
  hasMore?: boolean;
  /**
   * @remarks
   * This parameter is required.
   */
  items?: ListFeatureTestingReferencesResponseBodyDataItems[];
  /**
   * @remarks
   * 本页最多返回的条数，默认 20。
   * 
   * This parameter is required.
   */
  maxResults?: number;
  /**
   * @remarks
   * 同一 Action 和筛选条件下上一页返回的游标。
   */
  nextToken?: string;
  static names(): { [key: string]: string } {
    return {
      hasMore: 'HasMore',
      items: 'Items',
      maxResults: 'MaxResults',
      nextToken: 'NextToken',
    };
  }

  static types(): { [key: string]: any } {
    return {
      hasMore: 'boolean',
      items: { 'type': 'array', 'itemType': ListFeatureTestingReferencesResponseBodyDataItems },
      maxResults: 'number',
      nextToken: 'string',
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

export class ListFeatureTestingReferencesResponseBody extends $dara.Model {
  /**
   * @remarks
   * This parameter is required.
   */
  data?: ListFeatureTestingReferencesResponseBodyData;
  /**
   * @remarks
   * This parameter is required.
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      data: 'Data',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      data: ListFeatureTestingReferencesResponseBodyData,
      requestId: 'string',
    };
  }

  validate() {
    if(this.data && typeof (this.data as any).validate === 'function') {
      (this.data as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

