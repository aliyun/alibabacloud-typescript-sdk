// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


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
      ruleConfigs: 'ruleConfigs',
      scenes: 'scenes',
      schemaVersion: 'schemaVersion',
      status: 'status',
      templateName: 'templateName',
    };
  }

  static types(): { [key: string]: any } {
    return {
      description: 'string',
      labels: 'string',
      ruleConfigs: 'string',
      scenes: 'string',
      schemaVersion: 'string',
      status: 'number',
      templateName: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

