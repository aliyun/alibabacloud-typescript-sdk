// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateCheckPolicyRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the associated parent policy.
   *       
   * (The dependency hierarchy from lowest to highest is section > requirement > standard.)
   * 
   * @example
   * 123
   */
  dependentPolicyId?: number;
  /**
   * @remarks
   * The name of the custom policy.
   * 
   * This parameter is required.
   * 
   * @example
   * TestPolicyName
   */
  policyShowName?: string;
  /**
   * @remarks
   * The policy classification type of the custom check item rule. Valid values:
   * - **STANDARD**: Adds a standard.
   * - **REQUIREMENT**: Adds a requirement.
   * - **SECTION**: Adds a section.
   * 
   * This parameter is required.
   * 
   * @example
   * STANDARD
   */
  policyType?: string;
  /**
   * @remarks
   * The ID of the member accounts in the resource folder (Alibaba Cloud account).
   * > You can invoke the [DescribeMonitorAccounts](~~DescribeMonitorAccounts~~) operation to retrieve this parameter.
   * 
   * @example
   * 127608589417****
   */
  resourceDirectoryAccountId?: number;
  /**
   * @remarks
   * The name of the associated policy category. This parameter is required when PolicyType is set to STANDARD. Valid values:
   * - **AISPM**: AI configuration management (AISPM).
   * - **IDENTITY_PERMISSION**: Identity and permission management (CIEM).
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
      policyShowName: 'PolicyShowName',
      policyType: 'PolicyType',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
      type: 'Type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      dependentPolicyId: 'number',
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

