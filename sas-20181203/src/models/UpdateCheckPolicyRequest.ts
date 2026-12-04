// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateCheckPolicyRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the associated parent policy.
   * 
   * (The dependency hierarchy from lowest to highest is section, requirement, and standard.)
   * 
   * @example
   * 1000000000002
   */
  dependentPolicyId?: number;
  /**
   * @remarks
   * The ID of the custom policy.
   * >You can call the [ListCheckPolicies](~~ListCheckPolicies~~) operation to obtain this parameter.
   * 
   * This parameter is required.
   * 
   * @example
   * 1000000000001
   */
  policyId?: number;
  /**
   * @remarks
   * The name of the custom classification.
   * 
   * @example
   * testPolicyName
   */
  policyShowName?: string;
  /**
   * @remarks
   * The policy classification type of the custom check item rule. Valid values:
   * - **STANDARD**: Standard.
   * - **REQUIREMENT**: Requirement.
   * - **SECTION**: Section.
   * 
   * This parameter is required.
   * 
   * @example
   * STANDARD
   */
  policyType?: string;
  /**
   * @remarks
   * The ID of the resource folder member accounts (Alibaba Cloud account).
   * >You can invoke the [DescribeMonitorAccounts](~~DescribeMonitorAccounts~~) operation to obtain this parameter.
   * 
   * @example
   * 127608589417****
   */
  resourceDirectoryAccountId?: number;
  /**
   * @remarks
   * The name of the associated policy category. This parameter is required when PolicyType is set to STANDARD. Valid values:
   * - **AISPM**: AI configuration management (AISPM).
   * - **RISK**: Security risk.
   * - **COMPLIANCE**: Compliance risk.
   * 
   * @example
   * AISPM
   */
  type?: string;
  static names(): { [key: string]: string } {
    return {
      dependentPolicyId: 'DependentPolicyId',
      policyId: 'PolicyId',
      policyShowName: 'PolicyShowName',
      policyType: 'PolicyType',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
      type: 'Type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      dependentPolicyId: 'number',
      policyId: 'number',
      policyShowName: 'string',
      policyType: 'string',
      resourceDirectoryAccountId: 'number',
      type: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

