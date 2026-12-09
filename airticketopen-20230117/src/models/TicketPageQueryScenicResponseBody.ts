// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class TicketPageQueryScenicResponseBodyDataScenics extends $dara.Model {
  /**
   * @remarks
   * The address of the scenic spot.
   * 
   * @example
   * No. 1, Longjing Road, Xihu District, Hangzhou
   */
  address?: string;
  /**
   * @remarks
   * The city where the scenic spot is located.
   * 
   * @example
   * Hangzhou
   */
  city?: string;
  /**
   * @remarks
   * The country where the scenic spot is located.
   * 
   * @example
   * China
   */
  country?: string;
  /**
   * @remarks
   * The description of the scenic spot.
   * 
   * @example
   * National 5A-level tourist attraction
   */
  description?: string;
  /**
   * @remarks
   * The list of image URLs for the scenic spot.
   * 
   * @example
   * ["https://example.com/img1.jpg"]
   */
  images?: string[];
  /**
   * @remarks
   * The latitude of the scenic spot. The number of decimal places is consistent with the upstream.
   * 
   * @example
   * 31.138026
   */
  latitude?: number;
  /**
   * @remarks
   * The level of the scenic spot.
   * 
   * @example
   * AAAAA
   */
  level?: string;
  /**
   * @remarks
   * The longitude of the scenic spot. The number of decimal places is consistent with the upstream.
   * 
   * @example
   * 121.658793
   */
  longitude?: number;
  /**
   * @remarks
   * The name of the scenic spot.
   * 
   * @example
   * West Lake Scenic Area
   */
  name?: string;
  /**
   * @remarks
   * The opening hours of the scenic spot. No fixed format.
   * 
   * @example
   * 08:00-17:30
   */
  openingTime?: string;
  /**
   * @remarks
   * The contact phone number of the scenic spot.
   * 
   * @example
   * 0571-12345678
   */
  phone?: string;
  /**
   * @remarks
   * The preferential policy of the scenic spot, in JSON string format.
   * 
   * @example
   * [{"type":"Children","typeDesc":"Children aged 3 (inclusive) to 11 (inclusive) are eligible for discounted tickets"},{"type":"Senior citizens","typeDesc":"Visitors aged 65 (inclusive) and above are eligible for discounted tickets"}]
   */
  preferentialPolicy?: string;
  /**
   * @remarks
   * The province where the scenic spot is located.
   * 
   * @example
   * Zhejiang Province
   */
  province?: string;
  /**
   * @remarks
   * The recommended duration for visiting the scenic spot.
   * 
   * @example
   * 1 day
   */
  residenceTime?: string;
  /**
   * @remarks
   * The ID of the scenic spot.
   * 
   * @example
   * 123456
   */
  scenicId?: number;
  /**
   * @remarks
   * The time zone where the scenic spot is located.
   * 
   * @example
   * Asia/Shanghai
   */
  timezone?: string;
  static names(): { [key: string]: string } {
    return {
      address: 'Address',
      city: 'City',
      country: 'Country',
      description: 'Description',
      images: 'Images',
      latitude: 'Latitude',
      level: 'Level',
      longitude: 'Longitude',
      name: 'Name',
      openingTime: 'OpeningTime',
      phone: 'Phone',
      preferentialPolicy: 'PreferentialPolicy',
      province: 'Province',
      residenceTime: 'ResidenceTime',
      scenicId: 'ScenicId',
      timezone: 'Timezone',
    };
  }

  static types(): { [key: string]: any } {
    return {
      address: 'string',
      city: 'string',
      country: 'string',
      description: 'string',
      images: { 'type': 'array', 'itemType': 'string' },
      latitude: 'number',
      level: 'string',
      longitude: 'number',
      name: 'string',
      openingTime: 'string',
      phone: 'string',
      preferentialPolicy: 'string',
      province: 'string',
      residenceTime: 'string',
      scenicId: 'number',
      timezone: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.images)) {
      $dara.Model.validateArray(this.images);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class TicketPageQueryScenicResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The list of scenic spots.
   */
  scenics?: TicketPageQueryScenicResponseBodyDataScenics[];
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
      scenics: 'Scenics',
      totalSize: 'TotalSize',
    };
  }

  static types(): { [key: string]: any } {
    return {
      scenics: { 'type': 'array', 'itemType': TicketPageQueryScenicResponseBodyDataScenics },
      totalSize: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.scenics)) {
      $dara.Model.validateArray(this.scenics);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class TicketPageQueryScenicResponseBody extends $dara.Model {
  /**
   * @remarks
   * The response data.
   */
  data?: TicketPageQueryScenicResponseBodyData;
  /**
   * @remarks
   * The error code.
   * 
   * @example
   * ScenicIdInvalid
   */
  errorCode?: string;
  /**
   * @remarks
   * The error message.
   * 
   * @example
   * ScenicId is invalid
   */
  errorMsg?: string;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * 51593418-8C73-5E47-8BA8-3F1D4A00CC0B
   */
  requestId?: string;
  /**
   * @remarks
   * Indicates whether the request was successful.
   * 
   * @example
   * true
   */
  success?: boolean;
  static names(): { [key: string]: string } {
    return {
      data: 'Data',
      errorCode: 'ErrorCode',
      errorMsg: 'ErrorMsg',
      requestId: 'RequestId',
      success: 'Success',
    };
  }

  static types(): { [key: string]: any } {
    return {
      data: TicketPageQueryScenicResponseBodyData,
      errorCode: 'string',
      errorMsg: 'string',
      requestId: 'string',
      success: 'boolean',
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

