// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class TicketQueryProductResponseBodyDataProductBuyRuleAheadBuyTimePointRule extends $dara.Model {
  /**
   * @remarks
   * The anchor type. Valid values: 1: fixed time, 2: selected travel date, 3: ticketing time, 4: validity expiration date.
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
   * The time of day for the offset. Format: HH:MM.
   * 
   * @example
   * 18:00
   */
  offsetDayOfTime?: string;
  /**
   * @remarks
   * The offset unit. An empty value indicates no offset. Valid values: 1: days, 2: hours, 3: minutes.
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

export class TicketQueryProductResponseBodyDataProductBuyRuleContactRuleContactFieldRule extends $dara.Model {
  /**
   * @remarks
   * Specifies whether the ID document is required.
   * 
   * @example
   * true
   */
  certificate?: boolean;
  /**
   * @remarks
   * The supported ID document types. Valid values: 1: ID card, 2: passport, 3: student ID, 4: military ID, 5: Home Return Permit, 6: Mainland Travel Permit for Taiwan Residents, 7: Exit-Entry Permit for Travelling to and from Hong Kong and Macao, 8: International Seafarer Certificate, 9: Foreign Permanent Resident ID Card, 10: police officer ID, 11: soldier ID, 12: Exit-Entry Permit for Travelling to Taiwan, 13: Exit-Entry Permit for Taiwan, 14: household register, 15: birth certificate, 16: driver\"s license, 17: Residence Permit for Hong Kong and Macao Residents, 18: Residence Permit for Taiwan Residents, 1000: other.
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
   * Specifies whether the first name in English is required.
   * 
   * @example
   * false
   */
  firstName?: boolean;
  /**
   * @remarks
   * Specifies whether the last name in English is required.
   * 
   * @example
   * false
   */
  lastName?: boolean;
  /**
   * @remarks
   * Specifies whether the mobile number is required.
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

export class TicketQueryProductResponseBodyDataProductBuyRuleContactRule extends $dara.Model {
  /**
   * @remarks
   * The contact field rule.
   */
  contactFieldRule?: TicketQueryProductResponseBodyDataProductBuyRuleContactRuleContactFieldRule;
  static names(): { [key: string]: string } {
    return {
      contactFieldRule: 'ContactFieldRule',
    };
  }

  static types(): { [key: string]: any } {
    return {
      contactFieldRule: TicketQueryProductResponseBodyDataProductBuyRuleContactRuleContactFieldRule,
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

export class TicketQueryProductResponseBodyDataProductBuyRuleCrossOrderBuyQuantityLimitRules extends $dara.Model {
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
   * The number of limit days. This parameter is specified when the limit period is set to custom days.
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

export class TicketQueryProductResponseBodyDataProductBuyRulePerOrderBuyQuantityLimitRule extends $dara.Model {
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

export class TicketQueryProductResponseBodyDataProductBuyRuleTravelerRuleCrowdLimitRules extends $dara.Model {
  /**
   * @remarks
   * The base time type for age calculation. Valid values: 1: order date, 2: travel date.
   * 
   * @example
   * 2
   */
  ageBaseTimeType?: number;
  /**
   * @remarks
   * The age calculation method. Valid values: 1: by birthday, 2: by year.
   * 
   * @example
   * 1
   */
  ageCalculateType?: number;
  /**
   * @remarks
   * The maximum age for the limit range. A value of null indicates no limit.
   * 
   * @example
   * 65
   */
  ageMax?: number;
  /**
   * @remarks
   * The minimum age for the limit range. A value of null indicates no limit.
   * 
   * @example
   * 18
   */
  ageMin?: number;
  /**
   * @remarks
   * The crowd name.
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

export class TicketQueryProductResponseBodyDataProductBuyRuleTravelerRuleCrowdQuantityLimits extends $dara.Model {
  /**
   * @remarks
   * The crowd name.
   * 
   * @example
   * Adult ticket
   */
  name?: string;
  /**
   * @remarks
   * The quantity limits for crowds.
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

export class TicketQueryProductResponseBodyDataProductBuyRuleTravelerRuleTravelerFieldRule extends $dara.Model {
  /**
   * @remarks
   * Specifies whether the traveler date of birth is required.
   * 
   * @example
   * false
   */
  birthday?: boolean;
  /**
   * @remarks
   * Specifies whether the ID document is required.
   * 
   * @example
   * true
   */
  certificate?: boolean;
  /**
   * @remarks
   * The supported ID document types. Valid values: 1: ID card, 2: passport, 3: student ID, 4: military ID, 5: Home Return Permit, 6: Mainland Travel Permit for Taiwan Residents, 7: Exit-Entry Permit for Travelling to and from Hong Kong and Macao, 8: International Seafarer Certificate, 9: Foreign Permanent Resident ID Card, 10: police officer ID, 11: soldier ID, 12: Exit-Entry Permit for Travelling to Taiwan, 13: Exit-Entry Permit for Taiwan, 14: household register, 15: birth certificate, 16: driver\"s license, 17: Residence Permit for Hong Kong and Macao Residents, 18: Residence Permit for Taiwan Residents, 1000: other.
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
   * Specifies whether the traveler first name in English is required.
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
   * Specifies whether the traveler last name in English is required.
   * 
   * @example
   * false
   */
  lastName?: boolean;
  /**
   * @remarks
   * Specifies whether the traveler mobile number is required.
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

export class TicketQueryProductResponseBodyDataProductBuyRuleTravelerRule extends $dara.Model {
  /**
   * @remarks
   * The crowd limit rules.
   */
  crowdLimitRules?: TicketQueryProductResponseBodyDataProductBuyRuleTravelerRuleCrowdLimitRules[];
  /**
   * @remarks
   * The quantity limits for crowds.
   */
  crowdQuantityLimits?: TicketQueryProductResponseBodyDataProductBuyRuleTravelerRuleCrowdQuantityLimits[];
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
   * The traveler field rule.
   */
  travelerFieldRule?: TicketQueryProductResponseBodyDataProductBuyRuleTravelerRuleTravelerFieldRule;
  /**
   * @remarks
   * The dimension for filling in traveler information. Valid values: 1: order dimension, 2: copy dimension.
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
      crowdLimitRules: { 'type': 'array', 'itemType': TicketQueryProductResponseBodyDataProductBuyRuleTravelerRuleCrowdLimitRules },
      crowdQuantityLimits: { 'type': 'array', 'itemType': TicketQueryProductResponseBodyDataProductBuyRuleTravelerRuleCrowdQuantityLimits },
      needFillTraveler: 'boolean',
      travelerFieldRule: TicketQueryProductResponseBodyDataProductBuyRuleTravelerRuleTravelerFieldRule,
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

export class TicketQueryProductResponseBodyDataProductBuyRule extends $dara.Model {
  /**
   * @remarks
   * The advance purchase time rule.
   */
  aheadBuyTimePointRule?: TicketQueryProductResponseBodyDataProductBuyRuleAheadBuyTimePointRule;
  /**
   * @remarks
   * The contact rule.
   */
  contactRule?: TicketQueryProductResponseBodyDataProductBuyRuleContactRule;
  /**
   * @remarks
   * The cross-order purchase quantity limit rules.
   */
  crossOrderBuyQuantityLimitRules?: TicketQueryProductResponseBodyDataProductBuyRuleCrossOrderBuyQuantityLimitRules[];
  /**
   * @remarks
   * The per-order purchase quantity limit rule.
   */
  perOrderBuyQuantityLimitRule?: TicketQueryProductResponseBodyDataProductBuyRulePerOrderBuyQuantityLimitRule;
  /**
   * @remarks
   * The traveler rule.
   */
  travelerRule?: TicketQueryProductResponseBodyDataProductBuyRuleTravelerRule;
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
      aheadBuyTimePointRule: TicketQueryProductResponseBodyDataProductBuyRuleAheadBuyTimePointRule,
      contactRule: TicketQueryProductResponseBodyDataProductBuyRuleContactRule,
      crossOrderBuyQuantityLimitRules: { 'type': 'array', 'itemType': TicketQueryProductResponseBodyDataProductBuyRuleCrossOrderBuyQuantityLimitRules },
      perOrderBuyQuantityLimitRule: TicketQueryProductResponseBodyDataProductBuyRulePerOrderBuyQuantityLimitRule,
      travelerRule: TicketQueryProductResponseBodyDataProductBuyRuleTravelerRule,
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

export class TicketQueryProductResponseBodyDataProductRefundRuleRefundStageRulesFrom extends $dara.Model {
  /**
   * @remarks
   * The anchor type. Valid values: 1: fixed time, 2: selected travel date, 3: ticketing time, 4: validity expiration date.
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
   * The time of day for the offset. Format: HH:MM.
   * 
   * @example
   * 18:00
   */
  offsetDayOfTime?: string;
  /**
   * @remarks
   * The offset unit. An empty value indicates no offset. Valid values: 1: days, 2: hours, 3: minutes.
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

export class TicketQueryProductResponseBodyDataProductRefundRuleRefundStageRulesTo extends $dara.Model {
  /**
   * @remarks
   * The anchor type. Valid values: 1: fixed time, 2: selected travel date, 3: ticketing time, 4: validity expiration date.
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
   * The time of day for the offset. Format: HH:MM.
   * 
   * @example
   * 18:00
   */
  offsetDayOfTime?: string;
  /**
   * @remarks
   * The offset unit. An empty value indicates no offset. Valid values: 1: days, 2: hours, 3: minutes.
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

export class TicketQueryProductResponseBodyDataProductRefundRuleRefundStageRules extends $dara.Model {
  /**
   * @remarks
   * The fee value. The semantics are determined by FeeType.
   * 
   * @example
   * 0.2056
   */
  fee?: number;
  /**
   * @remarks
   * The fee base. Valid values: 1: Single ticket. 2: Order.
   * 
   * @example
   * 1
   */
  feeBase?: number;
  /**
   * @remarks
   * The refund fee type. Valid values: 1: Percentage. 2: Fixed amount.
   * 
   * @example
   * 1
   */
  feeType?: number;
  /**
   * @remarks
   * The start time of the stage. A value of null indicates no limit.
   */
  from?: TicketQueryProductResponseBodyDataProductRefundRuleRefundStageRulesFrom;
  /**
   * @remarks
   * The end time of the stage. A value of null indicates no limit.
   */
  to?: TicketQueryProductResponseBodyDataProductRefundRuleRefundStageRulesTo;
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
      from: TicketQueryProductResponseBodyDataProductRefundRuleRefundStageRulesFrom,
      to: TicketQueryProductResponseBodyDataProductRefundRuleRefundStageRulesTo,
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

export class TicketQueryProductResponseBodyDataProductRefundRule extends $dara.Model {
  /**
   * @remarks
   * The refund rules.
   */
  refundStageRules?: TicketQueryProductResponseBodyDataProductRefundRuleRefundStageRules[];
  /**
   * @remarks
   * The refund type. Valid values: 1: Refundable at any time. 2: Conditionally refundable. 3: Non-refundable.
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
      refundStageRules: { 'type': 'array', 'itemType': TicketQueryProductResponseBodyDataProductRefundRuleRefundStageRules },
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

export class TicketQueryProductResponseBodyDataProductRegion extends $dara.Model {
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

export class TicketQueryProductResponseBodyDataProductSellerAgent extends $dara.Model {
  /**
   * @remarks
   * The store name.
   * 
   * @example
   * Fliggy Scenic Area and Theme Park Flagship Store
   */
  agentName?: string;
  /**
   * @remarks
   * The store type. Valid values: 1: Self-operated. 2: Official flagship. 3: Third-party. A value of null indicates empty.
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

export class TicketQueryProductResponseBodyDataProductSession extends $dara.Model {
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

export class TicketQueryProductResponseBodyDataProductSpu extends $dara.Model {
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
   * Ticket tier calendar details
   */
  reserveDetail?: string;
  /**
   * @remarks
   * The reservation title.
   * 
   * @example
   * Ticket tier calendar description
   */
  reserveTitle?: string;
  /**
   * @remarks
   * The secondary type name.
   * 
   * @example
   * Main admission ticket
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

export class TicketQueryProductResponseBodyDataProductTicketKind extends $dara.Model {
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

export class TicketQueryProductResponseBodyDataProductUseRuleEffectTimePointRule extends $dara.Model {
  /**
   * @remarks
   * The anchor type. Valid values: 1: fixed time, 2: selected travel date, 3: ticketing time, 4: validity expiration date.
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
   * The time of day for the offset. Format: HH:MM.
   * 
   * @example
   * 18:00
   */
  offsetDayOfTime?: string;
  /**
   * @remarks
   * The offset unit. An empty value indicates no offset. Valid values: 1: days, 2: hours, 3: minutes.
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

export class TicketQueryProductResponseBodyDataProductUseRuleEntryTimePeriods extends $dara.Model {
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

export class TicketQueryProductResponseBodyDataProductUseRuleEntryWithVoucherRule extends $dara.Model {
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

export class TicketQueryProductResponseBodyDataProductUseRulePickupsRule extends $dara.Model {
  /**
   * @remarks
   * The list of ticket pickup addresses.
   * 
   * @example
   * Visitor center of the scenic area
   */
  pickupsAddress?: string;
  /**
   * @remarks
   * The supplementary information for the voucher.
   * 
   * @example
   * Pick up tickets with an SMS message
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

export class TicketQueryProductResponseBodyDataProductUseRuleValidityPeriodRuleFrom extends $dara.Model {
  /**
   * @remarks
   * The anchor type. Valid values: 1: fixed time, 2: selected travel date, 3: ticketing time, 4: validity expiration date.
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
   * The time of day for the offset. Format: HH:MM.
   * 
   * @example
   * 18:00
   */
  offsetDayOfTime?: string;
  /**
   * @remarks
   * The offset unit. An empty value indicates no offset. Valid values: 1: days, 2: hours, 3: minutes.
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

export class TicketQueryProductResponseBodyDataProductUseRuleValidityPeriodRuleTo extends $dara.Model {
  /**
   * @remarks
   * The anchor type. Valid values: 1: fixed time, 2: selected travel date, 3: ticketing time, 4: validity expiration date.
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
   * The time of day for the offset. Format: HH:MM.
   * 
   * @example
   * 18:00
   */
  offsetDayOfTime?: string;
  /**
   * @remarks
   * The offset unit. An empty value indicates no offset. Valid values: 1: days, 2: hours, 3: minutes.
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

export class TicketQueryProductResponseBodyDataProductUseRuleValidityPeriodRule extends $dara.Model {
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
  from?: TicketQueryProductResponseBodyDataProductUseRuleValidityPeriodRuleFrom;
  /**
   * @remarks
   * The end of the validity period. An empty value indicates positive infinity.
   */
  to?: TicketQueryProductResponseBodyDataProductUseRuleValidityPeriodRuleTo;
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
      from: TicketQueryProductResponseBodyDataProductUseRuleValidityPeriodRuleFrom,
      to: TicketQueryProductResponseBodyDataProductUseRuleValidityPeriodRuleTo,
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

export class TicketQueryProductResponseBodyDataProductUseRule extends $dara.Model {
  /**
   * @remarks
   * The effective period point rule.
   */
  effectTimePointRule?: TicketQueryProductResponseBodyDataProductUseRuleEffectTimePointRule;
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
  entryTimePeriods?: TicketQueryProductResponseBodyDataProductUseRuleEntryTimePeriods[];
  /**
   * @remarks
   * The entry method. Valid values: 1: Ticket pickup. 2: Voucher.
   * 
   * @example
   * 1
   */
  entryType?: number;
  /**
   * @remarks
   * The entry rules for using a voucher.
   */
  entryWithVoucherRule?: TicketQueryProductResponseBodyDataProductUseRuleEntryWithVoucherRule;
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
   * The other precautions.
   * 
   * @example
   * Bring a valid identity document
   */
  otherNote?: string;
  /**
   * @remarks
   * The ticket pickup rules.
   */
  pickupsRule?: TicketQueryProductResponseBodyDataProductUseRulePickupsRule;
  /**
   * @remarks
   * The validity period rules.
   */
  validityPeriodRule?: TicketQueryProductResponseBodyDataProductUseRuleValidityPeriodRule;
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
      effectTimePointRule: TicketQueryProductResponseBodyDataProductUseRuleEffectTimePointRule,
      entryAddress: 'string',
      entryRemark: 'string',
      entryTimePeriods: { 'type': 'array', 'itemType': TicketQueryProductResponseBodyDataProductUseRuleEntryTimePeriods },
      entryType: 'number',
      entryWithVoucherRule: TicketQueryProductResponseBodyDataProductUseRuleEntryWithVoucherRule,
      needAssemble: 'boolean',
      needPrebook: 'boolean',
      otherNote: 'string',
      pickupsRule: TicketQueryProductResponseBodyDataProductUseRulePickupsRule,
      validityPeriodRule: TicketQueryProductResponseBodyDataProductUseRuleValidityPeriodRule,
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

export class TicketQueryProductResponseBodyDataProduct extends $dara.Model {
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
  buyRule?: TicketQueryProductResponseBodyDataProductBuyRule;
  /**
   * @remarks
   * The supplementary description of cost inclusions.
   * 
   * @example
   * Includes one main admission ticket for the scenic spot
   */
  costIncludeRemark?: string;
  /**
   * @remarks
   * The ticket issuance guarantee period in minutes.
   * 
   * @example
   * 120
   */
  deliverGuaranteeMinutes?: number;
  /**
   * @example
   * 西湖游船成人票，含茶点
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
   * The invoice issuer type. Valid values: 1: Ali Travel. 2: Merchant.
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
   * The product refund rules.
   */
  refundRule?: TicketQueryProductResponseBodyDataProductRefundRule;
  /**
   * @remarks
   * The area.
   */
  region?: TicketQueryProductResponseBodyDataProductRegion;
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
  sellerAgent?: TicketQueryProductResponseBodyDataProductSellerAgent;
  /**
   * @remarks
   * The session.
   */
  session?: TicketQueryProductResponseBodyDataProductSession;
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
  spu?: TicketQueryProductResponseBodyDataProductSpu;
  /**
   * @remarks
   * The ticket type.
   */
  ticketKind?: TicketQueryProductResponseBodyDataProductTicketKind;
  /**
   * @remarks
   * The product usage rules.
   */
  useRule?: TicketQueryProductResponseBodyDataProductUseRule;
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
      buyRule: TicketQueryProductResponseBodyDataProductBuyRule,
      costIncludeRemark: 'string',
      deliverGuaranteeMinutes: 'number',
      description: 'string',
      images: { 'type': 'array', 'itemType': 'string' },
      invoiceIssuerType: 'number',
      paymentLimitMinutes: 'number',
      productId: 'string',
      productName: 'string',
      refundRule: TicketQueryProductResponseBodyDataProductRefundRule,
      region: TicketQueryProductResponseBodyDataProductRegion,
      scenicId: 'number',
      sellerAgent: TicketQueryProductResponseBodyDataProductSellerAgent,
      session: TicketQueryProductResponseBodyDataProductSession,
      settlePriceCalculateType: 'number',
      spu: TicketQueryProductResponseBodyDataProductSpu,
      ticketKind: TicketQueryProductResponseBodyDataProductTicketKind,
      useRule: TicketQueryProductResponseBodyDataProductUseRule,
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

export class TicketQueryProductResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The product.
   */
  product?: TicketQueryProductResponseBodyDataProduct;
  static names(): { [key: string]: string } {
    return {
      product: 'Product',
    };
  }

  static types(): { [key: string]: any } {
    return {
      product: TicketQueryProductResponseBodyDataProduct,
    };
  }

  validate() {
    if(this.product && typeof (this.product as any).validate === 'function') {
      (this.product as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class TicketQueryProductResponseBody extends $dara.Model {
  /**
   * @remarks
   * The data.
   */
  data?: TicketQueryProductResponseBodyData;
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
      data: TicketQueryProductResponseBodyData,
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

