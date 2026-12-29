// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class TravelokaHotelOperationV2Request extends $dara.Model {
  /**
   * @example
   * ["ID","CN"]
   */
  countryISOs?: string[];
  /**
   * @example
   * ["property","rooms"]
   */
  fields?: string[];
  /**
   * @example
   * 1
   */
  from?: string;
  /**
   * @example
   * 2026-10-19T00:00:00.000Z
   */
  lastUpdateTime?: string;
  /**
   * @example
   * en_US
   */
  locale?: string;
  /**
   * @example
   * ["H001","H002"]
   */
  providerHotelIds?: string[];
  /**
   * @example
   * 20
   */
  to?: string;
  static names(): { [key: string]: string } {
    return {
      countryISOs: 'countryISOs',
      fields: 'fields',
      from: 'from',
      lastUpdateTime: 'lastUpdateTime',
      locale: 'locale',
      providerHotelIds: 'providerHotelIds',
      to: 'to',
    };
  }

  static types(): { [key: string]: any } {
    return {
      countryISOs: { 'type': 'array', 'itemType': 'string' },
      fields: { 'type': 'array', 'itemType': 'string' },
      from: 'string',
      lastUpdateTime: 'string',
      locale: 'string',
      providerHotelIds: { 'type': 'array', 'itemType': 'string' },
      to: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.countryISOs)) {
      $dara.Model.validateArray(this.countryISOs);
    }
    if(Array.isArray(this.fields)) {
      $dara.Model.validateArray(this.fields);
    }
    if(Array.isArray(this.providerHotelIds)) {
      $dara.Model.validateArray(this.providerHotelIds);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

