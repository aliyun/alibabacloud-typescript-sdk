// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class TravelokaHotelOperationV2ResponseBodyDataErrors extends $dara.Model {
  /**
   * @example
   * H001
   */
  errorId?: string;
  /**
   * @example
   * 酒店 NOT_EXIST 不存在或无静态数据
   */
  errorMessage?: string;
  /**
   * @example
   * NOT_FOUND
   */
  errorStatus?: string;
  static names(): { [key: string]: string } {
    return {
      errorId: 'errorId',
      errorMessage: 'errorMessage',
      errorStatus: 'errorStatus',
    };
  }

  static types(): { [key: string]: any } {
    return {
      errorId: 'string',
      errorMessage: 'string',
      errorStatus: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class TravelokaHotelOperationV2ResponseBodyDataHotelsPropertyPropertyCategorization extends $dara.Model {
  /**
   * @example
   * HOTEL
   */
  propertyType?: string;
  /**
   * @example
   * 4.5
   */
  starRating?: number;
  static names(): { [key: string]: string } {
    return {
      propertyType: 'propertyType',
      starRating: 'starRating',
    };
  }

  static types(): { [key: string]: any } {
    return {
      propertyType: 'string',
      starRating: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class TravelokaHotelOperationV2ResponseBodyDataHotelsPropertyPropertyCheckInOut extends $dara.Model {
  /**
   * @example
   * 14:00
   */
  checkInTime?: string;
  /**
   * @example
   * 12:00
   */
  checkOutTime?: string;
  static names(): { [key: string]: string } {
    return {
      checkInTime: 'checkInTime',
      checkOutTime: 'checkOutTime',
    };
  }

  static types(): { [key: string]: any } {
    return {
      checkInTime: 'string',
      checkOutTime: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class TravelokaHotelOperationV2ResponseBodyDataHotelsPropertyPropertyDescription extends $dara.Model {
  general?: string;
  static names(): { [key: string]: string } {
    return {
      general: 'general',
    };
  }

  static types(): { [key: string]: any } {
    return {
      general: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class TravelokaHotelOperationV2ResponseBodyDataHotelsPropertyPropertyFacilitiesFacilitiesFeeInfo extends $dara.Model {
  /**
   * @example
   * true
   */
  isFree?: boolean;
  static names(): { [key: string]: string } {
    return {
      isFree: 'isFree',
    };
  }

  static types(): { [key: string]: any } {
    return {
      isFree: 'boolean',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class TravelokaHotelOperationV2ResponseBodyDataHotelsPropertyPropertyFacilitiesFacilities extends $dara.Model {
  /**
   * @example
   * WIFI_ACCESS
   */
  facilityType?: string;
  feeInfo?: TravelokaHotelOperationV2ResponseBodyDataHotelsPropertyPropertyFacilitiesFacilitiesFeeInfo;
  static names(): { [key: string]: string } {
    return {
      facilityType: 'facilityType',
      feeInfo: 'feeInfo',
    };
  }

  static types(): { [key: string]: any } {
    return {
      facilityType: 'string',
      feeInfo: TravelokaHotelOperationV2ResponseBodyDataHotelsPropertyPropertyFacilitiesFacilitiesFeeInfo,
    };
  }

  validate() {
    if(this.feeInfo && typeof (this.feeInfo as any).validate === 'function') {
      (this.feeInfo as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class TravelokaHotelOperationV2ResponseBodyDataHotelsPropertyPropertyFacilities extends $dara.Model {
  facilities?: TravelokaHotelOperationV2ResponseBodyDataHotelsPropertyPropertyFacilitiesFacilities[];
  static names(): { [key: string]: string } {
    return {
      facilities: 'facilities',
    };
  }

  static types(): { [key: string]: any } {
    return {
      facilities: { 'type': 'array', 'itemType': TravelokaHotelOperationV2ResponseBodyDataHotelsPropertyPropertyFacilitiesFacilities },
    };
  }

  validate() {
    if(Array.isArray(this.facilities)) {
      $dara.Model.validateArray(this.facilities);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class TravelokaHotelOperationV2ResponseBodyDataHotelsPropertyPropertyImages extends $dara.Model {
  /**
   * @example
   * PRIMARY_IMAGE
   */
  caption?: string;
  /**
   * @example
   * 600
   */
  height?: number;
  /**
   * @example
   * true
   */
  isActive?: boolean;
  /**
   * @example
   * true
   */
  isMain?: boolean;
  /**
   * @example
   * 1
   */
  sort?: number;
  /**
   * @example
   * https://img.alicdn.com/x.jpg
   */
  url?: string;
  /**
   * @example
   * 800
   */
  width?: number;
  static names(): { [key: string]: string } {
    return {
      caption: 'caption',
      height: 'height',
      isActive: 'isActive',
      isMain: 'isMain',
      sort: 'sort',
      url: 'url',
      width: 'width',
    };
  }

  static types(): { [key: string]: any } {
    return {
      caption: 'string',
      height: 'number',
      isActive: 'boolean',
      isMain: 'boolean',
      sort: 'number',
      url: 'string',
      width: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class TravelokaHotelOperationV2ResponseBodyDataHotelsPropertyPropertyLocationAddress extends $dara.Model {
  /**
   * @example
   * Jakarta
   */
  city?: string;
  /**
   * @example
   * Indonesia
   */
  country?: string;
  line?: string[];
  /**
   * @example
   * 12345
   */
  postalCode?: string;
  /**
   * @example
   * Jakarta
   */
  province?: string;
  static names(): { [key: string]: string } {
    return {
      city: 'city',
      country: 'country',
      line: 'line',
      postalCode: 'postalCode',
      province: 'province',
    };
  }

  static types(): { [key: string]: any } {
    return {
      city: 'string',
      country: 'string',
      line: { 'type': 'array', 'itemType': 'string' },
      postalCode: 'string',
      province: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.line)) {
      $dara.Model.validateArray(this.line);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class TravelokaHotelOperationV2ResponseBodyDataHotelsPropertyPropertyLocationGeoLocation extends $dara.Model {
  /**
   * @example
   * -6.2
   */
  latitude?: number;
  /**
   * @example
   * 106.8
   */
  longitude?: number;
  static names(): { [key: string]: string } {
    return {
      latitude: 'latitude',
      longitude: 'longitude',
    };
  }

  static types(): { [key: string]: any } {
    return {
      latitude: 'number',
      longitude: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class TravelokaHotelOperationV2ResponseBodyDataHotelsPropertyPropertyLocation extends $dara.Model {
  address?: TravelokaHotelOperationV2ResponseBodyDataHotelsPropertyPropertyLocationAddress;
  /**
   * @example
   * CN
   */
  countryIso?: string;
  geoLocation?: TravelokaHotelOperationV2ResponseBodyDataHotelsPropertyPropertyLocationGeoLocation;
  static names(): { [key: string]: string } {
    return {
      address: 'address',
      countryIso: 'countryIso',
      geoLocation: 'geoLocation',
    };
  }

  static types(): { [key: string]: any } {
    return {
      address: TravelokaHotelOperationV2ResponseBodyDataHotelsPropertyPropertyLocationAddress,
      countryIso: 'string',
      geoLocation: TravelokaHotelOperationV2ResponseBodyDataHotelsPropertyPropertyLocationGeoLocation,
    };
  }

  validate() {
    if(this.address && typeof (this.address as any).validate === 'function') {
      (this.address as any).validate();
    }
    if(this.geoLocation && typeof (this.geoLocation as any).validate === 'function') {
      (this.geoLocation as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class TravelokaHotelOperationV2ResponseBodyDataHotelsPropertyPropertyName extends $dara.Model {
  /**
   * @example
   * Hilton Old Name
   */
  formerName?: string;
  /**
   * @example
   * Hilton
   */
  name?: string;
  static names(): { [key: string]: string } {
    return {
      formerName: 'formerName',
      name: 'name',
    };
  }

  static types(): { [key: string]: any } {
    return {
      formerName: 'string',
      name: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class TravelokaHotelOperationV2ResponseBodyDataHotelsPropertyPropertyPaymentMethod extends $dara.Model {
  /**
   * @example
   * ["PAY_NOW"]
   */
  rateTypes?: string[];
  static names(): { [key: string]: string } {
    return {
      rateTypes: 'rateTypes',
    };
  }

  static types(): { [key: string]: any } {
    return {
      rateTypes: { 'type': 'array', 'itemType': 'string' },
    };
  }

  validate() {
    if(Array.isArray(this.rateTypes)) {
      $dara.Model.validateArray(this.rateTypes);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class TravelokaHotelOperationV2ResponseBodyDataHotelsPropertyPropertyStatistics extends $dara.Model {
  /**
   * @example
   * 2020
   */
  builtYear?: number;
  /**
   * @example
   * 2023
   */
  lastRenovatedYear?: number;
  /**
   * @example
   * 10
   */
  numFloors?: number;
  /**
   * @example
   * 200
   */
  numRooms?: number;
  static names(): { [key: string]: string } {
    return {
      builtYear: 'builtYear',
      lastRenovatedYear: 'lastRenovatedYear',
      numFloors: 'numFloors',
      numRooms: 'numRooms',
    };
  }

  static types(): { [key: string]: any } {
    return {
      builtYear: 'number',
      lastRenovatedYear: 'number',
      numFloors: 'number',
      numRooms: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class TravelokaHotelOperationV2ResponseBodyDataHotelsProperty extends $dara.Model {
  propertyCategorization?: TravelokaHotelOperationV2ResponseBodyDataHotelsPropertyPropertyCategorization;
  propertyCheckInOut?: TravelokaHotelOperationV2ResponseBodyDataHotelsPropertyPropertyCheckInOut;
  propertyDescription?: TravelokaHotelOperationV2ResponseBodyDataHotelsPropertyPropertyDescription;
  propertyFacilities?: TravelokaHotelOperationV2ResponseBodyDataHotelsPropertyPropertyFacilities;
  propertyImages?: TravelokaHotelOperationV2ResponseBodyDataHotelsPropertyPropertyImages[];
  propertyLocation?: TravelokaHotelOperationV2ResponseBodyDataHotelsPropertyPropertyLocation;
  propertyName?: TravelokaHotelOperationV2ResponseBodyDataHotelsPropertyPropertyName;
  propertyPaymentMethod?: TravelokaHotelOperationV2ResponseBodyDataHotelsPropertyPropertyPaymentMethod;
  propertyStatistics?: TravelokaHotelOperationV2ResponseBodyDataHotelsPropertyPropertyStatistics;
  /**
   * @example
   * H001
   */
  providerPropertyId?: string;
  /**
   * @example
   * ACTIVE
   */
  status?: string;
  static names(): { [key: string]: string } {
    return {
      propertyCategorization: 'propertyCategorization',
      propertyCheckInOut: 'propertyCheckInOut',
      propertyDescription: 'propertyDescription',
      propertyFacilities: 'propertyFacilities',
      propertyImages: 'propertyImages',
      propertyLocation: 'propertyLocation',
      propertyName: 'propertyName',
      propertyPaymentMethod: 'propertyPaymentMethod',
      propertyStatistics: 'propertyStatistics',
      providerPropertyId: 'providerPropertyId',
      status: 'status',
    };
  }

  static types(): { [key: string]: any } {
    return {
      propertyCategorization: TravelokaHotelOperationV2ResponseBodyDataHotelsPropertyPropertyCategorization,
      propertyCheckInOut: TravelokaHotelOperationV2ResponseBodyDataHotelsPropertyPropertyCheckInOut,
      propertyDescription: TravelokaHotelOperationV2ResponseBodyDataHotelsPropertyPropertyDescription,
      propertyFacilities: TravelokaHotelOperationV2ResponseBodyDataHotelsPropertyPropertyFacilities,
      propertyImages: { 'type': 'array', 'itemType': TravelokaHotelOperationV2ResponseBodyDataHotelsPropertyPropertyImages },
      propertyLocation: TravelokaHotelOperationV2ResponseBodyDataHotelsPropertyPropertyLocation,
      propertyName: TravelokaHotelOperationV2ResponseBodyDataHotelsPropertyPropertyName,
      propertyPaymentMethod: TravelokaHotelOperationV2ResponseBodyDataHotelsPropertyPropertyPaymentMethod,
      propertyStatistics: TravelokaHotelOperationV2ResponseBodyDataHotelsPropertyPropertyStatistics,
      providerPropertyId: 'string',
      status: 'string',
    };
  }

  validate() {
    if(this.propertyCategorization && typeof (this.propertyCategorization as any).validate === 'function') {
      (this.propertyCategorization as any).validate();
    }
    if(this.propertyCheckInOut && typeof (this.propertyCheckInOut as any).validate === 'function') {
      (this.propertyCheckInOut as any).validate();
    }
    if(this.propertyDescription && typeof (this.propertyDescription as any).validate === 'function') {
      (this.propertyDescription as any).validate();
    }
    if(this.propertyFacilities && typeof (this.propertyFacilities as any).validate === 'function') {
      (this.propertyFacilities as any).validate();
    }
    if(Array.isArray(this.propertyImages)) {
      $dara.Model.validateArray(this.propertyImages);
    }
    if(this.propertyLocation && typeof (this.propertyLocation as any).validate === 'function') {
      (this.propertyLocation as any).validate();
    }
    if(this.propertyName && typeof (this.propertyName as any).validate === 'function') {
      (this.propertyName as any).validate();
    }
    if(this.propertyPaymentMethod && typeof (this.propertyPaymentMethod as any).validate === 'function') {
      (this.propertyPaymentMethod as any).validate();
    }
    if(this.propertyStatistics && typeof (this.propertyStatistics as any).validate === 'function') {
      (this.propertyStatistics as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class TravelokaHotelOperationV2ResponseBodyDataHotelsRoomsRoomFacilitiesFeeInfo extends $dara.Model {
  /**
   * @example
   * true
   */
  isFree?: boolean;
  static names(): { [key: string]: string } {
    return {
      isFree: 'isFree',
    };
  }

  static types(): { [key: string]: any } {
    return {
      isFree: 'boolean',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class TravelokaHotelOperationV2ResponseBodyDataHotelsRoomsRoomFacilities extends $dara.Model {
  /**
   * @example
   * AIR_CONDITIONING
   */
  facilityType?: string;
  feeInfo?: TravelokaHotelOperationV2ResponseBodyDataHotelsRoomsRoomFacilitiesFeeInfo;
  static names(): { [key: string]: string } {
    return {
      facilityType: 'facilityType',
      feeInfo: 'feeInfo',
    };
  }

  static types(): { [key: string]: any } {
    return {
      facilityType: 'string',
      feeInfo: TravelokaHotelOperationV2ResponseBodyDataHotelsRoomsRoomFacilitiesFeeInfo,
    };
  }

  validate() {
    if(this.feeInfo && typeof (this.feeInfo as any).validate === 'function') {
      (this.feeInfo as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class TravelokaHotelOperationV2ResponseBodyDataHotelsRoomsRoomImages extends $dara.Model {
  /**
   * @example
   * GUEST_ROOM
   */
  caption?: string;
  /**
   * @example
   * true
   */
  isActive?: boolean;
  /**
   * @example
   * true
   */
  isMain?: boolean;
  /**
   * @example
   * 1
   */
  sort?: number;
  /**
   * @example
   * https://img.alicdn.com/r.jpg
   */
  url?: string;
  static names(): { [key: string]: string } {
    return {
      caption: 'caption',
      isActive: 'isActive',
      isMain: 'isMain',
      sort: 'sort',
      url: 'url',
    };
  }

  static types(): { [key: string]: any } {
    return {
      caption: 'string',
      isActive: 'boolean',
      isMain: 'boolean',
      sort: 'number',
      url: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class TravelokaHotelOperationV2ResponseBodyDataHotelsRoomsRoomLayoutsArrangementsBeds extends $dara.Model {
  /**
   * @example
   * KING
   */
  bedType?: string;
  /**
   * @example
   * 1
   */
  numBeds?: number;
  static names(): { [key: string]: string } {
    return {
      bedType: 'bedType',
      numBeds: 'numBeds',
    };
  }

  static types(): { [key: string]: any } {
    return {
      bedType: 'string',
      numBeds: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class TravelokaHotelOperationV2ResponseBodyDataHotelsRoomsRoomLayoutsArrangements extends $dara.Model {
  beds?: TravelokaHotelOperationV2ResponseBodyDataHotelsRoomsRoomLayoutsArrangementsBeds[];
  static names(): { [key: string]: string } {
    return {
      beds: 'beds',
    };
  }

  static types(): { [key: string]: any } {
    return {
      beds: { 'type': 'array', 'itemType': TravelokaHotelOperationV2ResponseBodyDataHotelsRoomsRoomLayoutsArrangementsBeds },
    };
  }

  validate() {
    if(Array.isArray(this.beds)) {
      $dara.Model.validateArray(this.beds);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class TravelokaHotelOperationV2ResponseBodyDataHotelsRoomsRoomLayouts extends $dara.Model {
  arrangements?: TravelokaHotelOperationV2ResponseBodyDataHotelsRoomsRoomLayoutsArrangements[];
  static names(): { [key: string]: string } {
    return {
      arrangements: 'arrangements',
    };
  }

  static types(): { [key: string]: any } {
    return {
      arrangements: { 'type': 'array', 'itemType': TravelokaHotelOperationV2ResponseBodyDataHotelsRoomsRoomLayoutsArrangements },
    };
  }

  validate() {
    if(Array.isArray(this.arrangements)) {
      $dara.Model.validateArray(this.arrangements);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class TravelokaHotelOperationV2ResponseBodyDataHotelsRoomsRoomOccupancies extends $dara.Model {
  /**
   * @example
   * 2
   */
  maxAdultOccupancy?: number;
  /**
   * @example
   * 1
   */
  maxChildOccupancy?: number;
  /**
   * @example
   * 3
   */
  maxOccupancy?: number;
  static names(): { [key: string]: string } {
    return {
      maxAdultOccupancy: 'maxAdultOccupancy',
      maxChildOccupancy: 'maxChildOccupancy',
      maxOccupancy: 'maxOccupancy',
    };
  }

  static types(): { [key: string]: any } {
    return {
      maxAdultOccupancy: 'number',
      maxChildOccupancy: 'number',
      maxOccupancy: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class TravelokaHotelOperationV2ResponseBodyDataHotelsRoomsRoomSize extends $dara.Model {
  /**
   * @example
   * 22
   */
  size?: number;
  /**
   * @example
   * SQUARE_METER
   */
  unitOfMeasurement?: string;
  static names(): { [key: string]: string } {
    return {
      size: 'size',
      unitOfMeasurement: 'unitOfMeasurement',
    };
  }

  static types(): { [key: string]: any } {
    return {
      size: 'number',
      unitOfMeasurement: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class TravelokaHotelOperationV2ResponseBodyDataHotelsRoomsRoomView extends $dara.Model {
  /**
   * @example
   * true
   */
  hasWindow?: boolean;
  roomViews?: string[];
  static names(): { [key: string]: string } {
    return {
      hasWindow: 'hasWindow',
      roomViews: 'roomViews',
    };
  }

  static types(): { [key: string]: any } {
    return {
      hasWindow: 'boolean',
      roomViews: { 'type': 'array', 'itemType': 'string' },
    };
  }

  validate() {
    if(Array.isArray(this.roomViews)) {
      $dara.Model.validateArray(this.roomViews);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class TravelokaHotelOperationV2ResponseBodyDataHotelsRooms extends $dara.Model {
  /**
   * @example
   * H001
   */
  providerPropertyId?: string;
  /**
   * @example
   * R001
   */
  providerRoomId?: string;
  roomDescription?: string;
  roomFacilities?: TravelokaHotelOperationV2ResponseBodyDataHotelsRoomsRoomFacilities[];
  roomImages?: TravelokaHotelOperationV2ResponseBodyDataHotelsRoomsRoomImages[];
  roomLayouts?: TravelokaHotelOperationV2ResponseBodyDataHotelsRoomsRoomLayouts[];
  /**
   * @example
   * Deluxe King
   */
  roomName?: string;
  roomOccupancies?: TravelokaHotelOperationV2ResponseBodyDataHotelsRoomsRoomOccupancies;
  roomSize?: TravelokaHotelOperationV2ResponseBodyDataHotelsRoomsRoomSize;
  roomView?: TravelokaHotelOperationV2ResponseBodyDataHotelsRoomsRoomView;
  /**
   * @example
   * ACTIVE
   */
  status?: string;
  static names(): { [key: string]: string } {
    return {
      providerPropertyId: 'providerPropertyId',
      providerRoomId: 'providerRoomId',
      roomDescription: 'roomDescription',
      roomFacilities: 'roomFacilities',
      roomImages: 'roomImages',
      roomLayouts: 'roomLayouts',
      roomName: 'roomName',
      roomOccupancies: 'roomOccupancies',
      roomSize: 'roomSize',
      roomView: 'roomView',
      status: 'status',
    };
  }

  static types(): { [key: string]: any } {
    return {
      providerPropertyId: 'string',
      providerRoomId: 'string',
      roomDescription: 'string',
      roomFacilities: { 'type': 'array', 'itemType': TravelokaHotelOperationV2ResponseBodyDataHotelsRoomsRoomFacilities },
      roomImages: { 'type': 'array', 'itemType': TravelokaHotelOperationV2ResponseBodyDataHotelsRoomsRoomImages },
      roomLayouts: { 'type': 'array', 'itemType': TravelokaHotelOperationV2ResponseBodyDataHotelsRoomsRoomLayouts },
      roomName: 'string',
      roomOccupancies: TravelokaHotelOperationV2ResponseBodyDataHotelsRoomsRoomOccupancies,
      roomSize: TravelokaHotelOperationV2ResponseBodyDataHotelsRoomsRoomSize,
      roomView: TravelokaHotelOperationV2ResponseBodyDataHotelsRoomsRoomView,
      status: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.roomFacilities)) {
      $dara.Model.validateArray(this.roomFacilities);
    }
    if(Array.isArray(this.roomImages)) {
      $dara.Model.validateArray(this.roomImages);
    }
    if(Array.isArray(this.roomLayouts)) {
      $dara.Model.validateArray(this.roomLayouts);
    }
    if(this.roomOccupancies && typeof (this.roomOccupancies as any).validate === 'function') {
      (this.roomOccupancies as any).validate();
    }
    if(this.roomSize && typeof (this.roomSize as any).validate === 'function') {
      (this.roomSize as any).validate();
    }
    if(this.roomView && typeof (this.roomView as any).validate === 'function') {
      (this.roomView as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class TravelokaHotelOperationV2ResponseBodyDataHotels extends $dara.Model {
  property?: TravelokaHotelOperationV2ResponseBodyDataHotelsProperty;
  /**
   * @example
   * FLIGGY_GLOBAL_HOTEL
   */
  providerId?: string;
  rooms?: TravelokaHotelOperationV2ResponseBodyDataHotelsRooms[];
  static names(): { [key: string]: string } {
    return {
      property: 'property',
      providerId: 'providerId',
      rooms: 'rooms',
    };
  }

  static types(): { [key: string]: any } {
    return {
      property: TravelokaHotelOperationV2ResponseBodyDataHotelsProperty,
      providerId: 'string',
      rooms: { 'type': 'array', 'itemType': TravelokaHotelOperationV2ResponseBodyDataHotelsRooms },
    };
  }

  validate() {
    if(this.property && typeof (this.property as any).validate === 'function') {
      (this.property as any).validate();
    }
    if(Array.isArray(this.rooms)) {
      $dara.Model.validateArray(this.rooms);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class TravelokaHotelOperationV2ResponseBodyData extends $dara.Model {
  errors?: TravelokaHotelOperationV2ResponseBodyDataErrors[];
  hotels?: TravelokaHotelOperationV2ResponseBodyDataHotels[];
  static names(): { [key: string]: string } {
    return {
      errors: 'errors',
      hotels: 'hotels',
    };
  }

  static types(): { [key: string]: any } {
    return {
      errors: { 'type': 'array', 'itemType': TravelokaHotelOperationV2ResponseBodyDataErrors },
      hotels: { 'type': 'array', 'itemType': TravelokaHotelOperationV2ResponseBodyDataHotels },
    };
  }

  validate() {
    if(Array.isArray(this.errors)) {
      $dara.Model.validateArray(this.errors);
    }
    if(Array.isArray(this.hotels)) {
      $dara.Model.validateArray(this.hotels);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class TravelokaHotelOperationV2ResponseBody extends $dara.Model {
  data?: TravelokaHotelOperationV2ResponseBodyData;
  /**
   * @example
   * CityCodeRequired
   */
  errorCode?: string;
  /**
   * @example
   * 城市编码不能为空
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
      data: TravelokaHotelOperationV2ResponseBodyData,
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

