// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class AuditRuleConfig extends $dara.Model {
  /**
   * @remarks
   * Specifies whether the entire policy is enabled. When disabled, the specific configuration is retained.
   * 
   * This parameter is required.
   * 
   * @example
   * false
   */
  enabled?: boolean;
  /**
   * @remarks
   * The unique and stable business identifier within the workspace.
   * 
   * This parameter is required.
   * 
   * @example
   * instruction_risk_detection
   */
  id?: string;
  /**
   * @remarks
   * The display name, which must be 1 to 80 characters in length. The names of built-in policies are provided by the folder.
   * 
   * This parameter is required.
   * 
   * @example
   * Command risk detection
   */
  name?: string;
  /**
   * @remarks
   * The version number maintained by the server. The value is 0 for unsaved built-in policies.
   * 
   * This parameter is required.
   * 
   * @example
   * 1
   */
  revision?: number;
  /**
   * @remarks
   * The display group of the policy.
   * 
   * This parameter is required.
   * 
   * @example
   * InstructionSecurity
   */
  ruleGroup?: string;
  /**
   * @remarks
   * The open JSON object. Member names, nested structures, and business validations are defined by the corresponding policy module, and the API transmits them based on the original hierarchy.
   * 
   * This parameter is required.
   * 
   * @example
   * {"sources":["user_input","tool_result"]}
   */
  ruleJson?: { [key: string]: any };
  /**
   * @remarks
   * The policy type returned by the server. Valid values: builtIn: built-in policy, custom: custom policy.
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

