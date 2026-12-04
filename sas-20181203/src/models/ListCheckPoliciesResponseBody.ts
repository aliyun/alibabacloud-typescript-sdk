// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListCheckPoliciesResponseBodyPageInfo extends $dara.Model {
  /**
   * @remarks
   * The number of data entries displayed on the current page during paging in a paged query.
   * 
   * @example
   * 20
   */
  count?: string;
  /**
   * @remarks
   * The current page number.
   * 
   * @example
   * 1
   */
  currentPage?: number;
  /**
   * @remarks
   * The maximum number of data entries displayed per page during paging in a paged query.
   * 
   * @example
   * 20
   */
  pageSize?: number;
  /**
   * @remarks
   * The total number of policies returned.
   * 
   * @example
   * 69
   */
  totalCount?: number;
  static names(): { [key: string]: string } {
    return {
      count: 'Count',
      currentPage: 'CurrentPage',
      pageSize: 'PageSize',
      totalCount: 'TotalCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      count: 'string',
      currentPage: 'number',
      pageSize: 'number',
      totalCount: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListCheckPoliciesResponseBodyPolicies extends $dara.Model {
  /**
   * @remarks
   * The source type of the Threat Detection Service check item. Valid values:
   * - **CUSTOM**: user-defined.
   * - **SYSTEM**: predefined by Threat Detection Service.
   * 
   * @example
   * CUSTOM
   */
  checkType?: string;
  /**
   * @remarks
   * The ID of the associated parent policy.
   * The dependency hierarchy from lowest to highest is section > requirement > standard.
   * 
   * @example
   * 100000000002
   */
  dependentPolicyId?: number;
  /**
   * @remarks
   * The ID of the policy.
   * 
   * @example
   * 100000000001
   */
  policyId?: number;
  /**
   * @remarks
   * The name of the custom policy.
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
   * @example
   * STANDARD
   */
  policyType?: string;
  /**
   * @remarks
   * The name of the associated policy category. This parameter is required when PolicyType is set to STANDARD. Valid values:
   * - **AISPM**: AI security posture management (AI-SPM).
   * - **KISPM**: Kubernetes security posture management (KSPM).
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
      checkType: 'CheckType',
      dependentPolicyId: 'DependentPolicyId',
      policyId: 'PolicyId',
      policyShowName: 'PolicyShowName',
      policyType: 'PolicyType',
      type: 'Type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      checkType: 'string',
      dependentPolicyId: 'number',
      policyId: 'number',
      policyShowName: 'string',
      policyType: 'string',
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

export class ListCheckPoliciesResponseBody extends $dara.Model {
  /**
   * @remarks
   * The pagination information of the query result.
   */
  pageInfo?: ListCheckPoliciesResponseBodyPageInfo;
  /**
   * @remarks
   * The list of policies.
   */
  policies?: ListCheckPoliciesResponseBodyPolicies[];
  /**
   * @remarks
   * The ID of the request.
   * 
   * @example
   * ADE57832-9666-511C-9A80-B87DE2E8****
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      pageInfo: 'PageInfo',
      policies: 'Policies',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      pageInfo: ListCheckPoliciesResponseBodyPageInfo,
      policies: { 'type': 'array', 'itemType': ListCheckPoliciesResponseBodyPolicies },
      requestId: 'string',
    };
  }

  validate() {
    if(this.pageInfo && typeof (this.pageInfo as any).validate === 'function') {
      (this.pageInfo as any).validate();
    }
    if(Array.isArray(this.policies)) {
      $dara.Model.validateArray(this.policies);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

