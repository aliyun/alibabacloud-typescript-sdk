// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class AddCheckInstanceResultWhiteListRequestInstanceList extends $dara.Model {
  /**
   * @remarks
   * The instance ID of the asset.
   * > Invoke the [ListCheckInstanceResult](~~ListCheckInstanceResult~~) operation to obtain this parameter.
   * 
   * @example
   * i-wz9fdluqx20mp2x7****
   */
  instanceId?: string;
  /**
   * @remarks
   * The region where the asset resides.
   * > Call the [ListCheckInstanceResult](~~ListCheckInstanceResult~~) operation to obtain this parameter.
   * 
   * @example
   * cn-hongkong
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

export class AddCheckInstanceResultWhiteListRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the check group to which the check item belongs.
   * 
   * @example
   * cQFq20UzZ49K6gRSJD1301****
   */
  checkGroupId?: string;
  /**
   * @remarks
   * The ID of the check item.
   * > Call the [ListCheckResult](~~ListCheckResult~~) operation to obtain this parameter.
   * 
   * @example
   * 132
   */
  checkId?: number;
  /**
   * @remarks
   * The client token that is used to ensure the idempotence of the request. You must use different tokens for different requests. The token can only contain ASCII characters and cannot exceed 64 characters in length.
   * 
   * @example
   * 02fb3da4-130e-11e9-8e44-0016e04115b
   */
  clientToken?: string;
  /**
   * @remarks
   * Specifies whether to only precheck the request. A value of true indicates that only the request is prechecked and the actual operation is not performed. A value of false indicates that the request is normally executed. Default value: false.
   */
  dryRun?: boolean;
  /**
   * @remarks
   * The end time when the whitelist takes effect. The value is a UNIX timestamp in milliseconds. This parameter is required when EffectType is set to CUSTOM, and the value must be greater than or equal to the value of EffectStartTime.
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
   * The effective mode of the whitelist.
   * 
   * @example
   * PERMANENT
   */
  effectType?: string;
  /**
   * @remarks
   * The instance IDs of the assets.
   */
  instanceIds?: string[];
  /**
   * @remarks
   * The information about the asset instances.
   */
  instanceList?: AddCheckInstanceResultWhiteListRequestInstanceList[];
  /**
   * @remarks
   * The remark. The maximum length is 65,535 bytes.
   * 
   * @example
   * Sample whitelist remark
   */
  remark?: string;
  /**
   * @remarks
   * The ID of the member accounts (Alibaba Cloud account) in the resource folder.
   * > Invoke the [DescribeMonitorAccounts](~~DescribeMonitorAccounts~~) operation to obtain this parameter.
   * 
   * @example
   * 127608589417****
   */
  resourceDirectoryAccountId?: number;
  /**
   * @remarks
   * The type of the rule. Default value: **WHITE**. Valid values:
   * - WHITE: Adds the instance to the whitelist.
   * 
   * @example
   * WHITE
   */
  ruleType?: string;
  static names(): { [key: string]: string } {
    return {
      checkGroupId: 'CheckGroupId',
      checkId: 'CheckId',
      clientToken: 'ClientToken',
      dryRun: 'DryRun',
      effectEndTime: 'EffectEndTime',
      effectStartTime: 'EffectStartTime',
      effectType: 'EffectType',
      instanceIds: 'InstanceIds',
      instanceList: 'InstanceList',
      remark: 'Remark',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
      ruleType: 'RuleType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      checkGroupId: 'string',
      checkId: 'number',
      clientToken: 'string',
      dryRun: 'boolean',
      effectEndTime: 'number',
      effectStartTime: 'number',
      effectType: 'string',
      instanceIds: { 'type': 'array', 'itemType': 'string' },
      instanceList: { 'type': 'array', 'itemType': AddCheckInstanceResultWhiteListRequestInstanceList },
      remark: 'string',
      resourceDirectoryAccountId: 'number',
      ruleType: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.instanceIds)) {
      $dara.Model.validateArray(this.instanceIds);
    }
    if(Array.isArray(this.instanceList)) {
      $dara.Model.validateArray(this.instanceList);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

