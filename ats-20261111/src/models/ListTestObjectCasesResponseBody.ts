// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListTestObjectCasesResponseBodyDataItemsCaseRef extends $dara.Model {
  /**
   * @remarks
   * 对象管理用例的数值 ID。
   * 
   * This parameter is required.
   */
  caseId?: number;
  /**
   * @remarks
   * 不可变用例版本号。
   * 
   * This parameter is required.
   */
  caseVersion?: number;
  /**
   * @remarks
   * 该用例版本的 SHA-256 内容摘要。
   * 
   * This parameter is required.
   */
  contentDigest?: string;
  /**
   * @remarks
   * 保存用例正文的固定 Git 提交。
   * 
   * This parameter is required.
   */
  gitCommit?: string;
  /**
   * @remarks
   * This parameter is required.
   */
  gitPath?: string;
  /**
   * @remarks
   * 已授权工作空间 UUID。
   * 
   * This parameter is required.
   */
  workspaceId?: string;
  static names(): { [key: string]: string } {
    return {
      caseId: 'CaseId',
      caseVersion: 'CaseVersion',
      contentDigest: 'ContentDigest',
      gitCommit: 'GitCommit',
      gitPath: 'GitPath',
      workspaceId: 'WorkspaceId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      caseId: 'number',
      caseVersion: 'number',
      contentDigest: 'string',
      gitCommit: 'string',
      gitPath: 'string',
      workspaceId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListTestObjectCasesResponseBodyDataItems extends $dara.Model {
  /**
   * @remarks
   * 该固定用例版本的已验证引用。
   * 
   * This parameter is required.
   */
  caseRef?: ListTestObjectCasesResponseBodyDataItemsCaseRef;
  /**
   * @remarks
   * This parameter is required.
   */
  enabled?: boolean;
  /**
   * @remarks
   * This parameter is required.
   */
  name?: string;
  /**
   * @remarks
   * This parameter is required.
   */
  priority?: string;
  /**
   * @remarks
   * This parameter is required.
   */
  type?: string;
  static names(): { [key: string]: string } {
    return {
      caseRef: 'CaseRef',
      enabled: 'Enabled',
      name: 'Name',
      priority: 'Priority',
      type: 'Type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      caseRef: ListTestObjectCasesResponseBodyDataItemsCaseRef,
      enabled: 'boolean',
      name: 'string',
      priority: 'string',
      type: 'string',
    };
  }

  validate() {
    if(this.caseRef && typeof (this.caseRef as any).validate === 'function') {
      (this.caseRef as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListTestObjectCasesResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * This parameter is required.
   */
  hasMore?: boolean;
  /**
   * @remarks
   * This parameter is required.
   */
  items?: ListTestObjectCasesResponseBodyDataItems[];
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
      items: { 'type': 'array', 'itemType': ListTestObjectCasesResponseBodyDataItems },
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

export class ListTestObjectCasesResponseBody extends $dara.Model {
  /**
   * @remarks
   * This parameter is required.
   */
  data?: ListTestObjectCasesResponseBodyData;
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
      data: ListTestObjectCasesResponseBodyData,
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

