// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetGatewayQuotaRuleSubjectUsageResponseBodyDataDetailsItems extends $dara.Model {
  /**
   * @remarks
   * The consumption of cached tokens.
   * 
   * @example
   * 10
   */
  cachedAmount?: number;
  /**
   * @remarks
   * The exact consumption of cached tokens. Decimals are supported in credit scenarios.
   * 
   * @example
   * 10.5
   */
  cachedAmountDecimal?: number;
  /**
   * @remarks
   * The name of the consumer.
   * 
   * @example
   * consumer-a
   */
  consumer?: string;
  /**
   * @remarks
   * The consumption of input tokens.
   * 
   * @example
   * 120
   */
  inputAmount?: number;
  /**
   * @remarks
   * The exact consumption of input tokens. Decimals are supported in credit scenarios.
   * 
   * @example
   * 120.5
   */
  inputAmountDecimal?: number;
  /**
   * @remarks
   * The name of the model.
   * 
   * @example
   * qwen-plus
   */
  model?: string;
  /**
   * @remarks
   * The ID of the executed model card.
   * 
   * @example
   * msc-d00000000000000000000
   */
  modelCardId?: string;
  /**
   * @remarks
   * The ID of the model source during execution. This field is empty for legacy records.
   * 
   * @example
   * ms-d00000000000000000000
   */
  modelSourceId?: string;
  /**
   * @remarks
   * The snapshot of the model source name during execution.
   * 
   * @example
   * Model Studio model source
   */
  modelSourceName?: string;
  /**
   * @remarks
   * The consumption of output tokens.
   * 
   * @example
   * 80
   */
  outputAmount?: number;
  /**
   * @remarks
   * The exact consumption of output tokens. Decimals are supported in credit scenarios.
   * 
   * @example
   * 80.5
   */
  outputAmountDecimal?: number;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * req-123456
   */
  requestId?: string;
  /**
   * @remarks
   * The ID of the executed service.
   * 
   * @example
   * svc-d00000000000000000000
   */
  serviceId?: string;
  /**
   * @remarks
   * The consumption or request time in YYYY-MM-DD format.
   * 
   * @example
   * 2026-06-05
   */
  startTime?: string;
  /**
   * @remarks
   * The total consumption.
   * 
   * @example
   * 210
   */
  usedAmount?: number;
  /**
   * @remarks
   * The exact total consumption. Decimals are supported in credit scenarios.
   * 
   * @example
   * 210.5
   */
  usedAmountDecimal?: number;
  static names(): { [key: string]: string } {
    return {
      cachedAmount: 'cachedAmount',
      cachedAmountDecimal: 'cachedAmountDecimal',
      consumer: 'consumer',
      inputAmount: 'inputAmount',
      inputAmountDecimal: 'inputAmountDecimal',
      model: 'model',
      modelCardId: 'modelCardId',
      modelSourceId: 'modelSourceId',
      modelSourceName: 'modelSourceName',
      outputAmount: 'outputAmount',
      outputAmountDecimal: 'outputAmountDecimal',
      requestId: 'requestId',
      serviceId: 'serviceId',
      startTime: 'startTime',
      usedAmount: 'usedAmount',
      usedAmountDecimal: 'usedAmountDecimal',
    };
  }

  static types(): { [key: string]: any } {
    return {
      cachedAmount: 'number',
      cachedAmountDecimal: 'number',
      consumer: 'string',
      inputAmount: 'number',
      inputAmountDecimal: 'number',
      model: 'string',
      modelCardId: 'string',
      modelSourceId: 'string',
      modelSourceName: 'string',
      outputAmount: 'number',
      outputAmountDecimal: 'number',
      requestId: 'string',
      serviceId: 'string',
      startTime: 'string',
      usedAmount: 'number',
      usedAmountDecimal: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetGatewayQuotaRuleSubjectUsageResponseBodyDataDetails extends $dara.Model {
  /**
   * @remarks
   * The list of usage details.
   * 
   * @example
   * [{"model":"qwen-plus","usedAmount":210}]
   */
  items?: GetGatewayQuotaRuleSubjectUsageResponseBodyDataDetailsItems[];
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
   * The current page size.
   * 
   * @example
   * 10
   */
  pageSize?: number;
  /**
   * @remarks
   * The total number of entries.
   * 
   * @example
   * 100
   */
  totalSize?: number;
  static names(): { [key: string]: string } {
    return {
      items: 'items',
      pageNumber: 'pageNumber',
      pageSize: 'pageSize',
      totalSize: 'totalSize',
    };
  }

  static types(): { [key: string]: any } {
    return {
      items: { 'type': 'array', 'itemType': GetGatewayQuotaRuleSubjectUsageResponseBodyDataDetailsItems },
      pageNumber: 'number',
      pageSize: 'number',
      totalSize: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.items)) {
      $dara.Model.validateArray(this.items);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetGatewayQuotaRuleSubjectUsageResponseBodyDataPeriodCreditBase extends $dara.Model {
  /**
   * @remarks
   * The amount by which the base usage exceeds the base quota, in credits. The value is 0 if there is no overage.
   * 
   * @example
   * 0
   */
  overage?: string;
  /**
   * @remarks
   * The base quota configured for the period rule, in credits, excluding the top-up package quota.
   * 
   * @example
   * 50
   */
  quota?: string;
  /**
   * @remarks
   * The remaining amount of the base quota, in credits. The value is 0 if the quota is exhausted or exceeded.
   * 
   * @example
   * 0
   */
  remaining?: string;
  /**
   * @remarks
   * The actual credit usage covered by the base quota in the current period, including the overage of the base quota.
   * 
   * @example
   * 50
   */
  used?: string;
  static names(): { [key: string]: string } {
    return {
      overage: 'overage',
      quota: 'quota',
      remaining: 'remaining',
      used: 'used',
    };
  }

  static types(): { [key: string]: any } {
    return {
      overage: 'string',
      quota: 'string',
      remaining: 'string',
      used: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetGatewayQuotaRuleSubjectUsageResponseBodyDataPeriodCreditPackageBalance extends $dara.Model {
  /**
   * @remarks
   * The cumulative configured quota of the top-up package that has been accepted, which may include top-ups that have not yet been confirmed and delivered.
   * 
   * @example
   * 70
   */
  configuredQuota?: string;
  /**
   * @remarks
   * The amount by which the top-up package usage exceeds the confirmed quota, in credits. The value is 0 if there is no overage.
   * 
   * @example
   * 0
   */
  overage?: string;
  /**
   * @remarks
   * The confirmed and delivered quota of the top-up package, in credits. When a renewal top-up is pending confirmation, the previously confirmed quota is still displayed. This field may not be returned if the initial top-up or reset has not been confirmed.
   * 
   * @example
   * 50
   */
  quota?: string;
  /**
   * @remarks
   * The remaining quota of the top-up package, in credits. The value is 0 if the quota is exhausted or exceeded.
   * 
   * @example
   * 11.6
   */
  remaining?: string;
  /**
   * @remarks
   * The start time of the top-up package. It is a UNIX timestamp in seconds. It is recorded during the initial top-up, remains unchanged during renewal top-ups, and is updated to the reset time when the period is reset and switched.
   * 
   * @example
   * 1797314400
   */
  startTime?: number;
  /**
   * @remarks
   * The delivery status of the top-up package configuration. Pending indicates to be delivered, Unknown indicates the result is to be verified, and Effective indicates confirmed and delivered.
   * 
   * @example
   * Pending
   */
  status?: string;
  /**
   * @remarks
   * The actual credit usage covered by the top-up package in the current period, including the amount that exceeds the top-up package quota.
   * 
   * @example
   * 38.4
   */
  used?: string;
  static names(): { [key: string]: string } {
    return {
      configuredQuota: 'configuredQuota',
      overage: 'overage',
      quota: 'quota',
      remaining: 'remaining',
      startTime: 'startTime',
      status: 'status',
      used: 'used',
    };
  }

  static types(): { [key: string]: any } {
    return {
      configuredQuota: 'string',
      overage: 'string',
      quota: 'string',
      remaining: 'string',
      startTime: 'number',
      status: 'string',
      used: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetGatewayQuotaRuleSubjectUsageResponseBodyDataPeriodCredit extends $dara.Model {
  /**
   * @remarks
   * The sum of the remaining base quota and the remaining top-up package quota for this rule, in credits. This field is not returned when it cannot be confirmed. A missing value does not indicate 0.
   * 
   * @example
   * 11.6
   */
  available?: string;
  /**
   * @remarks
   * The base quota and its usage for the current period, excluding the usage covered by the top-up package.
   */
  base?: GetGatewayQuotaRuleSubjectUsageResponseBodyDataPeriodCreditBase;
  /**
   * @remarks
   * Indicates whether the current gateway and binding are eligible for a top-up.
   * 
   * @example
   * true
   */
  canRecharge?: boolean;
  /**
   * @remarks
   * The configuration and usage of the top-up package for the current period. This field is not returned when there is no active package.
   */
  packageBalance?: GetGatewayQuotaRuleSubjectUsageResponseBodyDataPeriodCreditPackageBalance;
  /**
   * @remarks
   * Indicates whether the current top-up package has an accepted but unconfirmed top-up operation.
   * 
   * @example
   * false
   */
  pendingRecharge?: boolean;
  /**
   * @remarks
   * The period type. Valid values: day, week, and month.
   * 
   * @example
   * day
   */
  periodType?: string;
  /**
   * @remarks
   * The verification value that identifies the current binding and metering period. Pass this value as is in the top-up request to lock the top-up target.
   * 
   * @example
   * opaque-window-context
   */
  rechargeContext?: string;
  /**
   * @remarks
   * The time zone used by the rule.
   * 
   * @example
   * UTC+8
   */
  timezone?: string;
  /**
   * @remarks
   * The total amount of credits actually consumed in the current period, including the usage covered by the base quota and the top-up package, as well as the overage.
   * 
   * @example
   * 88.4
   */
  totalUsed?: string;
  /**
   * @remarks
   * The usage status. If the usage data is abnormal, such as a format error, Invalid is returned. In this case, available is not returned, and canRecharge is false. This field is not returned when the usage is normal.
   * 
   * @example
   * Invalid
   */
  usageStatus?: string;
  /**
   * @remarks
   * The window alignment method. Valid values: calendar (natural period), epoch (custom period).
   * 
   * @example
   * calendar
   */
  windowAlignment?: string;
  /**
   * @remarks
   * The end time of the metering period. It is a UNIX timestamp in seconds. The top-up package expires at this time.
   * 
   * @example
   * 1797350400
   */
  windowEnd?: number;
  /**
   * @remarks
   * The start time of the metering period. It is a UNIX timestamp in seconds.
   * 
   * @example
   * 1797264000
   */
  windowStart?: number;
  static names(): { [key: string]: string } {
    return {
      available: 'available',
      base: 'base',
      canRecharge: 'canRecharge',
      packageBalance: 'packageBalance',
      pendingRecharge: 'pendingRecharge',
      periodType: 'periodType',
      rechargeContext: 'rechargeContext',
      timezone: 'timezone',
      totalUsed: 'totalUsed',
      usageStatus: 'usageStatus',
      windowAlignment: 'windowAlignment',
      windowEnd: 'windowEnd',
      windowStart: 'windowStart',
    };
  }

  static types(): { [key: string]: any } {
    return {
      available: 'string',
      base: GetGatewayQuotaRuleSubjectUsageResponseBodyDataPeriodCreditBase,
      canRecharge: 'boolean',
      packageBalance: GetGatewayQuotaRuleSubjectUsageResponseBodyDataPeriodCreditPackageBalance,
      pendingRecharge: 'boolean',
      periodType: 'string',
      rechargeContext: 'string',
      timezone: 'string',
      totalUsed: 'string',
      usageStatus: 'string',
      windowAlignment: 'string',
      windowEnd: 'number',
      windowStart: 'number',
    };
  }

  validate() {
    if(this.base && typeof (this.base as any).validate === 'function') {
      (this.base as any).validate();
    }
    if(this.packageBalance && typeof (this.packageBalance as any).validate === 'function') {
      (this.packageBalance as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetGatewayQuotaRuleSubjectUsageResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The total consumption of cached tokens.
   * 
   * @example
   * 20
   */
  cachedAmount?: number;
  /**
   * @remarks
   * The exact total consumption of cached tokens. Decimals are supported in credit scenarios.
   * 
   * @example
   * 20.5
   */
  cachedAmountDecimal?: number;
  /**
   * @remarks
   * The pagination of usage details.
   * 
   * @example
   * {"totalSize":100}
   */
  details?: GetGatewayQuotaRuleSubjectUsageResponseBodyDataDetails;
  /**
   * @remarks
   * The total consumption of input tokens.
   * 
   * @example
   * 300
   */
  inputAmount?: number;
  /**
   * @remarks
   * The exact total consumption of input tokens. Decimals are supported in credit scenarios.
   * 
   * @example
   * 300.5
   */
  inputAmountDecimal?: number;
  /**
   * @remarks
   * The total consumption of output tokens.
   * 
   * @example
   * 180
   */
  outputAmount?: number;
  /**
   * @remarks
   * The exact total consumption of output tokens. Decimals are supported in credit scenarios.
   * 
   * @example
   * 180.5
   */
  outputAmountDecimal?: number;
  /**
   * @remarks
   * Indicates whether the limit is exceeded.
   * 
   * @example
   * false
   */
  overLimit?: boolean;
  /**
   * @remarks
   * The current bound period credit usage and one-time top-up conditions. This field is not returned for token rules.
   */
  periodCredit?: GetGatewayQuotaRuleSubjectUsageResponseBodyDataPeriodCredit;
  /**
   * @remarks
   * The quota dimension. Valid values: token, credit.
   * 
   * @example
   * token
   */
  quotaDimension?: string;
  /**
   * @remarks
   * The subject type. Valid values: consumer, consumer_group.
   * 
   * @example
   * consumer_group
   */
  subjectType?: string;
  /**
   * @remarks
   * The total quota of the subject.
   * 
   * @example
   * 1000
   */
  totalQuota?: number;
  /**
   * @remarks
   * The total used quota of the subject.
   * 
   * @example
   * 500
   */
  usedAmount?: number;
  /**
   * @remarks
   * The exact total used quota of the subject. Decimals are supported in credit scenarios.
   * 
   * @example
   * 500.5
   */
  usedAmountDecimal?: number;
  static names(): { [key: string]: string } {
    return {
      cachedAmount: 'cachedAmount',
      cachedAmountDecimal: 'cachedAmountDecimal',
      details: 'details',
      inputAmount: 'inputAmount',
      inputAmountDecimal: 'inputAmountDecimal',
      outputAmount: 'outputAmount',
      outputAmountDecimal: 'outputAmountDecimal',
      overLimit: 'overLimit',
      periodCredit: 'periodCredit',
      quotaDimension: 'quotaDimension',
      subjectType: 'subjectType',
      totalQuota: 'totalQuota',
      usedAmount: 'usedAmount',
      usedAmountDecimal: 'usedAmountDecimal',
    };
  }

  static types(): { [key: string]: any } {
    return {
      cachedAmount: 'number',
      cachedAmountDecimal: 'number',
      details: GetGatewayQuotaRuleSubjectUsageResponseBodyDataDetails,
      inputAmount: 'number',
      inputAmountDecimal: 'number',
      outputAmount: 'number',
      outputAmountDecimal: 'number',
      overLimit: 'boolean',
      periodCredit: GetGatewayQuotaRuleSubjectUsageResponseBodyDataPeriodCredit,
      quotaDimension: 'string',
      subjectType: 'string',
      totalQuota: 'number',
      usedAmount: 'number',
      usedAmountDecimal: 'number',
    };
  }

  validate() {
    if(this.details && typeof (this.details as any).validate === 'function') {
      (this.details as any).validate();
    }
    if(this.periodCredit && typeof (this.periodCredit as any).validate === 'function') {
      (this.periodCredit as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetGatewayQuotaRuleSubjectUsageResponseBody extends $dara.Model {
  /**
   * @remarks
   * The status code.
   * 
   * @example
   * 200
   */
  code?: string;
  /**
   * @remarks
   * The response data.
   * 
   * @example
   * {"usedAmount":500}
   */
  data?: GetGatewayQuotaRuleSubjectUsageResponseBodyData;
  /**
   * @remarks
   * The response message.
   * 
   * @example
   * success
   */
  message?: string;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * 1234567890
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      code: 'code',
      data: 'data',
      message: 'message',
      requestId: 'requestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'string',
      data: GetGatewayQuotaRuleSubjectUsageResponseBodyData,
      message: 'string',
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

