// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ModifyCheckRuleRequestAddInstanceList extends $dara.Model {
  /**
   * @remarks
   * The instance ID of the asset.
   * 
   * @example
   * i-wz9g8ljygfqs1ez3****
   */
  instanceId?: string;
  /**
   * @remarks
   * The region ID of the asset.
   * 
   * @example
   * cn-shanghai
   */
  regionId?: string;
  static names(): { [key: string]: string } {
    return {
      instanceId: 'InstanceId',
      regionId: 'RegionId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      instanceId: 'string',
      regionId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ModifyCheckRuleRequestDeleteInstanceList extends $dara.Model {
  /**
   * @remarks
   * The instance ID of the asset.
   * 
   * @example
   * i-8vb0e8qdaj0yyxjo****
   */
  instanceId?: string;
  /**
   * @remarks
   * The region ID of the asset.
   * 
   * @example
   * cn-shanghai
   */
  regionId?: string;
  static names(): { [key: string]: string } {
    return {
      instanceId: 'InstanceId',
      regionId: 'RegionId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      instanceId: 'string',
      regionId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ModifyCheckRuleRequest extends $dara.Model {
  /**
   * @remarks
   * The list of instances to be added in this rule update. If no instances need to be added, you do not need to specify this parameter.
   */
  addInstanceList?: ModifyCheckRuleRequestAddInstanceList[];
  /**
   * @remarks
   * The list of instances to be removed in this rule update. If no instances need to be removed, you do not need to specify this parameter.
   */
  deleteInstanceList?: ModifyCheckRuleRequestDeleteInstanceList[];
  /**
   * @remarks
   * The end time when the whitelist takes effect. The value is a UNIX timestamp in milliseconds. This parameter is required when EffectType is set to CUSTOM.
   * 
   * @example
   * 1774915200000
   */
  effectEndTime?: number;
  /**
   * @remarks
   * The start time when the whitelist takes effect. The value is a UNIX timestamp in milliseconds. This parameter is required when EffectType is set to CUSTOM.
   * 
   * @example
   * 1767225600000
   */
  effectStartTime?: number;
  /**
   * @remarks
   * The whitelist effective mode.
   * 
   * @example
   * CUSTOM
   */
  effectType?: string;
  /**
   * @remarks
   * The remark.
   * 
   * @example
   * testRemark
   */
  remark?: string;
  /**
   * @remarks
   * The ID of the member accounts in the resource folder (Alibaba Cloud account).
   * > You can invoke the [DescribeMonitorAccounts](~~DescribeMonitorAccounts~~) operation to obtain this parameter.
   * 
   * @example
   * 127608589417****
   */
  resourceDirectoryAccountId?: number;
  /**
   * @remarks
   * The rule ID.
   * > You can call the [ListCheckRule](https://help.aliyun.com/document_detail/2590599.html) operation to obtain this parameter.
   * 
   * This parameter is required.
   * 
   * @example
   * 9000**
   */
  ruleId?: number;
  /**
   * @remarks
   * The rule type. Default value: **WHITE**. Valid values:
   * - **WHITE**: Adds to the whitelist.
   * 
   * @example
   * WHITE
   */
  ruleType?: string;
  /**
   * @remarks
   * The effective scope of the modified rule:
   * - **INSTNACE**: instance.
   * - **ITEM**: check item.
   * 
   * @example
   * INSTANCE
   */
  scopeType?: string;
  static names(): { [key: string]: string } {
    return {
      addInstanceList: 'AddInstanceList',
      deleteInstanceList: 'DeleteInstanceList',
      effectEndTime: 'EffectEndTime',
      effectStartTime: 'EffectStartTime',
      effectType: 'EffectType',
      remark: 'Remark',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
      ruleId: 'RuleId',
      ruleType: 'RuleType',
      scopeType: 'ScopeType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      addInstanceList: { 'type': 'array', 'itemType': ModifyCheckRuleRequestAddInstanceList },
      deleteInstanceList: { 'type': 'array', 'itemType': ModifyCheckRuleRequestDeleteInstanceList },
      effectEndTime: 'number',
      effectStartTime: 'number',
      effectType: 'string',
      remark: 'string',
      resourceDirectoryAccountId: 'number',
      ruleId: 'number',
      ruleType: 'string',
      scopeType: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.addInstanceList)) {
      $dara.Model.validateArray(this.addInstanceList);
    }
    if(Array.isArray(this.deleteInstanceList)) {
      $dara.Model.validateArray(this.deleteInstanceList);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

