// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class SearchHotelListResponseBodyDataHotels extends $dara.Model {
  /**
   * @remarks
   * The name of the city.
   * 
   * @example
   * Beijing
   */
  cityName?: string;
  /**
   * @remarks
   * The name of the country.
   * 
   * @example
   * China
   */
  countryName?: string;
  /**
   * @remarks
   * The name of the hotel.
   * 
   * @example
   * Beijing Hotel
   */
  hotelName?: string;
  /**
   * @remarks
   * The standard hotel ID on the platform.
   * 
   * @example
   * H001
   */
  standardHotelId?: string;
  /**
   * @remarks
   * The status of the hotel. Valid values: ONLINE and OFFLINE.
   * 
   * @example
   * ONLINE
   */
  status?: string;
  static names(): { [key: string]: string } {
    return {
      cityName: 'CityName',
      countryName: 'CountryName',
      hotelName: 'HotelName',
      standardHotelId: 'StandardHotelId',
      status: 'Status',
    };
  }

  static types(): { [key: string]: any } {
    return {
      cityName: 'string',
      countryName: 'string',
      hotelName: 'string',
      standardHotelId: 'string',
      status: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class SearchHotelListResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The list of hotels.
   */
  hotels?: SearchHotelListResponseBodyDataHotels[];
  /**
   * @remarks
   * The total number of entries.
   * 
   * @example
   * 100
   */
  total?: number;
  static names(): { [key: string]: string } {
    return {
      hotels: 'Hotels',
      total: 'Total',
    };
  }

  static types(): { [key: string]: any } {
    return {
      hotels: { 'type': 'array', 'itemType': SearchHotelListResponseBodyDataHotels },
      total: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.hotels)) {
      $dara.Model.validateArray(this.hotels);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class SearchHotelListResponseBody extends $dara.Model {
  /**
   * @remarks
   * The business data.
   */
  data?: SearchHotelListResponseBodyData;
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
   * traceId
   * 
   * @example
   * traceId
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
      data: SearchHotelListResponseBodyData,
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

