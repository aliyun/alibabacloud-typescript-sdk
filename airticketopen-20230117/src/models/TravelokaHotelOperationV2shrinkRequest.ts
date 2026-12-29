// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class TravelokaHotelOperationV2ShrinkRequest extends $dara.Model {
  /**
   * @example
   * ["ID","CN"]
   */
  countryISOsShrink?: string;
  /**
   * @example
   * ["property","rooms"]
   */
  fieldsShrink?: string;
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
  providerHotelIdsShrink?: string;
  /**
   * @example
   * 20
   */
  to?: string;
  static names(): { [key: string]: string } {
    return {
      countryISOsShrink: 'countryISOs',
      fieldsShrink: 'fields',
      from: 'from',
      lastUpdateTime: 'lastUpdateTime',
      locale: 'locale',
      providerHotelIdsShrink: 'providerHotelIds',
      to: 'to',
    };
  }

  static types(): { [key: string]: any } {
    return {
      countryISOsShrink: 'string',
      fieldsShrink: 'string',
      from: 'string',
      lastUpdateTime: 'string',
      locale: 'string',
      providerHotelIdsShrink: 'string',
      to: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

