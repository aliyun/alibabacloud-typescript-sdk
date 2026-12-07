// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class SubmitWorkflowNodeMessageRequest extends $dara.Model {
  /**
   * @remarks
   * 可选平台应用令牌，配合代理用户身份使用
   * 
   * @example
   * wn_app_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
   */
  appToken?: string;
  /**
   * @remarks
   * 协作空间ID
   * 
   * This parameter is required.
   * 
   * @example
   * cg_9401
   */
  collaborationGroupId?: string;
  /**
   * @remarks
   * 发给节点的文本正文，不可全为空白
   * 
   * This parameter is required.
   * 
   * @example
   * 请按地区汇总。
   */
  content?: string;
  /**
   * @remarks
   * 工作项当前物理计划ID
   * 
   * This parameter is required.
   * 
   * @example
   * plan_v3
   */
  instanceId?: string;
  /**
   * @remarks
   * 工作流节点key，取自ListInstanceNodes
   * 
   * This parameter is required.
   * 
   * @example
   * generate_report
   */
  nodeId?: string;
  /**
   * @remarks
   * 代理用户编码，应用配置为 source_uid 时使用
   * 
   * @example
   * alice
   */
  opsUserCode?: string;
  /**
   * @remarks
   * 代理平台用户ID，应用配置为 winnexo_uid 时使用
   * 
   * @example
   * 10001
   */
  opsUserId?: string;
  /**
   * @remarks
   * 可选业务租户ID，取值须在调用身份可访问范围内
   * 
   * @example
   * 10001
   */
  tenantId?: string;
  static names(): { [key: string]: string } {
    return {
      appToken: 'appToken',
      collaborationGroupId: 'collaborationGroupId',
      content: 'content',
      instanceId: 'instanceId',
      nodeId: 'nodeId',
      opsUserCode: 'opsUserCode',
      opsUserId: 'opsUserId',
      tenantId: 'tenantId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      appToken: 'string',
      collaborationGroupId: 'string',
      content: 'string',
      instanceId: 'string',
      nodeId: 'string',
      opsUserCode: 'string',
      opsUserId: 'string',
      tenantId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

