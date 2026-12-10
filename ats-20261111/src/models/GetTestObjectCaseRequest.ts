// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetTestObjectCaseRequestTestObjectRef extends $dara.Model {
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

export class GetTestObjectCaseRequest extends $dara.Model {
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
   */
  contentDigest?: string;
  /**
   * @remarks
   * ListTestObjects 或 GetTestObject 返回的 current_object 引用。
   * 
   * This parameter is required.
   */
  testObjectRef?: GetTestObjectCaseRequestTestObjectRef;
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
      testObjectRef: 'TestObjectRef',
      workspaceId: 'WorkspaceId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      caseId: 'number',
      caseVersion: 'number',
      contentDigest: 'string',
      testObjectRef: GetTestObjectCaseRequestTestObjectRef,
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

