// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class BatchUpdateMaliciousFileWhitelistConfigRequestConfigList extends $dara.Model {
  /**
   * @remarks
   * The ID of the whitelist rule for sensitive file alerts in agentless detection. This parameter is optional. If you do not specify this parameter, a new rule is created. You can call the [ListMaliciousFileWhitelistConfigs](~~ListMaliciousFileWhitelistConfigs~~) operation to obtain the ID of the whitelist rule for sensitive files.
   * 
   * @example
   * 1
   */
  configId?: number;
  /**
   * @remarks
   * The alerting name. Valid values:
   * - **ALL**: All Alarm Metrics.
   * 
   * @example
   * ALL
   */
  eventName?: string;
  /**
   * @remarks
   * The field used for whitelist determination in sensitive file alerts.
   * 
   * @example
   * fileMd5
   */
  field?: string;
  /**
   * @remarks
   * The expected field value to be whitelisted.
   * 
   * @example
   * b2cf9747ee49d8d9b105cf16e078cc16
   */
  fieldValue?: string;
  /**
   * @remarks
   * The operator used for rule determination. Valid values:
   * - strEqual: String equality.
   * 
   * @example
   * strEqual
   */
  operator?: string;
  /**
   * @remarks
   * The business source. Valid values:
   * - agentless: Agentless detection.
   * 
   * @example
   * agentless
   */
  source?: string;
  /**
   * @remarks
   * The type of the target to which the rule applies. Valid values:
   * - ALL: All assets.
   * - SELECTION_KEY: Assets selected by using the asset selection component.
   * 
   * @example
   * ALL
   */
  targetType?: string;
  /**
   * @remarks
   * The target scope to which the rule applies. Valid values:
   * - ALL: All assets.
   * - Other values: The key of the asset scope selected by using the asset selection component.
   * 
   * @example
   * ALL
   */
  targetValue?: string;
  static names(): { [key: string]: string } {
    return {
      configId: 'ConfigId',
      eventName: 'EventName',
      field: 'Field',
      fieldValue: 'FieldValue',
      operator: 'Operator',
      source: 'Source',
      targetType: 'TargetType',
      targetValue: 'TargetValue',
    };
  }

  static types(): { [key: string]: any } {
    return {
      configId: 'number',
      eventName: 'string',
      field: 'string',
      fieldValue: 'string',
      operator: 'string',
      source: 'string',
      targetType: 'string',
      targetValue: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class BatchUpdateMaliciousFileWhitelistConfigRequest extends $dara.Model {
  /**
   * @remarks
   * The list of whitelist rules for sensitive file alerts in agentless detection.
   */
  configList?: BatchUpdateMaliciousFileWhitelistConfigRequestConfigList[];
  /**
   * @remarks
   * The ID of the member accounts in the resource folder (Alibaba Cloud account).
   * > You can invoke the [DescribeMonitorAccounts](~~DescribeMonitorAccounts~~) operation to obtain the value of this parameter.
   * 
   * @example
   * 127608589417****
   */
  resourceDirectoryAccountId?: number;
  static names(): { [key: string]: string } {
    return {
      configList: 'ConfigList',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      configList: { 'type': 'array', 'itemType': BatchUpdateMaliciousFileWhitelistConfigRequestConfigList },
      resourceDirectoryAccountId: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.configList)) {
      $dara.Model.validateArray(this.configList);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

