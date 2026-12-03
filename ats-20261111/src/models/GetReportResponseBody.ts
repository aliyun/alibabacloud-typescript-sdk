// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetReportResponseBodyDataTaskRef extends $dara.Model {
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

export class GetReportResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * 可用性。
   * 
   * This parameter is required.
   * 
   * @example
   * available
   */
  availability?: string;
  /**
   * @remarks
   * 引用内容的摘要，用于核对所引用的版本。
   * 
   * This parameter is required.
   * 
   * @example
   * b852c87ce9332466257a5514f3955783ab51372e707a6da8026cd14e8c865d9c
   */
  digest?: string;
  /**
   * @remarks
   * 查询报告使用的业务数据，按该操作的请求结构传入。
   */
  payload?: { [key: string]: any };
  /**
   * @remarks
   * 发布时刻，示例使用 ISO 8601 格式。
   * 
   * This parameter is required.
   * 
   * @example
   * 2026-11-11T00:00:00Z
   */
  publishedAt?: string;
  /**
   * @remarks
   * 用于识别不可用或失败原因的代码。
   * 
   * @example
   * ResourceNotFound
   */
  reasonCode?: string;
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
   * 报告类型。
   * 
   * @example
   * execution
   */
  reportType?: string;
  /**
   * @remarks
   * 修订版本。
   * 
   * This parameter is required.
   * 
   * @example
   * 1
   */
  revision?: number;
  /**
   * @remarks
   * 结构版本。
   * 
   * @example
   * 1
   */
  schemaVersion?: number;
  /**
   * @remarks
   * 任务引用。
   * 
   * This parameter is required.
   */
  taskRef?: GetReportResponseBodyDataTaskRef;
  static names(): { [key: string]: string } {
    return {
      availability: 'Availability',
      digest: 'Digest',
      payload: 'Payload',
      publishedAt: 'PublishedAt',
      reasonCode: 'ReasonCode',
      reportId: 'ReportId',
      reportType: 'ReportType',
      revision: 'Revision',
      schemaVersion: 'SchemaVersion',
      taskRef: 'TaskRef',
    };
  }

  static types(): { [key: string]: any } {
    return {
      availability: 'string',
      digest: 'string',
      payload: { 'type': 'map', 'keyType': 'string', 'valueType': 'any' },
      publishedAt: 'string',
      reasonCode: 'string',
      reportId: 'string',
      reportType: 'string',
      revision: 'number',
      schemaVersion: 'number',
      taskRef: GetReportResponseBodyDataTaskRef,
    };
  }

  validate() {
    if(this.payload) {
      $dara.Model.validateMap(this.payload);
    }
    if(this.taskRef && typeof (this.taskRef as any).validate === 'function') {
      (this.taskRef as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetReportResponseBody extends $dara.Model {
  /**
   * @remarks
   * 本次操作返回的业务数据，字段含义见下级参数。
   * 
   * This parameter is required.
   */
  data?: GetReportResponseBodyData;
  /**
   * @remarks
   * 请求的唯一标识，可用于定位本次调用。
   * 
   * This parameter is required.
   * 
   * @example
   * 072a44b4-39bf-52c5-8427-55e9e2636c18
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
      data: GetReportResponseBodyData,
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

