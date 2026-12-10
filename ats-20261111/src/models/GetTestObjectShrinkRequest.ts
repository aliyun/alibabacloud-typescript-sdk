// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetTestObjectShrinkRequest extends $dara.Model {
  /**
   * @remarks
   * 请求 current_object 所选目标类型的功能覆盖与最近可见终态测试摘要。
   * 
   * @example
   * true
   */
  includeOverviewMetrics?: boolean;
  /**
   * @remarks
   * 测试对象引用。可从 ListTestObjects 获取。查询当前对象时使用类型和 ID，引用智能体快照时同时提供版本和摘要。
   * 
   * This parameter is required.
   */
  testObjectRefShrink?: string;
  /**
   * @remarks
   * 工作空间 ID。使用目标工作空间的标识，可从 ListWorkspaces 的返回结果获取。
   * 
   * This parameter is required.
   * 
   * @example
   * de608ced-5ecb-5e84-bb6a-ce3147af80f9
   */
  workspaceId?: string;
  static names(): { [key: string]: string } {
    return {
      includeOverviewMetrics: 'IncludeOverviewMetrics',
      testObjectRefShrink: 'TestObjectRef',
      workspaceId: 'WorkspaceId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      includeOverviewMetrics: 'boolean',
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

