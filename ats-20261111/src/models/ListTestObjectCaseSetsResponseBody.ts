// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListTestObjectCaseSetsResponseBodyDataItems extends $dara.Model {
  /**
   * @remarks
   * This parameter is required.
   */
  caseCount?: number;
  /**
   * @remarks
   * 对象管理用例集的数值 ID。
   * 
   * This parameter is required.
   */
  caseSetId?: number;
  /**
   * @remarks
   * This parameter is required.
   */
  name?: string;
  /**
   * @remarks
   * This parameter is required.
   */
  type?: string;
  static names(): { [key: string]: string } {
    return {
      caseCount: 'CaseCount',
      caseSetId: 'CaseSetId',
      name: 'Name',
      type: 'Type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      caseCount: 'number',
      caseSetId: 'number',
      name: 'string',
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

export class ListTestObjectCaseSetsResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * This parameter is required.
   */
  hasMore?: boolean;
  /**
   * @remarks
   * This parameter is required.
   */
  items?: ListTestObjectCaseSetsResponseBodyDataItems[];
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
      items: { 'type': 'array', 'itemType': ListTestObjectCaseSetsResponseBodyDataItems },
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

export class ListTestObjectCaseSetsResponseBody extends $dara.Model {
  /**
   * @remarks
   * This parameter is required.
   */
  data?: ListTestObjectCaseSetsResponseBodyData;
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
      data: ListTestObjectCaseSetsResponseBodyData,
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

