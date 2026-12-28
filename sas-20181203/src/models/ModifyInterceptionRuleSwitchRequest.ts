// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ModifyInterceptionRuleSwitchRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the cluster to modify.
   * > You can call the [DescribeGroupedContainerInstances](~~DescribeGroupedContainerInstances~~) operation to obtain this parameter.
   * 
   * This parameter is required. If it is not provided, the service returns HTTP 400, error code -101, and the error message illegal parameter, param is clusterId.
   * 
   * @example
   * ce5c29aba99694ade9ba85dc620b4****
   */
  clusterId?: string;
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
   * The IDs of the rules to manage. Separate multiple IDs with commas (,).
   * > You can call the [ListInterceptionRulePage](~~ListInterceptionRulePage~~) operation to obtain this parameter.
   * 
   * @example
   * 403287
   */
  ruleIds?: string;
  /**
   * @remarks
   * The switch status of the rule. Valid values:
   * 
   * - **1**: Enabled.
   * - **0**: Disabled.
   * 
   * @example
   * 1
   */
  ruleSwitch?: number;
  static names(): { [key: string]: string } {
    return {
      clusterId: 'ClusterId',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
      ruleIds: 'RuleIds',
      ruleSwitch: 'RuleSwitch',
    };
  }

  static types(): { [key: string]: any } {
    return {
      clusterId: 'string',
      resourceDirectoryAccountId: 'number',
      ruleIds: 'string',
      ruleSwitch: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

