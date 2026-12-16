// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class QueryUserCreditUsageResponseBodyResultRecords extends $dara.Model {
  /**
   * @remarks
   * The current consumption progress, represented as a decimal ratio without a cap. If a limit exists, the value is the used credit divided by the limit, rounded to four decimal places. If there is no limit, the value is null. If the account is locked, the value is 0.
   * 
   * @example
   * 11
   */
  consumeProgress?: number;
  /**
   * @remarks
   * The current effective credit consumption limit for the user. Valid values:
   * 
   * - null: No limit.
   * - 0: Locked (consumption is prohibited).
   * - Greater than 0: The specific limit value.
   * 
   * @example
   * 100
   */
  creditLimit?: number;
  /**
   * @remarks
   * The username, which is the nickname of the organization member.
   * 
   * @example
   * test
   */
  nick?: string;
  /**
   * @remarks
   * The remaining available credit within the current usage cycle. If there is no limit, the value is null.
   * 
   * @example
   * 11
   */
  remainingCredit?: number;
  /**
   * @remarks
   * The credit actually consumed within the current usage cycle.
   * 
   * @example
   * 11
   */
  usedCredit?: number;
  /**
   * @remarks
   * The Quick BI user ID.
   * 
   * @example
   * asdasf
   */
  userId?: string;
  /**
   * @remarks
   * The user account name.
   * 
   * @example
   * test
   */
  yunAccount?: string;
  static names(): { [key: string]: string } {
    return {
      consumeProgress: 'ConsumeProgress',
      creditLimit: 'CreditLimit',
      nick: 'Nick',
      remainingCredit: 'RemainingCredit',
      usedCredit: 'UsedCredit',
      userId: 'UserId',
      yunAccount: 'YunAccount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      consumeProgress: 'number',
      creditLimit: 'number',
      nick: 'string',
      remainingCredit: 'number',
      usedCredit: 'number',
      userId: 'string',
      yunAccount: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class QueryUserCreditUsageResponseBodyResult extends $dara.Model {
  /**
   * @remarks
   * Indicates whether more pages exist.
   * 
   * @example
   * true
   */
  hasMore?: boolean;
  /**
   * @remarks
   * The current page number.
   * 
   * @example
   * 1
   */
  pageNum?: number;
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
   * The list of credit usage details for members on the current page.
   * 
   * @example
   * []
   */
  records?: QueryUserCreditUsageResponseBodyResultRecords[];
  /**
   * @remarks
   * The total number of members that meet the filter conditions. If no valid credit cycle pool exists, 0 is returned.
   * 
   * @example
   * 492
   */
  total?: number;
  static names(): { [key: string]: string } {
    return {
      hasMore: 'HasMore',
      pageNum: 'PageNum',
      pageSize: 'PageSize',
      records: 'Records',
      total: 'Total',
    };
  }

  static types(): { [key: string]: any } {
    return {
      hasMore: 'boolean',
      pageNum: 'number',
      pageSize: 'number',
      records: { 'type': 'array', 'itemType': QueryUserCreditUsageResponseBodyResultRecords },
      total: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.records)) {
      $dara.Model.validateArray(this.records);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class QueryUserCreditUsageResponseBody extends $dara.Model {
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * DC4E1E63-B337-44F8-8C22-6F00DF67E2C3
   */
  requestId?: string;
  /**
   * @remarks
   * The actual result returned by the service.
   * 
   * @example
   * {}
   */
  result?: QueryUserCreditUsageResponseBodyResult;
  /**
   * @remarks
   * Indicates whether the request is successful. Valid values:
   * 
   * - true: The request is successful.
   * - false: The request fails.
   * 
   * @example
   * true
   */
  success?: boolean;
  static names(): { [key: string]: string } {
    return {
      requestId: 'RequestId',
      result: 'Result',
      success: 'Success',
    };
  }

  static types(): { [key: string]: any } {
    return {
      requestId: 'string',
      result: QueryUserCreditUsageResponseBodyResult,
      success: 'boolean',
    };
  }

  validate() {
    if(this.result && typeof (this.result as any).validate === 'function') {
      (this.result as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

