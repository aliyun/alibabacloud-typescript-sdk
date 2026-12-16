// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class SetUserCreditLimitResponseBodyResultFailedList extends $dara.Model {
  /**
   * @remarks
   * The reason for the failure. Examples: the user is not in the organization or has expired, or a system exception occurred. Retry the operation.
   * 
   * @example
   * some ip in cidr has been allocated
   */
  failReason?: string;
  /**
   * @remarks
   * The nickname of the failed user. This value is null if the user record is not found.
   * 
   * @example
   * test
   */
  nick?: string;
  /**
   * @remarks
   * The Quick BI user ID of the failed user.
   * 
   * @example
   * asdasfa
   */
  userId?: string;
  static names(): { [key: string]: string } {
    return {
      failReason: 'FailReason',
      nick: 'Nick',
      userId: 'UserId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      failReason: 'string',
      nick: 'string',
      userId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class SetUserCreditLimitResponseBodyResult extends $dara.Model {
  /**
   * @remarks
   * The list of details for members whose settings failed. An empty array is returned if all settings succeed or the group is empty.
   * 
   * @example
   * []
   */
  failedList?: SetUserCreditLimitResponseBodyResultFailedList[];
  /**
   * @remarks
   * The number of members for whom the individual limit was successfully set. Returns 0 for a valid empty user group.
   * 
   * @example
   * 1
   */
  successCount?: number;
  static names(): { [key: string]: string } {
    return {
      failedList: 'FailedList',
      successCount: 'SuccessCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      failedList: { 'type': 'array', 'itemType': SetUserCreditLimitResponseBodyResultFailedList },
      successCount: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.failedList)) {
      $dara.Model.validateArray(this.failedList);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class SetUserCreditLimitResponseBody extends $dara.Model {
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * D787E*****05DF8D885
   */
  requestId?: string;
  /**
   * @remarks
   * The response result.
   * 
   * @example
   * {}
   */
  result?: SetUserCreditLimitResponseBodyResult;
  /**
   * @remarks
   * Indicates whether the request is successful. Valid values:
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
      result: SetUserCreditLimitResponseBodyResult,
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

