// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListSessionsResponseBodyDataItems extends $dara.Model {
  /**
   * @remarks
   * 是否归档。
   * 
   * This parameter is required.
   */
  archived?: boolean;
  /**
   * @remarks
   * 会话归档时间。仅在已归档且有时间记录时返回。
   * 
   * @example
   * 2026-11-11T00:00:00Z
   */
  archivedAt?: string;
  /**
   * @remarks
   * 创建时刻，示例使用 ISO 8601 格式。
   * 
   * This parameter is required.
   * 
   * @example
   * 2026-11-11T00:00:00Z
   */
  createdAt?: string;
  /**
   * @remarks
   * 当前生命周期版本标签。归档或删除前原样回传，保留标签内的引号。
   * 
   * This parameter is required.
   * 
   * @example
   * "lifecycle-1"
   */
  lifecycleETag?: string;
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
   * 会话 ID。
   * 
   * This parameter is required.
   * 
   * @example
   * b2a5b118-684c-513f-80c0-5265081790a8
   */
  sessionId?: string;
  /**
   * @remarks
   * 标题。
   * 
   * This parameter is required.
   * 
   * @example
   * 登录回归
   */
  title?: string;
  /**
   * @remarks
   * 更新时刻，示例使用 ISO 8601 格式。
   * 
   * This parameter is required.
   * 
   * @example
   * 2026-11-11T00:00:00Z
   */
  updatedAt?: string;
  static names(): { [key: string]: string } {
    return {
      archived: 'Archived',
      archivedAt: 'ArchivedAt',
      createdAt: 'CreatedAt',
      lifecycleETag: 'LifecycleETag',
      revision: 'Revision',
      sessionId: 'SessionId',
      title: 'Title',
      updatedAt: 'UpdatedAt',
    };
  }

  static types(): { [key: string]: any } {
    return {
      archived: 'boolean',
      archivedAt: 'string',
      createdAt: 'string',
      lifecycleETag: 'string',
      revision: 'number',
      sessionId: 'string',
      title: 'string',
      updatedAt: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListSessionsResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * 是否还有下一页。为 true 时使用返回的 NextToken 继续查询。
   * 
   * This parameter is required.
   */
  hasMore?: boolean;
  /**
   * @remarks
   * 本页查询返回的记录列表。
   * 
   * This parameter is required.
   */
  items?: ListSessionsResponseBodyDataItems[];
  /**
   * @remarks
   * 单页最多返回的记录数。
   * 
   * This parameter is required.
   * 
   * @example
   * 20
   */
  maxResults?: number;
  /**
   * @remarks
   * HasMore 为 true 时返回。在同一会话或相同列表筛选条件下原样续页。
   * 
   * @example
   * eyJwYWdlIjoyfQ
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
      items: { 'type': 'array', 'itemType': ListSessionsResponseBodyDataItems },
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

export class ListSessionsResponseBody extends $dara.Model {
  /**
   * @remarks
   * 本次操作返回的业务数据，字段含义见下级参数。
   * 
   * This parameter is required.
   */
  data?: ListSessionsResponseBodyData;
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
      data: ListSessionsResponseBodyData,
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

