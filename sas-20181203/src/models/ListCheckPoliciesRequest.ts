// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListCheckPoliciesRequest extends $dara.Model {
  /**
   * @remarks
   * The types of policies to query. By default, both custom and system predefined policies are queried.
   */
  checkTypes?: string[];
  /**
   * @remarks
   * The page number of the page to return. Pages start from page **1**. Default value: **1**.
   * 
   * @example
   * 1
   */
  currentPage?: number;
  /**
   * @remarks
   * The ID of the associated parent policy. The dependency hierarchy from lowest to highest is section, requirement, and standard.
   * 
   * @example
   * 1000000000002
   */
  dependentPolicyId?: number;
  /**
   * @remarks
   * The language of the request and response. Default value: **zh**. Valid values:
   * - **zh**: Chinese.
   * - **en**: English.
   * 
   * @example
   * zh
   */
  lang?: string;
  /**
   * @remarks
   * The number of check item entries to return per page in a paging query. Default value: **50**.
   * 
   * @example
   * 20
   */
  pageSize?: number;
  /**
   * @remarks
   * The ID of the classification setting.
   * 
   * @example
   * 1000000000001
   */
  policyId?: number;
  /**
   * @remarks
   * The name of the classification setting.
   * 
   * @example
   * testPolicyName
   */
  policyShowName?: string;
  /**
   * @remarks
   * The policy type of the custom check item rule. Valid values:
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
  resourceDirectoryAccountId?: number;
  /**
   * @remarks
   * The name of the associated policy category. This parameter is required when PolicyType is set to STANDARD. Valid values:
   * - **AISPM**: AI configuration management (AI-SPM).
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
      checkTypes: 'CheckTypes',
      currentPage: 'CurrentPage',
      dependentPolicyId: 'DependentPolicyId',
      lang: 'Lang',
      pageSize: 'PageSize',
      policyId: 'PolicyId',
      policyShowName: 'PolicyShowName',
      policyType: 'PolicyType',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
      type: 'Type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      checkTypes: { 'type': 'array', 'itemType': 'string' },
      currentPage: 'number',
      dependentPolicyId: 'number',
      lang: 'string',
      pageSize: 'number',
      policyId: 'number',
      policyShowName: 'string',
      policyType: 'string',
      resourceDirectoryAccountId: 'number',
      type: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.checkTypes)) {
      $dara.Model.validateArray(this.checkTypes);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

