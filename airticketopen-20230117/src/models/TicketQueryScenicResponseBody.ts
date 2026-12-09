// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class TicketQueryScenicResponseBodyDataScenic extends $dara.Model {
  /**
   * @remarks
   * The address of the scenic spot.
   * 
   * @example
   * No. 1 Longjing Road, Xihu District, Hangzhou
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
   * The latitude. The number of decimal places is consistent with the upstream system.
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
   * The longitude. The number of decimal places is consistent with the upstream system.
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
   * The opening hours of the scenic spot. The format is not fixed.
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
   * The preferential policies. The value is a JSON string.
   * 
   * @example
   * [{"type":"Children","typeDesc":"Discounted tickets are available for children aged 3 (inclusive) to 11 (inclusive)"},{"type":"Seniors","typeDesc":"Discounted tickets are available for seniors aged 65 (inclusive) and above"}]
   */
  preferentialPolicy?: string;
  /**
   * @remarks
   * The province where the scenic spot is located.
   * 
   * @example
   * Zhejiang
   */
  province?: string;
  /**
   * @remarks
   * The recommended visit duration.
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

export class TicketQueryScenicResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The scenic spot information.
   */
  scenic?: TicketQueryScenicResponseBodyDataScenic;
  static names(): { [key: string]: string } {
    return {
      scenic: 'Scenic',
    };
  }

  static types(): { [key: string]: any } {
    return {
      scenic: TicketQueryScenicResponseBodyDataScenic,
    };
  }

  validate() {
    if(this.scenic && typeof (this.scenic as any).validate === 'function') {
      (this.scenic as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class TicketQueryScenicResponseBody extends $dara.Model {
  /**
   * @remarks
   * The response data.
   */
  data?: TicketQueryScenicResponseBodyData;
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
   * Invalid ScenicId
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
   * Indicates whether the request is successful.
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
      data: TicketQueryScenicResponseBodyData,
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

