// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class TravelokaIssueCheckResponseBodyDataBooking extends $dara.Model {
  /**
   * @example
   * ON123456
   */
  issuanceId?: string;
  /**
   * @example
   * PENDING
   */
  status?: string;
  /**
   * @example
   * U1
   */
  uniqueId?: string;
  static names(): { [key: string]: string } {
    return {
      issuanceId: 'issuanceId',
      status: 'status',
      uniqueId: 'uniqueId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      issuanceId: 'string',
      status: 'string',
      uniqueId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class TravelokaIssueCheckResponseBodyData extends $dara.Model {
  tracerId?: string;
  booking?: TravelokaIssueCheckResponseBodyDataBooking;
  /**
   * @example
   * ISSUED
   */
  status?: string;
  static names(): { [key: string]: string } {
    return {
      tracerId: 'TracerId',
      booking: 'booking',
      status: 'status',
    };
  }

  static types(): { [key: string]: any } {
    return {
      tracerId: 'string',
      booking: TravelokaIssueCheckResponseBodyDataBooking,
      status: 'string',
    };
  }

  validate() {
    if(this.booking && typeof (this.booking as any).validate === 'function') {
      (this.booking as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class TravelokaIssueCheckResponseBody extends $dara.Model {
  data?: TravelokaIssueCheckResponseBodyData;
  /**
   * @example
   * CreateOrderFailed
   */
  errorCode?: string;
  /**
   * @example
   * 创建订单失败
   */
  errorMsg?: string;
  /**
   * @example
   * 260E4F99-983D-1919-834C-5C42E98E5B2B
   */
  requestId?: string;
  /**
   * @example
   * true
   */
  success?: boolean;
  tracerId?: string;
  static names(): { [key: string]: string } {
    return {
      data: 'Data',
      errorCode: 'ErrorCode',
      errorMsg: 'ErrorMsg',
      requestId: 'RequestId',
      success: 'Success',
      tracerId: 'TracerId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      data: TravelokaIssueCheckResponseBodyData,
      errorCode: 'string',
      errorMsg: 'string',
      requestId: 'string',
      success: 'boolean',
      tracerId: 'string',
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

