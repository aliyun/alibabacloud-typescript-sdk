// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class TravelokaCancelResponseBodyData extends $dara.Model {
  tracerId?: string;
  failedRoomBookingIds?: string[];
  /**
   * @example
   * ON123456
   */
  issuanceId?: string;
  /**
   * @example
   * OK
   */
  status?: string;
  /**
   * @example
   * U1
   */
  uniqueId?: string;
  static names(): { [key: string]: string } {
    return {
      tracerId: 'TracerId',
      failedRoomBookingIds: 'failedRoomBookingIds',
      issuanceId: 'issuanceId',
      status: 'status',
      uniqueId: 'uniqueId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      tracerId: 'string',
      failedRoomBookingIds: { 'type': 'array', 'itemType': 'string' },
      issuanceId: 'string',
      status: 'string',
      uniqueId: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.failedRoomBookingIds)) {
      $dara.Model.validateArray(this.failedRoomBookingIds);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class TravelokaCancelResponseBody extends $dara.Model {
  data?: TravelokaCancelResponseBodyData;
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
      data: TravelokaCancelResponseBodyData,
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

