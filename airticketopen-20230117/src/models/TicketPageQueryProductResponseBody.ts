// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class TicketPageQueryProductResponseBodyDataProductsBuyRuleAheadBuyTimePointRule extends $dara.Model {
  /**
   * @remarks
   * The anchor type. Valid values: 1: Fixed time. 2: Selected travel date. 3: Ticketing time. 4: Expiration date.
   * 
   * @example
   * 1
   */
  anchor?: number;
  /**
   * @remarks
   * The fixed time. This parameter is required when Anchor is set to 1. Format: yyyy-MM-dd.
   * 
   * @example
   * 2026-01-01
   */
  fixedTime?: string;
  /**
   * @remarks
   * The time of the day for the offset. Format: HH:MM.
   * 
   * @example
   * 18:00
   */
  offsetDayOfTime?: string;
  /**
   * @remarks
   * The offset unit. An empty value indicates no offset. Valid values: 1: Days. 2: Hours. 3: Minutes.
   * 
   * @example
   * 1
   */
  offsetUnit?: number;
  /**
   * @remarks
   * The offset value.
   * 
   * @example
   * 1
   */
  offsetValue?: number;
  static names(): { [key: string]: string } {
    return {
      anchor: 'Anchor',
      fixedTime: 'FixedTime',
      offsetDayOfTime: 'OffsetDayOfTime',
      offsetUnit: 'OffsetUnit',
      offsetValue: 'OffsetValue',
    };
  }

  static types(): { [key: string]: any } {
    return {
      anchor: 'number',
      fixedTime: 'string',
      offsetDayOfTime: 'string',
      offsetUnit: 'number',
      offsetValue: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class TicketPageQueryProductResponseBodyDataProductsBuyRuleContactRuleContactFieldRule extends $dara.Model {
  /**
   * @remarks
   * Specifies whether an identity document is required.
   * 
   * @example
   * true
   */
  certificate?: boolean;
  /**
   * @remarks
   * The supported identity document types. Valid values: 1: ID card. 2: Passport. 3: Student ID card. 4: Military ID card. 5: Home Return Permit. 6: Mainland Travel Permit for Taiwan Residents. 7: Exit-Entry Permit for Travelling to and from Hong Kong and Macao. 8: International Seafarer Certificate. 9: Foreign Permanent Resident ID Card. 10: Police Officer Certificate. 11: Soldier Certificate. 12: Exit-Entry Permit for Travelling to and from Taiwan. 13: Entry Permit for Taiwan. 14: Household Register. 15: Birth Certificate. 16: Driver\"s License. 17: Residence Permit for Hong Kong and Macao Residents. 18: Residence Permit for Taiwan Residents. 1000: Other.
   * 
   * @example
   * [1, 2]
   */
  certificateTypes?: number[];
  /**
   * @remarks
   * Specifies whether the international dialing code is required.
   * 
   * @example
   * true
   */
  dialingCode?: boolean;
  /**
   * @remarks
   * Specifies whether the email address is required.
   * 
   * @example
   * false
   */
  email?: boolean;
  /**
   * @remarks
   * Specifies whether the last name in English is required.
   * 
   * @example
   * false
   */
  firstName?: boolean;
  /**
   * @remarks
   * Specifies whether the first name in English is required.
   * 
   * @example
   * false
   */
  lastName?: boolean;
  /**
   * @remarks
   * Specifies whether the mobile phone number is required.
   * 
   * @example
   * true
   */
  mobile?: boolean;
  /**
   * @remarks
   * Specifies whether the name is required.
   * 
   * @example
   * true
   */
  name?: boolean;
  static names(): { [key: string]: string } {
    return {
      certificate: 'Certificate',
      certificateTypes: 'CertificateTypes',
      dialingCode: 'DialingCode',
      email: 'Email',
      firstName: 'FirstName',
      lastName: 'LastName',
      mobile: 'Mobile',
      name: 'Name',
    };
  }

  static types(): { [key: string]: any } {
    return {
      certificate: 'boolean',
      certificateTypes: { 'type': 'array', 'itemType': 'number' },
      dialingCode: 'boolean',
      email: 'boolean',
      firstName: 'boolean',
      lastName: 'boolean',
      mobile: 'boolean',
      name: 'boolean',
    };
  }

  validate() {
    if(Array.isArray(this.certificateTypes)) {
      $dara.Model.validateArray(this.certificateTypes);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class TicketPageQueryProductResponseBodyDataProductsBuyRuleContactRule extends $dara.Model {
  /**
   * @remarks
   * The contact field rules.
   */
  contactFieldRule?: TicketPageQueryProductResponseBodyDataProductsBuyRuleContactRuleContactFieldRule;
  static names(): { [key: string]: string } {
    return {
      contactFieldRule: 'ContactFieldRule',
    };
  }

  static types(): { [key: string]: any } {
    return {
      contactFieldRule: TicketPageQueryProductResponseBodyDataProductsBuyRuleContactRuleContactFieldRule,
    };
  }

  validate() {
    if(this.contactFieldRule && typeof (this.contactFieldRule as any).validate === 'function') {
      (this.contactFieldRule as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class TicketPageQueryProductResponseBodyDataProductsBuyRuleCrossOrderBuyQuantityLimitRules extends $dara.Model {
  /**
   * @remarks
   * The limit day type. Valid values: 1: Order date. 2: Travel date.
   * 
   * @example
   * 1
   */
  limitDayType?: number;
  /**
   * @remarks
   * The number of limit days, specified when the limit period is set to custom days.
   * 
   * @example
   * 7
   */
  limitDays?: number;
  /**
   * @remarks
   * The limit period. Valid values: 1: Current day. 2: Current week. 3: Current month. 4: Current quarter. 5: Current year. 6: Custom days.
   * 
   * @example
   * 1
   */
  limitPeriod?: number;
  /**
   * @remarks
   * The limit quantity type. Valid values: 1: Number of orders. 2: Number of copies.
   * 
   * @example
   * 1
   */
  limitQuantityType?: number;
  /**
   * @remarks
   * The limit type. Valid values: 1: ID card. 2: Mobile phone number.
   * 
   * @example
   * 1
   */
  limitType?: number;
  /**
   * @remarks
   * The maximum purchase quantity.
   * 
   * @example
   * 5
   */
  maxBuyQuantity?: number;
  static names(): { [key: string]: string } {
    return {
      limitDayType: 'LimitDayType',
      limitDays: 'LimitDays',
      limitPeriod: 'LimitPeriod',
      limitQuantityType: 'LimitQuantityType',
      limitType: 'LimitType',
      maxBuyQuantity: 'MaxBuyQuantity',
    };
  }

  static types(): { [key: string]: any } {
    return {
      limitDayType: 'number',
      limitDays: 'number',
      limitPeriod: 'number',
      limitQuantityType: 'number',
      limitType: 'number',
      maxBuyQuantity: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class TicketPageQueryProductResponseBodyDataProductsBuyRulePerOrderBuyQuantityLimitRule extends $dara.Model {
  /**
   * @remarks
   * The maximum purchase quantity.
   * 
   * @example
   * 10
   */
  maxBuyQuantity?: number;
  /**
   * @remarks
   * The minimum purchase quantity.
   * 
   * @example
   * 1
   */
  minBuyQuantity?: number;
  static names(): { [key: string]: string } {
    return {
      maxBuyQuantity: 'MaxBuyQuantity',
      minBuyQuantity: 'MinBuyQuantity',
    };
  }

  static types(): { [key: string]: any } {
    return {
      maxBuyQuantity: 'number',
      minBuyQuantity: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class TicketPageQueryProductResponseBodyDataProductsBuyRuleTravelerRuleCrowdLimitRules extends $dara.Model {
  /**
   * @remarks
   * The base time type for age calculation. Valid values: 1: Order placement date. 2: Travel date.
   * 
   * @example
   * 2
   */
  ageBaseTimeType?: number;
  /**
   * @remarks
   * The age calculation method. Valid values: 1: By birthday. 2: By year.
   * 
   * @example
   * 1
   */
  ageCalculateType?: number;
  /**
   * @remarks
   * The maximum age for the restriction range. A null value indicates no limit.
   * 
   * @example
   * 65
   */
  ageMax?: number;
  /**
   * @remarks
   * The minimum age for the restriction range. A null value indicates no limit.
   * 
   * @example
   * 18
   */
  ageMin?: number;
  /**
   * @remarks
   * The name of the passenger group.
   * 
   * @example
   * Adult ticket
   */
  name?: string;
  static names(): { [key: string]: string } {
    return {
      ageBaseTimeType: 'AgeBaseTimeType',
      ageCalculateType: 'AgeCalculateType',
      ageMax: 'AgeMax',
      ageMin: 'AgeMin',
      name: 'Name',
    };
  }

  static types(): { [key: string]: any } {
    return {
      ageBaseTimeType: 'number',
      ageCalculateType: 'number',
      ageMax: 'number',
      ageMin: 'number',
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

export class TicketPageQueryProductResponseBodyDataProductsBuyRuleTravelerRuleCrowdQuantityLimits extends $dara.Model {
  /**
   * @remarks
   * The name of the passenger group.
   * 
   * @example
   * Adult ticket
   */
  name?: string;
  /**
   * @remarks
   * The quantity limits for passenger groups.
   * 
   * @example
   * 2
   */
  quantity?: number;
  static names(): { [key: string]: string } {
    return {
      name: 'Name',
      quantity: 'Quantity',
    };
  }

  static types(): { [key: string]: any } {
    return {
      name: 'string',
      quantity: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class TicketPageQueryProductResponseBodyDataProductsBuyRuleTravelerRuleTravelerFieldRule extends $dara.Model {
  /**
   * @remarks
   * Specifies whether the date of birth is required.
   * 
   * @example
   * false
   */
  birthday?: boolean;
  /**
   * @remarks
   * Specifies whether an identity document is required.
   * 
   * @example
   * true
   */
  certificate?: boolean;
  /**
   * @remarks
   * The supported identity document types. Valid values: 1: ID card. 2: Passport. 3: Student ID card. 4: Military ID card. 5: Home Return Permit. 6: Mainland Travel Permit for Taiwan Residents. 7: Exit-Entry Permit for Travelling to and from Hong Kong and Macao. 8: International Seafarer Certificate. 9: Foreign Permanent Resident ID Card. 10: Police Officer Certificate. 11: Soldier Certificate. 12: Exit-Entry Permit for Travelling to and from Taiwan. 13: Entry Permit for Taiwan. 14: Household Register. 15: Birth Certificate. 16: Driver\"s License. 17: Residence Permit for Hong Kong and Macao Residents. 18: Residence Permit for Taiwan Residents. 1000: Other.
   * 
   * @example
   * [1, 2]
   */
  certificateTypes?: number[];
  /**
   * @remarks
   * Specifies whether the international dialing code is required.
   * 
   * @example
   * true
   */
  dialingCode?: boolean;
  /**
   * @remarks
   * Specifies whether the traveler email address is required.
   * 
   * @example
   * false
   */
  email?: boolean;
  /**
   * @remarks
   * Specifies whether the traveler last name in English is required.
   * 
   * @example
   * false
   */
  firstName?: boolean;
  /**
   * @remarks
   * Specifies whether gender is required.
   * 
   * @example
   * false
   */
  gender?: boolean;
  /**
   * @remarks
   * Specifies whether the traveler first name in English is required.
   * 
   * @example
   * false
   */
  lastName?: boolean;
  /**
   * @remarks
   * Specifies whether the traveler mobile phone number is required.
   * 
   * @example
   * true
   */
  mobile?: boolean;
  /**
   * @remarks
   * Specifies whether the traveler name is required.
   * 
   * @example
   * true
   */
  name?: boolean;
  /**
   * @remarks
   * Specifies whether nationality is required.
   * 
   * @example
   * false
   */
  nationality?: boolean;
  static names(): { [key: string]: string } {
    return {
      birthday: 'Birthday',
      certificate: 'Certificate',
      certificateTypes: 'CertificateTypes',
      dialingCode: 'DialingCode',
      email: 'Email',
      firstName: 'FirstName',
      gender: 'Gender',
      lastName: 'LastName',
      mobile: 'Mobile',
      name: 'Name',
      nationality: 'Nationality',
    };
  }

  static types(): { [key: string]: any } {
    return {
      birthday: 'boolean',
      certificate: 'boolean',
      certificateTypes: { 'type': 'array', 'itemType': 'number' },
      dialingCode: 'boolean',
      email: 'boolean',
      firstName: 'boolean',
      gender: 'boolean',
      lastName: 'boolean',
      mobile: 'boolean',
      name: 'boolean',
      nationality: 'boolean',
    };
  }

  validate() {
    if(Array.isArray(this.certificateTypes)) {
      $dara.Model.validateArray(this.certificateTypes);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class TicketPageQueryProductResponseBodyDataProductsBuyRuleTravelerRule extends $dara.Model {
  /**
   * @remarks
   * The passenger group restriction rules.
   */
  crowdLimitRules?: TicketPageQueryProductResponseBodyDataProductsBuyRuleTravelerRuleCrowdLimitRules[];
  /**
   * @remarks
   * The quantity limits for passenger groups.
   */
  crowdQuantityLimits?: TicketPageQueryProductResponseBodyDataProductsBuyRuleTravelerRuleCrowdQuantityLimits[];
  /**
   * @remarks
   * Specifies whether traveler information is required.
   * 
   * @example
   * true
   */
  needFillTraveler?: boolean;
  /**
   * @remarks
   * The traveler field rules.
   */
  travelerFieldRule?: TicketPageQueryProductResponseBodyDataProductsBuyRuleTravelerRuleTravelerFieldRule;
  /**
   * @remarks
   * The dimension for filling in traveler information. Valid values: 1: Order dimension. 2: Copy dimension.
   * 
   * @example
   * 2
   */
  travelerFillDimension?: number;
  /**
   * @remarks
   * The number of travelers.
   * 
   * @example
   * 3
   */
  travelerQuantity?: number;
  static names(): { [key: string]: string } {
    return {
      crowdLimitRules: 'CrowdLimitRules',
      crowdQuantityLimits: 'CrowdQuantityLimits',
      needFillTraveler: 'NeedFillTraveler',
      travelerFieldRule: 'TravelerFieldRule',
      travelerFillDimension: 'TravelerFillDimension',
      travelerQuantity: 'TravelerQuantity',
    };
  }

  static types(): { [key: string]: any } {
    return {
      crowdLimitRules: { 'type': 'array', 'itemType': TicketPageQueryProductResponseBodyDataProductsBuyRuleTravelerRuleCrowdLimitRules },
      crowdQuantityLimits: { 'type': 'array', 'itemType': TicketPageQueryProductResponseBodyDataProductsBuyRuleTravelerRuleCrowdQuantityLimits },
      needFillTraveler: 'boolean',
      travelerFieldRule: TicketPageQueryProductResponseBodyDataProductsBuyRuleTravelerRuleTravelerFieldRule,
      travelerFillDimension: 'number',
      travelerQuantity: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.crowdLimitRules)) {
      $dara.Model.validateArray(this.crowdLimitRules);
    }
    if(Array.isArray(this.crowdQuantityLimits)) {
      $dara.Model.validateArray(this.crowdQuantityLimits);
    }
    if(this.travelerFieldRule && typeof (this.travelerFieldRule as any).validate === 'function') {
      (this.travelerFieldRule as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class TicketPageQueryProductResponseBodyDataProductsBuyRule extends $dara.Model {
  /**
   * @remarks
   * The advance purchase time rule.
   */
  aheadBuyTimePointRule?: TicketPageQueryProductResponseBodyDataProductsBuyRuleAheadBuyTimePointRule;
  /**
   * @remarks
   * The contact rules.
   */
  contactRule?: TicketPageQueryProductResponseBodyDataProductsBuyRuleContactRule;
  /**
   * @remarks
   * The cross-order purchase quantity limit rules.
   */
  crossOrderBuyQuantityLimitRules?: TicketPageQueryProductResponseBodyDataProductsBuyRuleCrossOrderBuyQuantityLimitRules[];
  /**
   * @remarks
   * The per-order purchase quantity limit rule.
   */
  perOrderBuyQuantityLimitRule?: TicketPageQueryProductResponseBodyDataProductsBuyRulePerOrderBuyQuantityLimitRule;
  /**
   * @remarks
   * The traveler rules.
   */
  travelerRule?: TicketPageQueryProductResponseBodyDataProductsBuyRuleTravelerRule;
  static names(): { [key: string]: string } {
    return {
      aheadBuyTimePointRule: 'AheadBuyTimePointRule',
      contactRule: 'ContactRule',
      crossOrderBuyQuantityLimitRules: 'CrossOrderBuyQuantityLimitRules',
      perOrderBuyQuantityLimitRule: 'PerOrderBuyQuantityLimitRule',
      travelerRule: 'TravelerRule',
    };
  }

  static types(): { [key: string]: any } {
    return {
      aheadBuyTimePointRule: TicketPageQueryProductResponseBodyDataProductsBuyRuleAheadBuyTimePointRule,
      contactRule: TicketPageQueryProductResponseBodyDataProductsBuyRuleContactRule,
      crossOrderBuyQuantityLimitRules: { 'type': 'array', 'itemType': TicketPageQueryProductResponseBodyDataProductsBuyRuleCrossOrderBuyQuantityLimitRules },
      perOrderBuyQuantityLimitRule: TicketPageQueryProductResponseBodyDataProductsBuyRulePerOrderBuyQuantityLimitRule,
      travelerRule: TicketPageQueryProductResponseBodyDataProductsBuyRuleTravelerRule,
    };
  }

  validate() {
    if(this.aheadBuyTimePointRule && typeof (this.aheadBuyTimePointRule as any).validate === 'function') {
      (this.aheadBuyTimePointRule as any).validate();
    }
    if(this.contactRule && typeof (this.contactRule as any).validate === 'function') {
      (this.contactRule as any).validate();
    }
    if(Array.isArray(this.crossOrderBuyQuantityLimitRules)) {
      $dara.Model.validateArray(this.crossOrderBuyQuantityLimitRules);
    }
    if(this.perOrderBuyQuantityLimitRule && typeof (this.perOrderBuyQuantityLimitRule as any).validate === 'function') {
      (this.perOrderBuyQuantityLimitRule as any).validate();
    }
    if(this.travelerRule && typeof (this.travelerRule as any).validate === 'function') {
      (this.travelerRule as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class TicketPageQueryProductResponseBodyDataProductsRefundRuleRefundStageRulesFrom extends $dara.Model {
  /**
   * @remarks
   * The anchor type. Valid values: 1: Fixed time. 2: Selected travel date. 3: Ticketing time. 4: Expiration date.
   * 
   * @example
   * 1
   */
  anchor?: number;
  /**
   * @remarks
   * The fixed time. This parameter is required when Anchor is set to 1. Format: yyyy-MM-dd.
   * 
   * @example
   * 2026-01-01
   */
  fixedTime?: string;
  /**
   * @remarks
   * The time of the day for the offset. Format: HH:MM.
   * 
   * @example
   * 18:00
   */
  offsetDayOfTime?: string;
  /**
   * @remarks
   * The offset unit. An empty value indicates no offset. Valid values: 1: Days. 2: Hours. 3: Minutes.
   * 
   * @example
   * 1
   */
  offsetUnit?: number;
  /**
   * @remarks
   * The offset value.
   * 
   * @example
   * 1
   */
  offsetValue?: number;
  static names(): { [key: string]: string } {
    return {
      anchor: 'Anchor',
      fixedTime: 'FixedTime',
      offsetDayOfTime: 'OffsetDayOfTime',
      offsetUnit: 'OffsetUnit',
      offsetValue: 'OffsetValue',
    };
  }

  static types(): { [key: string]: any } {
    return {
      anchor: 'number',
      fixedTime: 'string',
      offsetDayOfTime: 'string',
      offsetUnit: 'number',
      offsetValue: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class TicketPageQueryProductResponseBodyDataProductsRefundRuleRefundStageRulesTo extends $dara.Model {
  /**
   * @remarks
   * The anchor type. Valid values: 1: Fixed time. 2: Selected travel date. 3: Ticketing time. 4: Expiration date.
   * 
   * @example
   * 1
   */
  anchor?: number;
  /**
   * @remarks
   * The fixed time. This parameter is required when Anchor is set to 1. Format: yyyy-MM-dd.
   * 
   * @example
   * 2026-01-01
   */
  fixedTime?: string;
  /**
   * @remarks
   * The time of the day for the offset. Format: HH:MM.
   * 
   * @example
   * 18:00
   */
  offsetDayOfTime?: string;
  /**
   * @remarks
   * The offset unit. An empty value indicates no offset. Valid values: 1: Days. 2: Hours. 3: Minutes.
   * 
   * @example
   * 1
   */
  offsetUnit?: number;
  /**
   * @remarks
   * The offset value.
   * 
   * @example
   * 1
   */
  offsetValue?: number;
  static names(): { [key: string]: string } {
    return {
      anchor: 'Anchor',
      fixedTime: 'FixedTime',
      offsetDayOfTime: 'OffsetDayOfTime',
      offsetUnit: 'OffsetUnit',
      offsetValue: 'OffsetValue',
    };
  }

  static types(): { [key: string]: any } {
    return {
      anchor: 'number',
      fixedTime: 'string',
      offsetDayOfTime: 'string',
      offsetUnit: 'number',
      offsetValue: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class TicketPageQueryProductResponseBodyDataProductsRefundRuleRefundStageRules extends $dara.Model {
  /**
   * @remarks
   * The fee value. The semantics are determined by the feeType parameter.
   * 
   * @example
   * 0.2056
   */
  fee?: number;
  /**
   * @remarks
   * The fee base. Valid values: 1 for single ticket and 2 for order.
   * 
   * @example
   * 1
   */
  feeBase?: number;
  /**
   * @remarks
   * The refund fee type. Valid values: 1 for percentage and 2 for fixed amount.
   * 
   * @example
   * 1
   */
  feeType?: number;
  /**
   * @remarks
   * The tier start time. A value of null indicates no limit.
   */
  from?: TicketPageQueryProductResponseBodyDataProductsRefundRuleRefundStageRulesFrom;
  /**
   * @remarks
   * The tier end time. A value of null indicates no limit.
   */
  to?: TicketPageQueryProductResponseBodyDataProductsRefundRuleRefundStageRulesTo;
  static names(): { [key: string]: string } {
    return {
      fee: 'Fee',
      feeBase: 'FeeBase',
      feeType: 'FeeType',
      from: 'From',
      to: 'To',
    };
  }

  static types(): { [key: string]: any } {
    return {
      fee: 'number',
      feeBase: 'number',
      feeType: 'number',
      from: TicketPageQueryProductResponseBodyDataProductsRefundRuleRefundStageRulesFrom,
      to: TicketPageQueryProductResponseBodyDataProductsRefundRuleRefundStageRulesTo,
    };
  }

  validate() {
    if(this.from && typeof (this.from as any).validate === 'function') {
      (this.from as any).validate();
    }
    if(this.to && typeof (this.to as any).validate === 'function') {
      (this.to as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class TicketPageQueryProductResponseBodyDataProductsRefundRule extends $dara.Model {
  /**
   * @remarks
   * The refund rules.
   */
  refundStageRules?: TicketPageQueryProductResponseBodyDataProductsRefundRuleRefundStageRules[];
  /**
   * @remarks
   * The refund type. Valid values: 1 for anytime refund, 2 for conditional refund, and 3 for non-refundable.
   * 
   * @example
   * 2
   */
  refundType?: number;
  static names(): { [key: string]: string } {
    return {
      refundStageRules: 'RefundStageRules',
      refundType: 'RefundType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      refundStageRules: { 'type': 'array', 'itemType': TicketPageQueryProductResponseBodyDataProductsRefundRuleRefundStageRules },
      refundType: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.refundStageRules)) {
      $dara.Model.validateArray(this.refundStageRules);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class TicketPageQueryProductResponseBodyDataProductsRegion extends $dara.Model {
  /**
   * @remarks
   * The area name.
   * 
   * @example
   * Standard area
   */
  name?: string;
  static names(): { [key: string]: string } {
    return {
      name: 'Name',
    };
  }

  static types(): { [key: string]: any } {
    return {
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

export class TicketPageQueryProductResponseBodyDataProductsSellerAgent extends $dara.Model {
  /**
   * @remarks
   * The store name.
   * 
   * @example
   * Fliggy Scenic Spot and Theme Park Flagship Store
   */
  agentName?: string;
  /**
   * @remarks
   * The store type. Valid values: 1 for self-operated, 2 for official flagship, and 3 for third-party. A value of null indicates empty.
   * 
   * @example
   * 1
   */
  agentType?: number;
  static names(): { [key: string]: string } {
    return {
      agentName: 'AgentName',
      agentType: 'AgentType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      agentName: 'string',
      agentType: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class TicketPageQueryProductResponseBodyDataProductsSession extends $dara.Model {
  /**
   * @remarks
   * The session end time.
   * 
   * @example
   * 12:00
   */
  sessionEndTime?: string;
  /**
   * @remarks
   * The session name.
   * 
   * @example
   * 08:00-12:00
   */
  sessionName?: string;
  /**
   * @remarks
   * The session start time.
   * 
   * @example
   * 08:00
   */
  sessionStartTime?: string;
  static names(): { [key: string]: string } {
    return {
      sessionEndTime: 'SessionEndTime',
      sessionName: 'SessionName',
      sessionStartTime: 'SessionStartTime',
    };
  }

  static types(): { [key: string]: any } {
    return {
      sessionEndTime: 'string',
      sessionName: 'string',
      sessionStartTime: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class TicketPageQueryProductResponseBodyDataProductsSpu extends $dara.Model {
  /**
   * @remarks
   * The primary type name.
   * 
   * @example
   * Admission ticket
   */
  primaryTypeName?: string;
  /**
   * @remarks
   * The reservation details.
   * 
   * @example
   * Ticket level calendar details
   */
  reserveDetail?: string;
  /**
   * @remarks
   * The reservation title.
   * 
   * @example
   * Ticket level calendar description
   */
  reserveTitle?: string;
  /**
   * @remarks
   * The secondary type name.
   * 
   * @example
   * Primary admission ticket
   */
  secondaryTypeName?: string;
  /**
   * @remarks
   * The charge item ID.
   * 
   * @example
   * 3507
   */
  spuId?: number;
  /**
   * @remarks
   * The charge item name.
   * 
   * @example
   * 1-Day Ticket
   */
  spuName?: string;
  static names(): { [key: string]: string } {
    return {
      primaryTypeName: 'PrimaryTypeName',
      reserveDetail: 'ReserveDetail',
      reserveTitle: 'ReserveTitle',
      secondaryTypeName: 'SecondaryTypeName',
      spuId: 'SpuId',
      spuName: 'SpuName',
    };
  }

  static types(): { [key: string]: any } {
    return {
      primaryTypeName: 'string',
      reserveDetail: 'string',
      reserveTitle: 'string',
      secondaryTypeName: 'string',
      spuId: 'number',
      spuName: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class TicketPageQueryProductResponseBodyDataProductsTicketKind extends $dara.Model {
  /**
   * @remarks
   * The description.
   * 
   * @example
   * Applicable to visitors aged 18 to 59, inclusive
   */
  description?: string;
  /**
   * @remarks
   * The ticket type ID.
   * 
   * @example
   * 60484007
   */
  id?: number;
  /**
   * @remarks
   * The ticket type name.
   * 
   * @example
   * Adult ticket
   */
  name?: string;
  static names(): { [key: string]: string } {
    return {
      description: 'Description',
      id: 'Id',
      name: 'Name',
    };
  }

  static types(): { [key: string]: any } {
    return {
      description: 'string',
      id: 'number',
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

export class TicketPageQueryProductResponseBodyDataProductsUseRuleEffectTimePointRule extends $dara.Model {
  /**
   * @remarks
   * The anchor type. Valid values: 1: Fixed time. 2: Selected travel date. 3: Ticketing time. 4: Expiration date.
   * 
   * @example
   * 1
   */
  anchor?: number;
  /**
   * @remarks
   * The fixed time. This parameter is required when Anchor is set to 1. Format: yyyy-MM-dd.
   * 
   * @example
   * 2026-01-01
   */
  fixedTime?: string;
  /**
   * @remarks
   * The time of the day for the offset. Format: HH:MM.
   * 
   * @example
   * 18:00
   */
  offsetDayOfTime?: string;
  /**
   * @remarks
   * The offset unit. An empty value indicates no offset. Valid values: 1: Days. 2: Hours. 3: Minutes.
   * 
   * @example
   * 1
   */
  offsetUnit?: number;
  /**
   * @remarks
   * The offset value.
   * 
   * @example
   * 1
   */
  offsetValue?: number;
  static names(): { [key: string]: string } {
    return {
      anchor: 'Anchor',
      fixedTime: 'FixedTime',
      offsetDayOfTime: 'OffsetDayOfTime',
      offsetUnit: 'OffsetUnit',
      offsetValue: 'OffsetValue',
    };
  }

  static types(): { [key: string]: any } {
    return {
      anchor: 'number',
      fixedTime: 'string',
      offsetDayOfTime: 'string',
      offsetUnit: 'number',
      offsetValue: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class TicketPageQueryProductResponseBodyDataProductsUseRuleEntryTimePeriods extends $dara.Model {
  /**
   * @remarks
   * The start time.
   * 
   * @example
   * 08:00
   */
  beginTime?: string;
  /**
   * @remarks
   * The end time.
   * 
   * @example
   * 17:00
   */
  endTime?: string;
  static names(): { [key: string]: string } {
    return {
      beginTime: 'BeginTime',
      endTime: 'EndTime',
    };
  }

  static types(): { [key: string]: any } {
    return {
      beginTime: 'string',
      endTime: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class TicketPageQueryProductResponseBodyDataProductsUseRuleEntryWithVoucherRule extends $dara.Model {
  /**
   * @remarks
   * The supplementary information for the voucher.
   * 
   * @example
   * Enter with a QR code
   */
  voucherRemark?: string;
  /**
   * @remarks
   * The voucher types.
   * 
   * @example
   * [1]
   */
  voucherTypes?: number[];
  static names(): { [key: string]: string } {
    return {
      voucherRemark: 'VoucherRemark',
      voucherTypes: 'VoucherTypes',
    };
  }

  static types(): { [key: string]: any } {
    return {
      voucherRemark: 'string',
      voucherTypes: { 'type': 'array', 'itemType': 'number' },
    };
  }

  validate() {
    if(Array.isArray(this.voucherTypes)) {
      $dara.Model.validateArray(this.voucherTypes);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class TicketPageQueryProductResponseBodyDataProductsUseRulePickupsRule extends $dara.Model {
  /**
   * @remarks
   * The list of ticket collection addresses.
   * 
   * @example
   * Scenic area visitor center
   */
  pickupsAddress?: string;
  /**
   * @remarks
   * The supplementary information for the voucher.
   * 
   * @example
   * Collect tickets with SMS
   */
  voucherRemark?: string;
  /**
   * @remarks
   * The voucher types.
   * 
   * @example
   * [1]
   */
  voucherTypes?: number[];
  static names(): { [key: string]: string } {
    return {
      pickupsAddress: 'PickupsAddress',
      voucherRemark: 'VoucherRemark',
      voucherTypes: 'VoucherTypes',
    };
  }

  static types(): { [key: string]: any } {
    return {
      pickupsAddress: 'string',
      voucherRemark: 'string',
      voucherTypes: { 'type': 'array', 'itemType': 'number' },
    };
  }

  validate() {
    if(Array.isArray(this.voucherTypes)) {
      $dara.Model.validateArray(this.voucherTypes);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class TicketPageQueryProductResponseBodyDataProductsUseRuleValidityPeriodRuleFrom extends $dara.Model {
  /**
   * @remarks
   * The anchor type. Valid values: 1: Fixed time. 2: Selected travel date. 3: Ticketing time. 4: Expiration date.
   * 
   * @example
   * 1
   */
  anchor?: number;
  /**
   * @remarks
   * The fixed time. This parameter is required when Anchor is set to 1. Format: yyyy-MM-dd.
   * 
   * @example
   * 2026-01-01
   */
  fixedTime?: string;
  /**
   * @remarks
   * The time of the day for the offset. Format: HH:MM.
   * 
   * @example
   * 18:00
   */
  offsetDayOfTime?: string;
  /**
   * @remarks
   * The offset unit. An empty value indicates no offset. Valid values: 1: Days. 2: Hours. 3: Minutes.
   * 
   * @example
   * 1
   */
  offsetUnit?: number;
  /**
   * @remarks
   * The offset value.
   * 
   * @example
   * 1
   */
  offsetValue?: number;
  static names(): { [key: string]: string } {
    return {
      anchor: 'Anchor',
      fixedTime: 'FixedTime',
      offsetDayOfTime: 'OffsetDayOfTime',
      offsetUnit: 'OffsetUnit',
      offsetValue: 'OffsetValue',
    };
  }

  static types(): { [key: string]: any } {
    return {
      anchor: 'number',
      fixedTime: 'string',
      offsetDayOfTime: 'string',
      offsetUnit: 'number',
      offsetValue: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class TicketPageQueryProductResponseBodyDataProductsUseRuleValidityPeriodRuleTo extends $dara.Model {
  /**
   * @remarks
   * The anchor type. Valid values: 1: Fixed time. 2: Selected travel date. 3: Ticketing time. 4: Expiration date.
   * 
   * @example
   * 1
   */
  anchor?: number;
  /**
   * @remarks
   * The fixed time. This parameter is required when Anchor is set to 1. Format: yyyy-MM-dd.
   * 
   * @example
   * 2026-01-01
   */
  fixedTime?: string;
  /**
   * @remarks
   * The time of the day for the offset. Format: HH:MM.
   * 
   * @example
   * 18:00
   */
  offsetDayOfTime?: string;
  /**
   * @remarks
   * The offset unit. An empty value indicates no offset. Valid values: 1: Days. 2: Hours. 3: Minutes.
   * 
   * @example
   * 1
   */
  offsetUnit?: number;
  /**
   * @remarks
   * The offset value.
   * 
   * @example
   * 1
   */
  offsetValue?: number;
  static names(): { [key: string]: string } {
    return {
      anchor: 'Anchor',
      fixedTime: 'FixedTime',
      offsetDayOfTime: 'OffsetDayOfTime',
      offsetUnit: 'OffsetUnit',
      offsetValue: 'OffsetValue',
    };
  }

  static types(): { [key: string]: any } {
    return {
      anchor: 'number',
      fixedTime: 'string',
      offsetDayOfTime: 'string',
      offsetUnit: 'number',
      offsetValue: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class TicketPageQueryProductResponseBodyDataProductsUseRuleValidityPeriodRule extends $dara.Model {
  /**
   * @remarks
   * The available days of the week. Valid values: 1 to 7, where 1 represents Monday and 7 represents Sunday.
   * 
   * @example
   * [1, 2, 3, 4, 5, 6, 7]
   */
  availableWeeks?: number[];
  /**
   * @remarks
   * The start of the validity period. An empty value indicates negative infinity.
   */
  from?: TicketPageQueryProductResponseBodyDataProductsUseRuleValidityPeriodRuleFrom;
  /**
   * @remarks
   * The end of the validity period. An empty value indicates positive infinity.
   */
  to?: TicketPageQueryProductResponseBodyDataProductsUseRuleValidityPeriodRuleTo;
  /**
   * @remarks
   * The unavailable dates in the yyyy-MM-dd format.
   * 
   * @example
   * ["2026-01-01"]
   */
  unavailableDates?: string[];
  static names(): { [key: string]: string } {
    return {
      availableWeeks: 'AvailableWeeks',
      from: 'From',
      to: 'To',
      unavailableDates: 'UnavailableDates',
    };
  }

  static types(): { [key: string]: any } {
    return {
      availableWeeks: { 'type': 'array', 'itemType': 'number' },
      from: TicketPageQueryProductResponseBodyDataProductsUseRuleValidityPeriodRuleFrom,
      to: TicketPageQueryProductResponseBodyDataProductsUseRuleValidityPeriodRuleTo,
      unavailableDates: { 'type': 'array', 'itemType': 'string' },
    };
  }

  validate() {
    if(Array.isArray(this.availableWeeks)) {
      $dara.Model.validateArray(this.availableWeeks);
    }
    if(this.from && typeof (this.from as any).validate === 'function') {
      (this.from as any).validate();
    }
    if(this.to && typeof (this.to as any).validate === 'function') {
      (this.to as any).validate();
    }
    if(Array.isArray(this.unavailableDates)) {
      $dara.Model.validateArray(this.unavailableDates);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class TicketPageQueryProductResponseBodyDataProductsUseRule extends $dara.Model {
  /**
   * @remarks
   * The effective period point rule.
   */
  effectTimePointRule?: TicketPageQueryProductResponseBodyDataProductsUseRuleEffectTimePointRule;
  /**
   * @remarks
   * The entry address.
   * 
   * @example
   * Main entrance of the scenic area
   */
  entryAddress?: string;
  /**
   * @remarks
   * The entry instructions.
   * 
   * @example
   * Make a ticket collection reservation at the manual service station next to the Hong Kong Disneyland Resort ticket office 2 hours before entry. Service hours are from 10:00 AM to 8:30 PM
   */
  entryRemark?: string;
  /**
   * @remarks
   * The entry time periods.
   */
  entryTimePeriods?: TicketPageQueryProductResponseBodyDataProductsUseRuleEntryTimePeriods[];
  /**
   * @remarks
   * The entry method. Valid values: 1: Ticket collection. 2: Voucher entry.
   * 
   * @example
   * 1
   */
  entryType?: number;
  /**
   * @remarks
   * The voucher entry rules.
   */
  entryWithVoucherRule?: TicketPageQueryProductResponseBodyDataProductsUseRuleEntryWithVoucherRule;
  /**
   * @remarks
   * Specifies whether group assembly is required for entry.
   * 
   * @example
   * true
   */
  needAssemble?: boolean;
  /**
   * @remarks
   * Specifies whether advance booking is required for entry.
   * 
   * @example
   * true
   */
  needPrebook?: boolean;
  /**
   * @remarks
   * Other precautions.
   * 
   * @example
   * Bring a valid ID card
   */
  otherNote?: string;
  /**
   * @remarks
   * The ticket collection rules.
   */
  pickupsRule?: TicketPageQueryProductResponseBodyDataProductsUseRulePickupsRule;
  /**
   * @remarks
   * The validity period rules.
   */
  validityPeriodRule?: TicketPageQueryProductResponseBodyDataProductsUseRuleValidityPeriodRule;
  static names(): { [key: string]: string } {
    return {
      effectTimePointRule: 'EffectTimePointRule',
      entryAddress: 'EntryAddress',
      entryRemark: 'EntryRemark',
      entryTimePeriods: 'EntryTimePeriods',
      entryType: 'EntryType',
      entryWithVoucherRule: 'EntryWithVoucherRule',
      needAssemble: 'NeedAssemble',
      needPrebook: 'NeedPrebook',
      otherNote: 'OtherNote',
      pickupsRule: 'PickupsRule',
      validityPeriodRule: 'ValidityPeriodRule',
    };
  }

  static types(): { [key: string]: any } {
    return {
      effectTimePointRule: TicketPageQueryProductResponseBodyDataProductsUseRuleEffectTimePointRule,
      entryAddress: 'string',
      entryRemark: 'string',
      entryTimePeriods: { 'type': 'array', 'itemType': TicketPageQueryProductResponseBodyDataProductsUseRuleEntryTimePeriods },
      entryType: 'number',
      entryWithVoucherRule: TicketPageQueryProductResponseBodyDataProductsUseRuleEntryWithVoucherRule,
      needAssemble: 'boolean',
      needPrebook: 'boolean',
      otherNote: 'string',
      pickupsRule: TicketPageQueryProductResponseBodyDataProductsUseRulePickupsRule,
      validityPeriodRule: TicketPageQueryProductResponseBodyDataProductsUseRuleValidityPeriodRule,
    };
  }

  validate() {
    if(this.effectTimePointRule && typeof (this.effectTimePointRule as any).validate === 'function') {
      (this.effectTimePointRule as any).validate();
    }
    if(Array.isArray(this.entryTimePeriods)) {
      $dara.Model.validateArray(this.entryTimePeriods);
    }
    if(this.entryWithVoucherRule && typeof (this.entryWithVoucherRule as any).validate === 'function') {
      (this.entryWithVoucherRule as any).validate();
    }
    if(this.pickupsRule && typeof (this.pickupsRule as any).validate === 'function') {
      (this.pickupsRule as any).validate();
    }
    if(this.validityPeriodRule && typeof (this.validityPeriodRule as any).validate === 'function') {
      (this.validityPeriodRule as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class TicketPageQueryProductResponseBodyDataProducts extends $dara.Model {
  /**
   * @remarks
   * The booking type. Valid values: 1: Validity period type. 2: Reservation type.
   * 
   * @example
   * 2
   */
  bookingType?: number;
  /**
   * @remarks
   * The product purchase rules.
   */
  buyRule?: TicketPageQueryProductResponseBodyDataProductsBuyRule;
  /**
   * @remarks
   * The cost inclusion remark.
   * 
   * @example
   * Includes one main admission ticket to the scenic area
   */
  costIncludeRemark?: string;
  /**
   * @remarks
   * The ticket issuance guarantee duration in minutes.
   * 
   * @example
   * 120
   */
  deliverGuaranteeMinutes?: number;
  /**
   * @remarks
   * The product description.
   * 
   * @example
   * West Lake cruise adult ticket, including tea and snacks
   */
  description?: string;
  /**
   * @remarks
   * The product images.
   * 
   * @example
   * ["https://example.com/detail1.jpg"]
   */
  images?: string[];
  /**
   * @remarks
   * The invoice issuer type. Valid values: 1: Alitrip. 2: Merchant.
   * 
   * @example
   * 2
   */
  invoiceIssuerType?: number;
  /**
   * @remarks
   * The payment time limit in minutes.
   * 
   * @example
   * 20
   */
  paymentLimitMinutes?: number;
  /**
   * @remarks
   * The product ID.
   * 
   * @example
   * 123456
   */
  productId?: string;
  /**
   * @remarks
   * The product name.
   * 
   * @example
   * West Lake Cruise Adult Ticket
   */
  productName?: string;
  /**
   * @remarks
   * The product refund rule.
   */
  refundRule?: TicketPageQueryProductResponseBodyDataProductsRefundRule;
  /**
   * @remarks
   * The area.
   */
  region?: TicketPageQueryProductResponseBodyDataProductsRegion;
  /**
   * @remarks
   * The scenic spot ID.
   * 
   * @example
   * 123456
   */
  scenicId?: number;
  /**
   * @remarks
   * The store information.
   */
  sellerAgent?: TicketPageQueryProductResponseBodyDataProductsSellerAgent;
  /**
   * @remarks
   * The session.
   */
  session?: TicketPageQueryProductResponseBodyDataProductsSession;
  /**
   * @remarks
   * The settlement price calculation method. Valid values: 1: Suggested retail price. 2: Distribution price.
   * 
   * @example
   * 1
   */
  settlePriceCalculateType?: number;
  /**
   * @remarks
   * The charge item.
   */
  spu?: TicketPageQueryProductResponseBodyDataProductsSpu;
  /**
   * @remarks
   * The ticket type.
   */
  ticketKind?: TicketPageQueryProductResponseBodyDataProductsTicketKind;
  /**
   * @remarks
   * The product usage rules.
   */
  useRule?: TicketPageQueryProductResponseBodyDataProductsUseRule;
  static names(): { [key: string]: string } {
    return {
      bookingType: 'BookingType',
      buyRule: 'BuyRule',
      costIncludeRemark: 'CostIncludeRemark',
      deliverGuaranteeMinutes: 'DeliverGuaranteeMinutes',
      description: 'Description',
      images: 'Images',
      invoiceIssuerType: 'InvoiceIssuerType',
      paymentLimitMinutes: 'PaymentLimitMinutes',
      productId: 'ProductId',
      productName: 'ProductName',
      refundRule: 'RefundRule',
      region: 'Region',
      scenicId: 'ScenicId',
      sellerAgent: 'SellerAgent',
      session: 'Session',
      settlePriceCalculateType: 'SettlePriceCalculateType',
      spu: 'Spu',
      ticketKind: 'TicketKind',
      useRule: 'UseRule',
    };
  }

  static types(): { [key: string]: any } {
    return {
      bookingType: 'number',
      buyRule: TicketPageQueryProductResponseBodyDataProductsBuyRule,
      costIncludeRemark: 'string',
      deliverGuaranteeMinutes: 'number',
      description: 'string',
      images: { 'type': 'array', 'itemType': 'string' },
      invoiceIssuerType: 'number',
      paymentLimitMinutes: 'number',
      productId: 'string',
      productName: 'string',
      refundRule: TicketPageQueryProductResponseBodyDataProductsRefundRule,
      region: TicketPageQueryProductResponseBodyDataProductsRegion,
      scenicId: 'number',
      sellerAgent: TicketPageQueryProductResponseBodyDataProductsSellerAgent,
      session: TicketPageQueryProductResponseBodyDataProductsSession,
      settlePriceCalculateType: 'number',
      spu: TicketPageQueryProductResponseBodyDataProductsSpu,
      ticketKind: TicketPageQueryProductResponseBodyDataProductsTicketKind,
      useRule: TicketPageQueryProductResponseBodyDataProductsUseRule,
    };
  }

  validate() {
    if(this.buyRule && typeof (this.buyRule as any).validate === 'function') {
      (this.buyRule as any).validate();
    }
    if(Array.isArray(this.images)) {
      $dara.Model.validateArray(this.images);
    }
    if(this.refundRule && typeof (this.refundRule as any).validate === 'function') {
      (this.refundRule as any).validate();
    }
    if(this.region && typeof (this.region as any).validate === 'function') {
      (this.region as any).validate();
    }
    if(this.sellerAgent && typeof (this.sellerAgent as any).validate === 'function') {
      (this.sellerAgent as any).validate();
    }
    if(this.session && typeof (this.session as any).validate === 'function') {
      (this.session as any).validate();
    }
    if(this.spu && typeof (this.spu as any).validate === 'function') {
      (this.spu as any).validate();
    }
    if(this.ticketKind && typeof (this.ticketKind as any).validate === 'function') {
      (this.ticketKind as any).validate();
    }
    if(this.useRule && typeof (this.useRule as any).validate === 'function') {
      (this.useRule as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class TicketPageQueryProductResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The product list.
   */
  products?: TicketPageQueryProductResponseBodyDataProducts[];
  /**
   * @remarks
   * The total count.
   * 
   * @example
   * 100
   */
  totalSize?: number;
  static names(): { [key: string]: string } {
    return {
      products: 'Products',
      totalSize: 'TotalSize',
    };
  }

  static types(): { [key: string]: any } {
    return {
      products: { 'type': 'array', 'itemType': TicketPageQueryProductResponseBodyDataProducts },
      totalSize: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.products)) {
      $dara.Model.validateArray(this.products);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class TicketPageQueryProductResponseBody extends $dara.Model {
  /**
   * @remarks
   * The data.
   */
  data?: TicketPageQueryProductResponseBodyData;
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
      data: TicketPageQueryProductResponseBodyData,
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

