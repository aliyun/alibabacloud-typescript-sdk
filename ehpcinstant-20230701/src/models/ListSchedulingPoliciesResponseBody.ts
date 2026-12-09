// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListSchedulingPoliciesResponseBodySchedulingPolicies extends $dara.Model {
  /**
   * @remarks
   * The creation time.
   * 
   * @example
   * 2026-06-03 18:27:16
   */
  createTime?: string;
  /**
   * @remarks
   * The name of the scheduling policy.
   * 
   * @example
   * policy1
   */
  name?: string;
  /**
   * @remarks
   * The ID of the scheduling policy.
   * 
   * @example
   * policy-xxxx
   */
  schedulingPolicyId?: string;
  static names(): { [key: string]: string } {
    return {
      createTime: 'CreateTime',
      name: 'Name',
      schedulingPolicyId: 'SchedulingPolicyId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      createTime: 'string',
      name: 'string',
      schedulingPolicyId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListSchedulingPoliciesResponseBody extends $dara.Model {
  /**
   * @remarks
   * The current page number.
   * 
   * @example
   * 1
   */
  pageNumber?: number;
  /**
   * @remarks
   * The page size.
   * 
   * @example
   * 20
   */
  pageSize?: number;
  /**
   * @remarks
   * Id of the request
   * 
   * @example
   * 04F0F334-1335-436C-A1D7-6C044FE7****
   */
  requestId?: string;
  /**
   * @remarks
   * The list of scheduling policies.
   */
  schedulingPolicies?: ListSchedulingPoliciesResponseBodySchedulingPolicies[];
  /**
   * @remarks
   * The total number of entries that meet the request conditions. This parameter is optional and is not returned by default.
   * 
   * @example
   * 40
   */
  totalCount?: number;
  static names(): { [key: string]: string } {
    return {
      pageNumber: 'PageNumber',
      pageSize: 'PageSize',
      requestId: 'RequestId',
      schedulingPolicies: 'SchedulingPolicies',
      totalCount: 'TotalCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      pageNumber: 'number',
      pageSize: 'number',
      requestId: 'string',
      schedulingPolicies: { 'type': 'array', 'itemType': ListSchedulingPoliciesResponseBodySchedulingPolicies },
      totalCount: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.schedulingPolicies)) {
      $dara.Model.validateArray(this.schedulingPolicies);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

