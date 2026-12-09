// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class TicketCreateOrderRequestContact extends $dara.Model {
  /**
   * @remarks
   * The certificate number.
   * 
   * @example
   * 11010519900301001X
   */
  certificateNo?: string;
  /**
   * @remarks
   * The certificate type. Valid values:
   * - 1: ID card.
   * - 2: Passport.
   * - 3: Student ID card.
   * - 4: Military ID card.
   * - 5: Home Return Permit.
   * - 6: Mainland Travel Permit for Taiwan Residents.
   * - 7: Exit-Entry Permit for Travelling to and from Hong Kong and Macao.
   * - 8: International Seafarer Certificate.
   * - 9: Permanent Residence Identity Card for Aliens.
   * - 10: Police Officer Certificate.
   * - 11: Soldier Certificate.
   * - 12: Exit-Entry Permit for Travelling to and from Taiwan.
   * - 13: Entry Permit for Taiwan.
   * - 14: Household register.
   * - 15: Birth certificate.
   * - 16: Driver\"s license.
   * - 17: Residence Permit for Hong Kong and Macao Residents.
   * - 18: Residence Permit for Taiwan Residents.
   * - 1000: Other.
   * 
   * @example
   * 1
   */
  certificateType?: number;
  /**
   * @remarks
   * The country calling code.
   * 
   * @example
   * 86
   */
  dialingCode?: string;
  /**
   * @remarks
   * The email address.
   * 
   * @example
   * test@example.com
   */
  email?: string;
  /**
   * @remarks
   * The last name in English.
   * 
   * @example
   * ZHANG
   */
  firstName?: string;
  /**
   * @remarks
   * The first name in English.
   * 
   * @example
   * SAN
   */
  lastName?: string;
  /**
   * @remarks
   * The mobile phone number.
   * 
   * @example
   * 13800000000
   */
  mobile?: string;
  /**
   * @remarks
   * The full name.
   * 
   * @example
   * John Doe
   */
  name?: string;
  static names(): { [key: string]: string } {
    return {
      certificateNo: 'CertificateNo',
      certificateType: 'CertificateType',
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
      certificateNo: 'string',
      certificateType: 'number',
      dialingCode: 'string',
      email: 'string',
      firstName: 'string',
      lastName: 'string',
      mobile: 'string',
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

export class TicketCreateOrderRequestOrderProductDistributionPrice extends $dara.Model {
  /**
   * @remarks
   * The amount in the smallest unit of the currency.
   * 
   * This parameter is required.
   * 
   * @example
   * 10000
   */
  amount?: number;
  /**
   * @remarks
   * The currency code, such as USD or CNY.
   * 
   * This parameter is required.
   * 
   * @example
   * USD
   */
  currencyCode?: string;
  static names(): { [key: string]: string } {
    return {
      amount: 'Amount',
      currencyCode: 'CurrencyCode',
    };
  }

  static types(): { [key: string]: any } {
    return {
      amount: 'number',
      currencyCode: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class TicketCreateOrderRequestOrderProduct extends $dara.Model {
  /**
   * @remarks
   * The distribution unit price.
   * 
   * This parameter is required.
   */
  distributionPrice?: TicketCreateOrderRequestOrderProductDistributionPrice;
  /**
   * @remarks
   * The product ID.
   * 
   * This parameter is required.
   * 
   * @example
   * 123456
   */
  productId?: string;
  /**
   * @remarks
   * The travel date. Format: yyyy-MM-dd.
   * 
   * This parameter is required.
   * 
   * @example
   * 2026-10-01
   */
  travelDate?: string;
  static names(): { [key: string]: string } {
    return {
      distributionPrice: 'DistributionPrice',
      productId: 'ProductId',
      travelDate: 'TravelDate',
    };
  }

  static types(): { [key: string]: any } {
    return {
      distributionPrice: TicketCreateOrderRequestOrderProductDistributionPrice,
      productId: 'string',
      travelDate: 'string',
    };
  }

  validate() {
    if(this.distributionPrice && typeof (this.distributionPrice as any).validate === 'function') {
      (this.distributionPrice as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class TicketCreateOrderRequestTotalDistributionPrice extends $dara.Model {
  /**
   * @remarks
   * The amount in the smallest unit of the currency.
   * 
   * This parameter is required.
   * 
   * @example
   * 10000
   */
  amount?: number;
  /**
   * @remarks
   * The currency code, such as USD or CNY.
   * 
   * This parameter is required.
   * 
   * @example
   * USD
   */
  currencyCode?: string;
  static names(): { [key: string]: string } {
    return {
      amount: 'Amount',
      currencyCode: 'CurrencyCode',
    };
  }

  static types(): { [key: string]: any } {
    return {
      amount: 'number',
      currencyCode: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class TicketCreateOrderRequestTravelers extends $dara.Model {
  /**
   * @remarks
   * The birthday. Format: yyyy-MM-dd.
   * 
   * @example
   * 1990-01-01
   */
  birthday?: string;
  /**
   * @remarks
   * The certificate number.
   * 
   * @example
   * 1234567890
   */
  certificateNo?: string;
  /**
   * @remarks
   * The certificate type. Valid values:
   * - 1: ID card.
   * - 2: Passport.
   * - 3: Student ID card.
   * - 4: Military ID card.
   * - 5: Home Return Permit.
   * - 6: Mainland Travel Permit for Taiwan Residents.
   * - 7: Exit-Entry Permit for Travelling to and from Hong Kong and Macao.
   * - 8: International Seafarer Certificate.
   * - 9: Permanent Residence Identity Card for Aliens.
   * - 10: Police Officer Certificate.
   * - 11: Soldier Certificate.
   * - 12: Exit-Entry Permit for Travelling to and from Taiwan.
   * - 13: Entry Permit for Taiwan.
   * - 14: Household register.
   * - 15: Birth certificate.
   * - 16: Driver\"s license.
   * - 17: Residence Permit for Hong Kong and Macao Residents.
   * - 18: Residence Permit for Taiwan Residents.
   * - 1000: Other.
   * 
   * @example
   * 1
   */
  certificateType?: number;
  /**
   * @remarks
   * The country calling code.
   * 
   * @example
   * 86
   */
  dialingCode?: string;
  /**
   * @remarks
   * The email address.
   * 
   * @example
   * example@example.com
   */
  email?: string;
  /**
   * @remarks
   * The last name in English.
   * 
   * @example
   * Zhang
   */
  firstName?: string;
  /**
   * @remarks
   * The gender. Valid values:
   * - 1: Male.
   * - 2: Female.
   * 
   * @example
   * 1
   */
  gender?: number;
  /**
   * @remarks
   * The first name in English.
   * 
   * @example
   * San
   */
  lastName?: string;
  /**
   * @remarks
   * The mobile phone number.
   * 
   * @example
   * 13800000000
   */
  mobile?: string;
  /**
   * @remarks
   * The full name.
   * 
   * @example
   * John Doe
   */
  name?: string;
  /**
   * @remarks
   * The nationality.
   * 
   * @example
   * CN
   */
  nationality?: string;
  static names(): { [key: string]: string } {
    return {
      birthday: 'Birthday',
      certificateNo: 'CertificateNo',
      certificateType: 'CertificateType',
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
      birthday: 'string',
      certificateNo: 'string',
      certificateType: 'number',
      dialingCode: 'string',
      email: 'string',
      firstName: 'string',
      gender: 'number',
      lastName: 'string',
      mobile: 'string',
      name: 'string',
      nationality: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class TicketCreateOrderRequest extends $dara.Model {
  /**
   * @remarks
   * The distributor account.
   * 
   * This parameter is required.
   * 
   * @example
   * 123456
   */
  accountNo?: number;
  /**
   * @remarks
   * The contact person.
   * 
   * This parameter is required.
   */
  contact?: TicketCreateOrderRequestContact;
  /**
   * @remarks
   * The distributor order ID. This value must be unique.
   * 
   * This parameter is required.
   * 
   * @example
   * 123456
   */
  distributorOrderId?: string;
  /**
   * @remarks
   * The ticket product.
   * 
   * This parameter is required.
   */
  orderProduct?: TicketCreateOrderRequestOrderProduct;
  /**
   * @remarks
   * The purchase quantity.
   * 
   * This parameter is required.
   * 
   * @example
   * 1
   */
  quantity?: number;
  /**
   * @remarks
   * The total distribution price of the order.
   * 
   * This parameter is required.
   */
  totalDistributionPrice?: TicketCreateOrderRequestTotalDistributionPrice;
  /**
   * @remarks
   * The list of travelers.
   */
  travelers?: TicketCreateOrderRequestTravelers[];
  static names(): { [key: string]: string } {
    return {
      accountNo: 'AccountNo',
      contact: 'Contact',
      distributorOrderId: 'DistributorOrderId',
      orderProduct: 'OrderProduct',
      quantity: 'Quantity',
      totalDistributionPrice: 'TotalDistributionPrice',
      travelers: 'Travelers',
    };
  }

  static types(): { [key: string]: any } {
    return {
      accountNo: 'number',
      contact: TicketCreateOrderRequestContact,
      distributorOrderId: 'string',
      orderProduct: TicketCreateOrderRequestOrderProduct,
      quantity: 'number',
      totalDistributionPrice: TicketCreateOrderRequestTotalDistributionPrice,
      travelers: { 'type': 'array', 'itemType': TicketCreateOrderRequestTravelers },
    };
  }

  validate() {
    if(this.contact && typeof (this.contact as any).validate === 'function') {
      (this.contact as any).validate();
    }
    if(this.orderProduct && typeof (this.orderProduct as any).validate === 'function') {
      (this.orderProduct as any).validate();
    }
    if(this.totalDistributionPrice && typeof (this.totalDistributionPrice as any).validate === 'function') {
      (this.totalDistributionPrice as any).validate();
    }
    if(Array.isArray(this.travelers)) {
      $dara.Model.validateArray(this.travelers);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

