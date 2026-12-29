// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DataResultsValueRoomSize extends $dara.Model {
  /**
   * @example
   * 30
   */
  size?: number;
  /**
   * @example
   * SQUARE_METER
   */
  unit?: string;
  static names(): { [key: string]: string } {
    return {
      size: 'size',
      unit: 'unit',
    };
  }

  static types(): { [key: string]: any } {
    return {
      size: 'number',
      unit: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DataResultsValueRoomBeds extends $dara.Model {
  /**
   * @example
   * 1
   */
  numBeds?: number;
  /**
   * @example
   * KING
   */
  bedType?: string;
  description?: string;
  static names(): { [key: string]: string } {
    return {
      numBeds: 'numBeds',
      bedType: 'bedType',
      description: 'description',
    };
  }

  static types(): { [key: string]: any } {
    return {
      numBeds: 'number',
      bedType: 'string',
      description: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DataResultsValueRoomOccupancyPolicy extends $dara.Model {
  /**
   * @example
   * 2
   */
  maxOccupancy?: number;
  /**
   * @example
   * 1
   */
  maxChildOccupancy?: number;
  static names(): { [key: string]: string } {
    return {
      maxOccupancy: 'maxOccupancy',
      maxChildOccupancy: 'maxChildOccupancy',
    };
  }

  static types(): { [key: string]: any } {
    return {
      maxOccupancy: 'number',
      maxChildOccupancy: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DataResultsValueRoomEmbeddedAssets extends $dara.Model {
  url?: string;
  /**
   * @example
   * 800
   */
  width?: number;
  /**
   * @example
   * 600
   */
  height?: number;
  static names(): { [key: string]: string } {
    return {
      url: 'url',
      width: 'width',
      height: 'height',
    };
  }

  static types(): { [key: string]: any } {
    return {
      url: 'string',
      width: 'number',
      height: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DataResultsValueRoom extends $dara.Model {
  /**
   * @example
   * R001
   */
  providerHotelRoomId?: string;
  /**
   * @example
   * H001
   */
  providerHotelId?: string;
  /**
   * @example
   * Deluxe King Room
   */
  caption?: string;
  description?: string;
  size?: DataResultsValueRoomSize;
  beds?: DataResultsValueRoomBeds[];
  occupancyPolicy?: DataResultsValueRoomOccupancyPolicy;
  /**
   * @example
   * DOUBLE
   */
  hotelRoomType?: string;
  view?: string;
  hasTerrace?: boolean;
  /**
   * @example
   * NS
   */
  smokingPreferences?: string;
  embeddedAssets?: DataResultsValueRoomEmbeddedAssets[];
  static names(): { [key: string]: string } {
    return {
      providerHotelRoomId: 'providerHotelRoomId',
      providerHotelId: 'providerHotelId',
      caption: 'caption',
      description: 'description',
      size: 'size',
      beds: 'beds',
      occupancyPolicy: 'occupancyPolicy',
      hotelRoomType: 'hotelRoomType',
      view: 'view',
      hasTerrace: 'hasTerrace',
      smokingPreferences: 'smokingPreferences',
      embeddedAssets: 'embeddedAssets',
    };
  }

  static types(): { [key: string]: any } {
    return {
      providerHotelRoomId: 'string',
      providerHotelId: 'string',
      caption: 'string',
      description: 'string',
      size: DataResultsValueRoomSize,
      beds: { 'type': 'array', 'itemType': DataResultsValueRoomBeds },
      occupancyPolicy: DataResultsValueRoomOccupancyPolicy,
      hotelRoomType: 'string',
      view: 'string',
      hasTerrace: 'boolean',
      smokingPreferences: 'string',
      embeddedAssets: { 'type': 'array', 'itemType': DataResultsValueRoomEmbeddedAssets },
    };
  }

  validate() {
    if(this.size && typeof (this.size as any).validate === 'function') {
      (this.size as any).validate();
    }
    if(Array.isArray(this.beds)) {
      $dara.Model.validateArray(this.beds);
    }
    if(this.occupancyPolicy && typeof (this.occupancyPolicy as any).validate === 'function') {
      (this.occupancyPolicy as any).validate();
    }
    if(Array.isArray(this.embeddedAssets)) {
      $dara.Model.validateArray(this.embeddedAssets);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DataResultsValueInventoriesMealPlanPax extends $dara.Model {
  /**
   * @example
   * 1
   */
  adults?: number;
  static names(): { [key: string]: string } {
    return {
      adults: 'adults',
    };
  }

  static types(): { [key: string]: any } {
    return {
      adults: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DataResultsValueInventoriesMealPlan extends $dara.Model {
  /**
   * @example
   * BF
   */
  code?: string;
  pax?: DataResultsValueInventoriesMealPlanPax;
  static names(): { [key: string]: string } {
    return {
      code: 'code',
      pax: 'pax',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'string',
      pax: DataResultsValueInventoriesMealPlanPax,
    };
  }

  validate() {
    if(this.pax && typeof (this.pax as any).validate === 'function') {
      (this.pax as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DataResultsValueInventoriesProviderOriginalRate extends $dara.Model {
  /**
   * @example
   * USD
   */
  currency?: string;
  /**
   * @example
   * 100.00
   */
  totalFare?: number;
  /**
   * @example
   * 0
   */
  taxes?: number;
  /**
   * @example
   * 0
   */
  fees?: number;
  static names(): { [key: string]: string } {
    return {
      currency: 'currency',
      totalFare: 'totalFare',
      taxes: 'taxes',
      fees: 'fees',
    };
  }

  static types(): { [key: string]: any } {
    return {
      currency: 'string',
      totalFare: 'number',
      taxes: 'number',
      fees: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DataResultsValueInventoriesCancellationPolicyProviderCancellationPolicyInfoList extends $dara.Model {
  /**
   * @example
   * 2023-01-01T00:00:00.000Z
   */
  cancelDateTime?: string;
  /**
   * @example
   * 50.00
   */
  cancellationFee?: number;
  /**
   * @example
   * 1
   */
  nightCount?: number;
  /**
   * @example
   * USD
   */
  currency?: string;
  static names(): { [key: string]: string } {
    return {
      cancelDateTime: 'cancelDateTime',
      cancellationFee: 'cancellationFee',
      nightCount: 'nightCount',
      currency: 'currency',
    };
  }

  static types(): { [key: string]: any } {
    return {
      cancelDateTime: 'string',
      cancellationFee: 'number',
      nightCount: 'number',
      currency: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DataResultsValueInventoriesCancellationPolicy extends $dara.Model {
  providerCancellationPolicyInfoList?: DataResultsValueInventoriesCancellationPolicyProviderCancellationPolicyInfoList[];
  static names(): { [key: string]: string } {
    return {
      providerCancellationPolicyInfoList: 'providerCancellationPolicyInfoList',
    };
  }

  static types(): { [key: string]: any } {
    return {
      providerCancellationPolicyInfoList: { 'type': 'array', 'itemType': DataResultsValueInventoriesCancellationPolicyProviderCancellationPolicyInfoList },
    };
  }

  validate() {
    if(Array.isArray(this.providerCancellationPolicyInfoList)) {
      $dara.Model.validateArray(this.providerCancellationPolicyInfoList);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DataResultsValueInventories extends $dara.Model {
  /**
   * @example
   * T1
   */
  availabilityToken?: string;
  /**
   * @example
   * PAY_NOW
   */
  rateType?: string;
  /**
   * @example
   * true
   */
  breakfastIncluded?: boolean;
  mealPlan?: DataResultsValueInventoriesMealPlan;
  wifiIncluded?: boolean;
  /**
   * @example
   * USD
   */
  currency?: string;
  providerOriginalRate?: DataResultsValueInventoriesProviderOriginalRate;
  /**
   * @example
   * 1
   */
  numChargedRooms?: number;
  /**
   * @example
   * true
   */
  refundable?: boolean;
  cancellationPolicy?: DataResultsValueInventoriesCancellationPolicy;
  /**
   * @example
   * 0
   */
  commissionRate?: number;
  static names(): { [key: string]: string } {
    return {
      availabilityToken: 'availabilityToken',
      rateType: 'rateType',
      breakfastIncluded: 'breakfastIncluded',
      mealPlan: 'mealPlan',
      wifiIncluded: 'wifiIncluded',
      currency: 'currency',
      providerOriginalRate: 'providerOriginalRate',
      numChargedRooms: 'numChargedRooms',
      refundable: 'refundable',
      cancellationPolicy: 'cancellationPolicy',
      commissionRate: 'commissionRate',
    };
  }

  static types(): { [key: string]: any } {
    return {
      availabilityToken: 'string',
      rateType: 'string',
      breakfastIncluded: 'boolean',
      mealPlan: DataResultsValueInventoriesMealPlan,
      wifiIncluded: 'boolean',
      currency: 'string',
      providerOriginalRate: DataResultsValueInventoriesProviderOriginalRate,
      numChargedRooms: 'number',
      refundable: 'boolean',
      cancellationPolicy: DataResultsValueInventoriesCancellationPolicy,
      commissionRate: 'number',
    };
  }

  validate() {
    if(this.mealPlan && typeof (this.mealPlan as any).validate === 'function') {
      (this.mealPlan as any).validate();
    }
    if(this.providerOriginalRate && typeof (this.providerOriginalRate as any).validate === 'function') {
      (this.providerOriginalRate as any).validate();
    }
    if(this.cancellationPolicy && typeof (this.cancellationPolicy as any).validate === 'function') {
      (this.cancellationPolicy as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DataResultsValue extends $dara.Model {
  room?: DataResultsValueRoom;
  inventories?: DataResultsValueInventories[];
  tracerId?: string;
  static names(): { [key: string]: string } {
    return {
      room: 'room',
      inventories: 'inventories',
      tracerId: 'TracerId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      room: DataResultsValueRoom,
      inventories: { 'type': 'array', 'itemType': DataResultsValueInventories },
      tracerId: 'string',
    };
  }

  validate() {
    if(this.room && typeof (this.room as any).validate === 'function') {
      (this.room as any).validate();
    }
    if(Array.isArray(this.inventories)) {
      $dara.Model.validateArray(this.inventories);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

