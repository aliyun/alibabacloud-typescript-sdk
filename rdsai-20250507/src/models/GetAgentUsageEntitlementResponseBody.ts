// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetAgentUsageEntitlementResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The deducted free quota for the current month, in credits.
   * 
   * @example
   * 162.4
   */
  deductedCredits?: string;
  /**
   * @remarks
   * The list of available pay-as-you-go instance IDs.
   */
  instanceIds?: string[];
  /**
   * @remarks
   * The month to which the free quota belongs, in the YYYY-MM format.
   * 
   * @example
   * 2026-12
   */
  period?: string;
  /**
   * @remarks
   * The version of the active subscription plan. For example, PRO indicates the Professional Edition.
   * 
   * @example
   * PRO
   */
  plan?: string;
  /**
   * @remarks
   * Indicates whether available pay-as-you-go instances exist.
   */
  postpayAvailable?: boolean;
  /**
   * @remarks
   * The remaining available free quota for the current month, in credits.
   * 
   * @example
   * 837.6
   */
  remainingCredits?: string;
  /**
   * @remarks
   * The next reset date for the free quota, in the YYYY-MM-DD format, calculated based on the specified time zone.
   * 
   * @example
   * 2027-01-01
   */
  resetDate?: string;
  /**
   * @remarks
   * The time zone used to calculate the free quota cycle.
   * 
   * @example
   * Asia/Shanghai
   */
  timezone?: string;
  /**
   * @remarks
   * The maximum free quota for the current month, in credits.
   * 
   * @example
   * 1000.0
   */
  totalCredits?: string;
  static names(): { [key: string]: string } {
    return {
      deductedCredits: 'DeductedCredits',
      instanceIds: 'InstanceIds',
      period: 'Period',
      plan: 'Plan',
      postpayAvailable: 'PostpayAvailable',
      remainingCredits: 'RemainingCredits',
      resetDate: 'ResetDate',
      timezone: 'Timezone',
      totalCredits: 'TotalCredits',
    };
  }

  static types(): { [key: string]: any } {
    return {
      deductedCredits: 'string',
      instanceIds: { 'type': 'array', 'itemType': 'string' },
      period: 'string',
      plan: 'string',
      postpayAvailable: 'boolean',
      remainingCredits: 'string',
      resetDate: 'string',
      timezone: 'string',
      totalCredits: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.instanceIds)) {
      $dara.Model.validateArray(this.instanceIds);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetAgentUsageEntitlementResponseBody extends $dara.Model {
  /**
   * @remarks
   * The active subscription plan version if a subscription is active. Otherwise, the free quota and available pay-as-you-go instances for the current month, with credits returned as a string with one decimal place.
   */
  data?: GetAgentUsageEntitlementResponseBodyData;
  /**
   * @remarks
   * The unique identifier of the request.
   * 
   * @example
   * 20B57C06-AB61-4A87-9F43-D3AD4399319F
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      data: 'Data',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      data: GetAgentUsageEntitlementResponseBodyData,
      requestId: 'string',
    };
  }

  validate() {
    if(this.data && typeof (this.data as any).validate === 'function') {
      (this.data as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

