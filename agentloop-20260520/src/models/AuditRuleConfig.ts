// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class AuditRuleConfig extends $dara.Model {
  /**
   * @remarks
   * 整条规则的总开关。关闭时保留专属配置。
   * 
   * This parameter is required.
   * 
   * @example
   * false
   */
  enabled?: boolean;
  /**
   * @remarks
   * 空间内唯一且稳定的业务标识。
   * 
   * This parameter is required.
   * 
   * @example
   * instruction_risk_detection
   */
  id?: string;
  /**
   * @remarks
   * 展示名称，长度为 1～80 个字符。内置规则名称由目录提供。
   * 
   * This parameter is required.
   * 
   * @example
   * 指令风险检测
   */
  name?: string;
  /**
   * @remarks
   * 服务端维护的版本号，尚未保存的内置规则为 0。
   * 
   * This parameter is required.
   * 
   * @example
   * 1
   */
  revision?: number;
  /**
   * @remarks
   * 规则的展示分组。
   * 
   * This parameter is required.
   * 
   * @example
   * InstructionSecurity
   */
  ruleGroup?: string;
  /**
   * @remarks
   * 开放的 JSON 对象。成员名、嵌套结构和业务校验由对应规则模块定义，接口按原有层级传递。
   * 
   * This parameter is required.
   * 
   * @example
   * {"sources":["user_input","tool_result"]}
   */
  ruleJson?: { [key: string]: any };
  /**
   * @remarks
   * 由服务端返回。builtIn 为内置规则，custom 为自定义规则。
   * 
   * This parameter is required.
   * 
   * @example
   * builtIn
   */
  ruleKind?: string;
  static names(): { [key: string]: string } {
    return {
      enabled: 'enabled',
      id: 'id',
      name: 'name',
      revision: 'revision',
      ruleGroup: 'ruleGroup',
      ruleJson: 'ruleJson',
      ruleKind: 'ruleKind',
    };
  }

  static types(): { [key: string]: any } {
    return {
      enabled: 'boolean',
      id: 'string',
      name: 'string',
      revision: 'number',
      ruleGroup: 'string',
      ruleJson: { 'type': 'map', 'keyType': 'string', 'valueType': 'any' },
      ruleKind: 'string',
    };
  }

  validate() {
    if(this.ruleJson) {
      $dara.Model.validateMap(this.ruleJson);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

