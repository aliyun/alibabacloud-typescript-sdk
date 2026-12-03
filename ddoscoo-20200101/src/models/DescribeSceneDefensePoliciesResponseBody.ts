// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeSceneDefensePoliciesResponseBodyPoliciesRuntimePolicies extends $dara.Model {
  /**
   * @remarks
   * The protection rules when the policy takes effect.
   * 
   * If **PolicyType** is set to **1**, the value is **{"cc_rule_enable": false }**, which indicates that frequency control is disabled.
   * 
   * If **PolicyType** is set to **2**, the value is **{"ai_rule_enable": 0}**, which indicates that AI-based intelligent protection is disabled.
   * 
   * @example
   * {"cc_rule_enable": false }
   */
  newValue?: string;
  /**
   * @remarks
   * The type of protection feature change triggered when the policy takes effect. Valid values:
   * - **1**: Frequency control feature change.
   * - **2**: AI-based intelligent protection feature change.
   * 
   * @example
   * 1
   */
  policyType?: number;
  /**
   * @remarks
   * The runtime status of the policy. Valid values:
   * - **0**: Not delivered or the policy was restored successfully.
   * - **1**: Taking effect.
   * - **2**: Restoring.
   * - **3**: The policy took effect successfully.
   * - **4**: The policy failed to take effect.
   * - **5**: The policy restoration failed.
   * - **6**: The configuration of the object corresponding to the policy does not exist. The object may have been deleted.
   * 
   * @example
   * 3
   */
  status?: number;
  /**
   * @remarks
   * The protection rules before the policy takes effect.
   * 
   * If **PolicyType** is set to **1**, the value is **{"cc_rule_enable": true}**, which indicates that frequency control is enabled.
   * 
   * If **PolicyType** is set to **2**, the value is **{"ai_rule_enable": 1}**, which indicates that AI-based intelligent protection is enabled.
   * 
   * @example
   * {"cc_rule_enable": true}
   */
  oldValue?: string;
  static names(): { [key: string]: string } {
    return {
      newValue: 'NewValue',
      policyType: 'PolicyType',
      status: 'Status',
      oldValue: 'oldValue',
    };
  }

  static types(): { [key: string]: any } {
    return {
      newValue: 'string',
      policyType: 'number',
      status: 'number',
      oldValue: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeSceneDefensePoliciesResponseBodyPolicies extends $dara.Model {
  /**
   * @remarks
   * The execution status of the policy. Valid values:
   * - **1**: Not executed or execution completed.
   * - **0**: Executing.
   * - **-1**: Execution failed.
   * 
   * @example
   * 1
   */
  done?: number;
  /**
   * @remarks
   * The time when the policy stops taking effect. The value is a UNIX timestamp in milliseconds.
   * 
   * @example
   * 1586016000000
   */
  endTime?: number;
  /**
   * @remarks
   * The policy name.
   * 
   * @example
   * testpolicy
   */
  name?: string;
  /**
   * @remarks
   * The number of protected objects for the policy.
   * 
   * @example
   * 1
   */
  objectCount?: number;
  /**
   * @remarks
   * The ID of the policy.
   * 
   * @example
   * 321a-fd31-df51-****
   */
  policyId?: string;
  /**
   * @remarks
   * The runtime rules of the policy.
   */
  runtimePolicies?: DescribeSceneDefensePoliciesResponseBodyPoliciesRuntimePolicies[];
  /**
   * @remarks
   * The time when the policy starts taking effect. The value is a UNIX timestamp in milliseconds.
   * 
   * @example
   * 1585670400000
   */
  startTime?: number;
  /**
   * @remarks
   * The effective status of the policy. Valid values:
   * - **0**: Disabled.
   * - **1**: Pending to take effect.
   * - **2**: In effect.
   * - **3**: Expired.
   * 
   * @example
   * 1
   */
  status?: number;
  /**
   * @remarks
   * The template type used by the policy. Valid values:
   * - **promotion**: Important Activity template.
   * - **bypass**: Full forwarding template.
   * 
   * @example
   * promotion
   */
  template?: string;
  static names(): { [key: string]: string } {
    return {
      done: 'Done',
      endTime: 'EndTime',
      name: 'Name',
      objectCount: 'ObjectCount',
      policyId: 'PolicyId',
      runtimePolicies: 'RuntimePolicies',
      startTime: 'StartTime',
      status: 'Status',
      template: 'Template',
    };
  }

  static types(): { [key: string]: any } {
    return {
      done: 'number',
      endTime: 'number',
      name: 'string',
      objectCount: 'number',
      policyId: 'string',
      runtimePolicies: { 'type': 'array', 'itemType': DescribeSceneDefensePoliciesResponseBodyPoliciesRuntimePolicies },
      startTime: 'number',
      status: 'number',
      template: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.runtimePolicies)) {
      $dara.Model.validateArray(this.runtimePolicies);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeSceneDefensePoliciesResponseBody extends $dara.Model {
  /**
   * @remarks
   * The detailed configurations of the scenario-specific policies.
   */
  policies?: DescribeSceneDefensePoliciesResponseBodyPolicies[];
  /**
   * @remarks
   * The ID of the request.
   * 
   * @example
   * F65DF043-E0EB-4796-9467-23DDCDF92C1D
   */
  requestId?: string;
  /**
   * @remarks
   * Indicates whether the request was successful. Valid values:
   * - **true**: The call was successful.
   * - **false**: The call failed.
   * 
   * @example
   * true
   */
  success?: boolean;
  static names(): { [key: string]: string } {
    return {
      policies: 'Policies',
      requestId: 'RequestId',
      success: 'Success',
    };
  }

  static types(): { [key: string]: any } {
    return {
      policies: { 'type': 'array', 'itemType': DescribeSceneDefensePoliciesResponseBodyPolicies },
      requestId: 'string',
      success: 'boolean',
    };
  }

  validate() {
    if(Array.isArray(this.policies)) {
      $dara.Model.validateArray(this.policies);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

