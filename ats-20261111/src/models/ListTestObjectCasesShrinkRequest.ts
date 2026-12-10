// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListTestObjectCasesShrinkRequest extends $dara.Model {
  /**
   * @remarks
   * 对象管理用例集的数值 ID。
   */
  caseSetId?: number;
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
      caseSetId: 'CaseSetId',
      maxResults: 'MaxResults',
      nextToken: 'NextToken',
      testObjectRefShrink: 'TestObjectRef',
      workspaceId: 'WorkspaceId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      caseSetId: 'number',
      maxResults: 'number',
      nextToken: 'string',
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

