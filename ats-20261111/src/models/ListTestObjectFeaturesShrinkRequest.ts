// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListTestObjectFeaturesShrinkRequest extends $dara.Model {
  /**
   * @remarks
   * 本页最多返回的条数，默认 20。
   */
  maxResults?: number;
  /**
   * @remarks
   * 功能目录中的模块 UUID。
   */
  moduleId?: string;
  /**
   * @remarks
   * 同一 Action 和筛选条件下上一页返回的游标。
   */
  nextToken?: string;
  /**
   * @remarks
   * 对象下活动测试目标 UUID。
   */
  targetId?: string;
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
      maxResults: 'MaxResults',
      moduleId: 'ModuleId',
      nextToken: 'NextToken',
      targetId: 'TargetId',
      testObjectRefShrink: 'TestObjectRef',
      workspaceId: 'WorkspaceId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      maxResults: 'number',
      moduleId: 'string',
      nextToken: 'string',
      targetId: 'string',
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

