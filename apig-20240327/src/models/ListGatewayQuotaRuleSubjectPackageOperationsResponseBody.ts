// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListGatewayQuotaRuleSubjectPackageOperationsResponseBodyDataItems extends $dara.Model {
  /**
   * @remarks
   * The configured quota of the add-on package after the operation, in credits. This value includes the used quota.
   * 
   * @example
   * 50
   */
  afterQuota?: string;
  /**
   * @remarks
   * The configured quota of the add-on package before the operation, in credits.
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
   * The operation record ID. Idempotent retries return the same ID.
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
   * The operation type. RECHARGE indicates a top-up. RESET indicates a reset.
   * 
   * @example
   * RECHARGE
   */
  operationType?: string;
  /**
   * @remarks
   * The ID of the operator. The caller UID is returned for Alibaba Cloud accounts and RAM users. The role ID is returned for STS calls.
   * 
   * @example
   * 1000000000000000
   */
  operator?: string;
  /**
   * @remarks
   * The cycle type to which the operation belongs.
   * 
   * @example
   * day
   */
  periodType?: string;
  /**
   * @remarks
   * The cycle type before the reset. This parameter is returned only when the operation type is RESET.
   * 
   * @example
   * day
   */
  previousPeriodType?: string;
  /**
   * @remarks
   * The end time of the cycle before the reset. The value is a UNIX timestamp in seconds. This parameter is returned only when the operation type is RESET.
   * 
   * @example
   * 1797350400
   */
  previousWindowEnd?: number;
  /**
   * @remarks
   * The start time of the cycle before the reset. The value is a UNIX timestamp in seconds. This parameter is returned only when the operation type is RESET.
   * 
   * @example
   * 1797264000
   */
  previousWindowStart?: number;
  /**
   * @remarks
   * The top-up remark.
   * 
   * @example
   * Temporary test quota increase
   */
  remark?: string;
  /**
   * @remarks
   * The reset source. MANUAL_RESET indicates a manual reset. ENABLE_CLEAR_HISTORY indicates that historical usage is cleared upon enabling. This parameter is returned only when the operation type is RESET.
   * 
   * @example
   * MANUAL_RESET
   */
  resetReason?: string;
  /**
   * @remarks
   * The delivery status. Pending indicates that the operation is to be delivered. Unknown indicates that the result is to be verified. Effective indicates that the operation is delivered and confirmed. ExpiredBeforeApply indicates that the operation expired before taking effect.
   * 
   * @example
   * Effective
   */
  status?: string;
  /**
   * @remarks
   * The end time of the cycle to which the operation belongs. The value is a UNIX timestamp in seconds. After the cycle is reset, the original record still returns the original cycle.
   * 
   * @example
   * 1797350400
   */
  windowEnd?: number;
  /**
   * @remarks
   * The start time of the cycle to which the operation belongs. The value is a UNIX timestamp in seconds.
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

export class ListGatewayQuotaRuleSubjectPackageOperationsResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The operation records on the current page.
   */
  items?: ListGatewayQuotaRuleSubjectPackageOperationsResponseBodyDataItems[];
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
   * The number of entries per page.
   * 
   * @example
   * 10
   */
  pageSize?: number;
  /**
   * @remarks
   * The total number of operation records for the current package.
   * 
   * @example
   * 2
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
      items: { 'type': 'array', 'itemType': ListGatewayQuotaRuleSubjectPackageOperationsResponseBodyDataItems },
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

export class ListGatewayQuotaRuleSubjectPackageOperationsResponseBody extends $dara.Model {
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
   * The paginated results of add-on package operation records.
   */
  data?: ListGatewayQuotaRuleSubjectPackageOperationsResponseBodyData;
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
      data: ListGatewayQuotaRuleSubjectPackageOperationsResponseBodyData,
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

