// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListTestObjectCaseSetsRequestTestObjectRef extends $dara.Model {
  digest?: string;
  /**
   * @remarks
   * This parameter is required.
   */
  id?: string;
  /**
   * @remarks
   * This parameter is required.
   */
  objectType?: string;
  /**
   * @remarks
   * This parameter is required.
   */
  refType?: string;
  revision?: number;
  static names(): { [key: string]: string } {
    return {
      digest: 'Digest',
      id: 'Id',
      objectType: 'ObjectType',
      refType: 'RefType',
      revision: 'Revision',
    };
  }

  static types(): { [key: string]: any } {
    return {
      digest: 'string',
      id: 'string',
      objectType: 'string',
      refType: 'string',
      revision: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListTestObjectCaseSetsRequest extends $dara.Model {
  /**
   * @remarks
   * 本页最多返回的条数，默认 20。
   */
  maxResults?: number;
  /**
   * @remarks
   * 同一 Action 和筛选条件下上一页返回的游标。
   */
  nextToken?: string;
  /**
   * @remarks
   * ListTestObjects 或 GetTestObject 返回的 current_object 引用。
   * 
   * This parameter is required.
   */
  testObjectRef?: ListTestObjectCaseSetsRequestTestObjectRef;
  /**
   * @remarks
   * 已授权工作空间 UUID。
   * 
   * This parameter is required.
   */
  workspaceId?: string;
  static names(): { [key: string]: string } {
    return {
      maxResults: 'MaxResults',
      nextToken: 'NextToken',
      testObjectRef: 'TestObjectRef',
      workspaceId: 'WorkspaceId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      maxResults: 'number',
      nextToken: 'string',
      testObjectRef: ListTestObjectCaseSetsRequestTestObjectRef,
      workspaceId: 'string',
    };
  }

  validate() {
    if(this.testObjectRef && typeof (this.testObjectRef as any).validate === 'function') {
      (this.testObjectRef as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

