// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class RechargeGatewayQuotaRuleSubjectPackageResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The configured quota of the supplemental package after the operation, in credits. This value includes the used quota.
   * 
   * @example
   * 50
   */
  afterQuota?: string;
  /**
   * @remarks
   * The configured quota of the supplemental package before the operation, in credits.
   * 
   * @example
   * 30
   */
  beforeQuota?: string;
  /**
   * @remarks
   * The number of credits added in this operation. The value is 0 for a reset.
   * 
   * @example
   * 20
   */
  delta?: string;
  /**
   * @remarks
   * The ID of the operation record. Idempotent retries return the same ID.
   * 
   * @example
   * 123456
   */
  operationId?: string;
  /**
   * @remarks
   * The time when the operation was accepted. The value is a UNIX timestamp in seconds.
   * 
   * @example
   * 1797314400
   */
  operationTime?: number;
  /**
   * @remarks
   * The operation type. RECHARGE indicates a recharge. RESET indicates a reset.
   * 
   * @example
   * RECHARGE
   */
  operationType?: string;
  /**
   * @remarks
   * The ID of the operator. For Alibaba Cloud accounts and RAM users, the caller UID is returned. For STS calls, the role ID is returned.
   * 
   * @example
   * 1000000000000000
   */
  operator?: string;
  /**
   * @remarks
   * The period type to which this operation belongs.
   * 
   * @example
   * day
   */
  periodType?: string;
  /**
   * @remarks
   * The period type before the reset. This field is related to resets and is not returned for normal recharges.
   * 
   * @example
   * day
   */
  previousPeriodType?: string;
  /**
   * @remarks
   * The end time of the period before the reset. The value is a UNIX timestamp in seconds. This field is related to resets and is not returned for normal recharges.
   * 
   * @example
   * 1797350400
   */
  previousWindowEnd?: number;
  /**
   * @remarks
   * The start time of the period before the reset. The value is a UNIX timestamp in seconds. This field is related to resets and is not returned for normal recharges.
   * 
   * @example
   * 1797264000
   */
  previousWindowStart?: number;
  /**
   * @remarks
   * The remark for this recharge. The remark can be up to 100 characters in length.
   * 
   * @example
   * Temporarily increase test quota
   */
  remark?: string;
  /**
   * @remarks
   * The source of the reset. MANUAL_RESET indicates a manual reset. ENABLE_CLEAR_HISTORY indicates that historical usage is cleared upon enabling. This field is related to resets and is not returned for normal recharges.
   * 
   * @example
   * MANUAL_RESET
   */
  resetReason?: string;
  /**
   * @remarks
   * The delivery status. Pending indicates pending delivery. Unknown indicates that the result is pending verification. Effective indicates that the delivery is confirmed. ExpiredBeforeApply indicates that the operation expired before taking effect.
   * 
   * @example
   * Effective
   */
  status?: string;
  /**
   * @remarks
   * The end time of the period to which the operation belongs. The value is a UNIX timestamp in seconds. After a reset changes the period, the original record still returns the original period.
   * 
   * @example
   * 1797350400
   */
  windowEnd?: number;
  /**
   * @remarks
   * The start time of the period to which the operation belongs. The value is a UNIX timestamp in seconds.
   * 
   * @example
   * 1797264000
   */
  windowStart?: number;
  static names(): { [key: string]: string } {
    return {
      afterQuota: 'afterQuota',
      beforeQuota: 'beforeQuota',
      delta: 'delta',
      operationId: 'operationId',
      operationTime: 'operationTime',
      operationType: 'operationType',
      operator: 'operator',
      periodType: 'periodType',
      previousPeriodType: 'previousPeriodType',
      previousWindowEnd: 'previousWindowEnd',
      previousWindowStart: 'previousWindowStart',
      remark: 'remark',
      resetReason: 'resetReason',
      status: 'status',
      windowEnd: 'windowEnd',
      windowStart: 'windowStart',
    };
  }

  static types(): { [key: string]: any } {
    return {
      afterQuota: 'string',
      beforeQuota: 'string',
      delta: 'string',
      operationId: 'string',
      operationTime: 'number',
      operationType: 'string',
      operator: 'string',
      periodType: 'string',
      previousPeriodType: 'string',
      previousWindowEnd: 'number',
      previousWindowStart: 'number',
      remark: 'string',
      resetReason: 'string',
      status: 'string',
      windowEnd: 'number',
      windowStart: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class RechargeGatewayQuotaRuleSubjectPackageResponseBody extends $dara.Model {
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
   * The recharge operation record.
   */
  data?: RechargeGatewayQuotaRuleSubjectPackageResponseBodyData;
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
   * B1E6DA5D-B4CC-57B2-A4D5-8E0900000000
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
      data: RechargeGatewayQuotaRuleSubjectPackageResponseBodyData,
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

