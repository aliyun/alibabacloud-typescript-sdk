// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetTestObjectCaseShrinkRequest extends $dara.Model {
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
  testObjectRefShrink?: string;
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
      testObjectRefShrink: 'TestObjectRef',
      workspaceId: 'WorkspaceId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      caseId: 'number',
      caseVersion: 'number',
      contentDigest: 'string',
      testObjectRefShrink: 'string',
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

