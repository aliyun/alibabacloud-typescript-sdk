// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { DataHotelsValue } from "./DataHotelsValue";


export class QueryCalendarAvailabilityResponseBodyDataFailedHotels extends $dara.Model {
  /**
   * @remarks
   * The error code.
   * 
   * @example
   * HOTEL_NOT_FOUND
   */
  errorCode?: string;
  /**
   * @remarks
   * The error description.
   * 
   * @example
   * The hotel does not exist
   */
  errorMessage?: string;
  /**
   * @remarks
   * The ID of the standard hotel.
   * 
   * @example
   * H001
   */
  standardHotelId?: string;
  static names(): { [key: string]: string } {
    return {
      errorCode: 'ErrorCode',
      errorMessage: 'ErrorMessage',
      standardHotelId: 'StandardHotelId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      errorCode: 'string',
      errorMessage: 'string',
      standardHotelId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class QueryCalendarAvailabilityResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The list of failed hotels in partial success mode.
   */
  failedHotels?: QueryCalendarAvailabilityResponseBodyDataFailedHotels[];
  /**
   * @remarks
   * The calendar rates grouped by standard hotel ID.
   */
  hotels?: { [key: string]: DataHotelsValue[] };
  /**
   * @remarks
   * TraceId
   * 
   * @example
   * TraceId
   */
  tracerId?: string;
  static names(): { [key: string]: string } {
    return {
      failedHotels: 'FailedHotels',
      hotels: 'Hotels',
      tracerId: 'TracerId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      failedHotels: { 'type': 'array', 'itemType': QueryCalendarAvailabilityResponseBodyDataFailedHotels },
      hotels: { 'type': 'map', 'keyType': 'string', 'valueType': { 'type': 'array', 'itemType': DataHotelsValue } },
      tracerId: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.failedHotels)) {
      $dara.Model.validateArray(this.failedHotels);
    }
    if(this.hotels) {
      $dara.Model.validateMap(this.hotels);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class QueryCalendarAvailabilityResponseBody extends $dara.Model {
  /**
   * @remarks
   * The business data.
   */
  data?: QueryCalendarAvailabilityResponseBodyData;
  /**
   * @remarks
   * The error code.
   * 
   * @example
   * CityCodeRequired
   */
  errorCode?: string;
  /**
   * @remarks
   * The error message.
   * 
   * @example
   * The city code cannot be empty
   */
  errorMsg?: string;
  /**
   * @remarks
   * The unique ID of the request.
   * 
   * @example
   * 260E4F99-983D-1919-834C-5C42E98E5B2B
   */
  requestId?: string;
  /**
   * @remarks
   * Indicates whether the request is successful.
   * 
   * @example
   * true
   */
  success?: boolean;
  /**
   * @remarks
   * TraceId
   * 
   * @example
   * TraceId
   */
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
      data: QueryCalendarAvailabilityResponseBodyData,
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

