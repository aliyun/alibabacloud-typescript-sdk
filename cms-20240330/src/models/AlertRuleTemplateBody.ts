// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { Tag } from "./Tag";


export class AlertRuleTemplateBody extends $dara.Model {
  /**
   * @remarks
   * 模板描述
   * 
   * @example
   * CPU 使用率持续高于 80% 的告警模板
   */
  description?: string;
  /**
   * @remarks
   * 业务级 key-value 标签，JSON 对象字符串，如 {"env":"prod"}，缺省为空对象；空串等价于不传
   * 
   * @example
   * {"env":"prod"}
   */
  labels?: string;
  /**
   * @remarks
   * 仅自定义 v2 模板支持。创建时可指定资源组，须通过前置鉴权确认；省略时由前置检查确定。更新已有模板时仅允许省略或传入原资源组，迁移资源组请使用 ChangeResourceGroup。不能通过 labels 设置或修改资源组。
   * 
   * @example
   * rg-example
   */
  resourceGroupId?: string;
  /**
   * @remarks
   * 规则配置，v2 wire JSON 对象字符串，顶层必须包含 datasourceConfig
   * 
   * @example
   * {"datasourceConfig":{"type":"PROMETHEUS","regionId":"cn-hangzhou"},"queryConfig":{"type":"PROMQL_QUERY","expr":"up == 0"}}
   */
  ruleConfigs?: string;
  /**
   * @remarks
   * 场景标签，JSON 数组字符串，如 ["Runbook"]，缺省为空数组；空串等价于不传
   * 
   * @example
   * ["Runbook"]
   */
  scenes?: string;
  /**
   * @remarks
   * 模板 schema 版本，缺省为 v2；v1 已被后端拒绝
   * 
   * @example
   * v2
   */
  schemaVersion?: string;
  /**
   * @remarks
   * 模板启用状态：1 启用，0 禁用；缺省为 1
   * 
   * @example
   * 1
   */
  status?: number;
  /**
   * @remarks
   * 仅自定义 v2 模板支持。省略时不额外替换用户标签；空数组清空用户标签；非空数组替换整个用户标签集合。与 labels 同键不同值时返回参数错误。最多 20 个标签，key/value 最长 64 个字符；key 不得为空、重复、以 _ 开头或为 acs:rm:rgId。内部标签与资源组字段不作为用户标签返回。
   * 
   * @example
   * [{"key":"env","value":"prod"}]
   */
  tags?: Tag[];
  /**
   * @remarks
   * 模板名称
   * 
   * @example
   * prod-cpu-high-template
   */
  templateName?: string;
  static names(): { [key: string]: string } {
    return {
      description: 'description',
      labels: 'labels',
      resourceGroupId: 'resourceGroupId',
      ruleConfigs: 'ruleConfigs',
      scenes: 'scenes',
      schemaVersion: 'schemaVersion',
      status: 'status',
      tags: 'tags',
      templateName: 'templateName',
    };
  }

  static types(): { [key: string]: any } {
    return {
      description: 'string',
      labels: 'string',
      resourceGroupId: 'string',
      ruleConfigs: 'string',
      scenes: 'string',
      schemaVersion: 'string',
      status: 'number',
      tags: { 'type': 'array', 'itemType': Tag },
      templateName: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.tags)) {
      $dara.Model.validateArray(this.tags);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

