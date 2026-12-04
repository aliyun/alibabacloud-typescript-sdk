// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class RemoveCheckResultWhiteListRequest extends $dara.Model {
  /**
   * @remarks
   * **[Deprecated]**
   * 
   * @example
   * Deprecated
   */
  checkGroupId?: string;
  /**
   * @remarks
   * The list of check item IDs.
   */
  checkIds?: number[];
  /**
   * @remarks
   * The instance ID set of the cloud service instances to be authenticated.
   */
  instanceIds?: string[];
  /**
   * @remarks
   * The ID of the member accounts (Alibaba Cloud account) in the resource folder.
   * > You can invoke the [DescribeMonitorAccounts](~~DescribeMonitorAccounts~~) operation to obtain this parameter.
   * 
   * @example
   * 127608589417****
   */
  resourceDirectoryAccountId?: number;
  /**
   * @remarks
   * The ID of the whitelist rule.
   * > You can call the [ListCheckResult](~~ListCheckResult~~) operation to obtain the whitelist rule ID.
   * 
   * @example
   * 22
   */
  ruleId?: number;
  /**
   * @remarks
   * **[Deprecated]**
   * 
   * @example
   * Deprecated
   */
  type?: string;
  static names(): { [key: string]: string } {
    return {
      checkGroupId: 'CheckGroupId',
      checkIds: 'CheckIds',
      instanceIds: 'InstanceIds',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
      ruleId: 'RuleId',
      type: 'Type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      checkGroupId: 'string',
      checkIds: { 'type': 'array', 'itemType': 'number' },
      instanceIds: { 'type': 'array', 'itemType': 'string' },
      resourceDirectoryAccountId: 'number',
      ruleId: 'number',
      type: 'string',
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

