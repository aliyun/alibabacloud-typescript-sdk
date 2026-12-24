// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DeleteInterceptionRuleRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the cluster to query.
   * > You can call the [DescribeGroupedContainerInstances](~~DescribeGroupedContainerInstances~~) operation to obtain this parameter.
   * 
   * This parameter is required.
   * 
   * @example
   * cdf629147cc3747d292a3f587xxxxxxxx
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
   * The IDs of the rules to delete.
   */
  ruleIds?: number[];
  static names(): { [key: string]: string } {
    return {
      clusterId: 'ClusterId',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
      ruleIds: 'RuleIds',
    };
  }

  static types(): { [key: string]: any } {
    return {
      clusterId: 'string',
      resourceDirectoryAccountId: 'number',
      ruleIds: { 'type': 'array', 'itemType': 'number' },
    };
  }

  validate() {
    if(Array.isArray(this.ruleIds)) {
      $dara.Model.validateArray(this.ruleIds);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

