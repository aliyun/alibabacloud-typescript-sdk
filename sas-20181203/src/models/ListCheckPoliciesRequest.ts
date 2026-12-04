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
   * The ID of the associated parent policy.
   * The dependency hierarchy from lowest to highest is section > requirement > standard.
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
   * The number of check item entries displayed per page during paging in a paged query. Default value: **50**, which indicates that 50 check item entries are displayed per page.
   * 
   * @example
   * 20
   */
  pageSize?: number;
  /**
   * @remarks
   * The ID of the added classification setting.
   * 
   * @example
   * 1000000000001
   */
  policyId?: number;
  /**
   * @remarks
   * The name of the added classification setting.
   * 
   * @example
   * testPolicyName
   */
  policyShowName?: string;
  /**
   * @remarks
   * The policy type of the custom check item rule. Valid values:
   * - **STANDARD**: standard.
   * - **REQUIREMENT**: requirement.
   * - **SECTION**: section.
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
   * > You can invoke the [DescribeMonitorAccounts](~~DescribeMonitorAccounts~~) operation to obtain the value of this parameter.
   * 
   * @example
   * 127608589417****
   */
  resourceDirectoryAccountId?: number;
  /**
   * @remarks
   * The name of the associated policy category. This parameter is required when PolicyType is set to STANDARD. Valid values:
   * - **AISPM**: AI security posture management (AI-SPM).
   * - **IDENTITY_PERMISSION**: identity and permission management (CIEM).
   * - **RISK**: security risk.
   * - **COMPLIANCE**: compliance risk.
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

