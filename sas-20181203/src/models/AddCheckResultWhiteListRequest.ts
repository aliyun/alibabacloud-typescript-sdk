// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class AddCheckResultWhiteListRequest extends $dara.Model {
  /**
   * @remarks
   * The IDs of the check items.
   * > Call the [ListCheckResult](~~ListCheckResult~~) operation to obtain this parameter.
   */
  checkIds?: number[];
  /**
   * @remarks
   * The client token that is used to ensure the idempotence of the request. Different requests must use different tokens. The token can contain only ASCII characters and cannot exceed 64 characters in length.
   * 
   * @example
   * 02fb3da4-130e-11e9-8e44-0016e04115b
   */
  clientToken?: string;
  /**
   * @remarks
   * Specifies whether to only precheck the request. A value of true indicates that only the request is checked and no actual operation is performed. A value of false indicates that the request is normally executed. Default value: false.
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
   * The instance IDs of the cloud service instances to be added to the whitelist. Separate multiple instance IDs with commas (,).
   */
  instanceIds?: string[];
  /**
   * @remarks
   * The remark. The maximum size is 65,535 bytes.
   * 
   * @example
   * Sample remark for whitelisting
   */
  remark?: string;
  /**
   * @remarks
   * The ID of the member accounts in the resource folder. The ID is an Alibaba Cloud account ID.
   * > Invoke the [DescribeMonitorAccounts](~~DescribeMonitorAccounts~~) operation to obtain this parameter.
   * 
   * @example
   * 127608589417****
   */
  resourceDirectoryAccountId?: number;
  /**
   * @remarks
   * The rule type. Default value: **WHITE**. Valid values:
   * - **WHITE**: Adds the check items to the whitelist.
   * 
   * @example
   * WHITE
   */
  ruleType?: string;
  static names(): { [key: string]: string } {
    return {
      checkIds: 'CheckIds',
      clientToken: 'ClientToken',
      dryRun: 'DryRun',
      effectEndTime: 'EffectEndTime',
      effectStartTime: 'EffectStartTime',
      effectType: 'EffectType',
      instanceIds: 'InstanceIds',
      remark: 'Remark',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
      ruleType: 'RuleType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      checkIds: { 'type': 'array', 'itemType': 'number' },
      clientToken: 'string',
      dryRun: 'boolean',
      effectEndTime: 'number',
      effectStartTime: 'number',
      effectType: 'string',
      instanceIds: { 'type': 'array', 'itemType': 'string' },
      remark: 'string',
      resourceDirectoryAccountId: 'number',
      ruleType: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.checkIds)) {
      $dara.Model.validateArray(this.checkIds);
    }
    if(Array.isArray(this.instanceIds)) {
      $dara.Model.validateArray(this.instanceIds);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

