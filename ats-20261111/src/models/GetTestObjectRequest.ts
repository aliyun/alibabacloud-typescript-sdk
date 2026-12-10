// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetTestObjectRequestTestObjectRef extends $dara.Model {
  /**
   * @remarks
   * 固定智能体快照的 SHA-256 摘要，须与 Revision 匹配。引用当前对象时省略。
   * 
   * @example
   * b852c87ce9332466257a5514f3955783ab51372e707a6da8026cd14e8c865d9c
   */
  digest?: string;
  /**
   * @remarks
   * 目标对象的 ID，可从 ListTestObjects 返回的同一引用中取得。
   * 
   * This parameter is required.
   * 
   * @example
   * 124f1851-aa33-5046-9089-7cbf1149338e
   */
  id?: string;
  /**
   * @remarks
   * 测试对象所属类型，用于区分 Web 应用、服务、智能体或技能。
   * 
   * This parameter is required.
   * 
   * @example
   * agent
   */
  objectType?: string;
  /**
   * @remarks
   * 测试对象引用类型。current_object 表示当前对象，agent_snapshot 表示指定版本的智能体快照。
   * 
   * This parameter is required.
   * 
   * @example
   * agent_snapshot
   */
  refType?: string;
  /**
   * @remarks
   * 固定智能体快照的版本号。引用当前对象时省略。
   * 
   * @example
   * 1
   */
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

export class GetTestObjectRequest extends $dara.Model {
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
  testObjectRef?: GetTestObjectRequestTestObjectRef;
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
      testObjectRef: 'TestObjectRef',
      workspaceId: 'WorkspaceId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      includeOverviewMetrics: 'boolean',
      testObjectRef: GetTestObjectRequestTestObjectRef,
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

