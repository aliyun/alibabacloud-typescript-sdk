// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class Address extends $dara.Model {
  /**
   * @remarks
   * The full address.
   * 
   * @example
   * No. 969 West Wenyi Road, Yuhang District, Hangzhou, Zhejiang, China
   */
  addressLine?: string;
  /**
   * @remarks
   * The city.
   * 
   * @example
   * Hangzhou
   */
  city?: string;
  /**
   * @remarks
   * The country or region.
   * 
   * @example
   * China
   */
  country?: string;
  /**
   * @remarks
   * The district.
   * 
   * @example
   * Yuhang District
   */
  district?: string;
  /**
   * @remarks
   * The language, in BCP 47 format.
   * 
   * @example
   * zh-Hans
   */
  language?: string;
  /**
   * @remarks
   * The province.
   * 
   * @example
   * Zhejiang Province
   */
  province?: string;
  /**
   * @remarks
   * The street.
   * 
   * @example
   * West Wenyi Road
   */
  township?: string;
  static names(): { [key: string]: string } {
    return {
      addressLine: 'AddressLine',
      city: 'City',
      country: 'Country',
      district: 'District',
      language: 'Language',
      province: 'Province',
      township: 'Township',
    };
  }

  static types(): { [key: string]: any } {
    return {
      addressLine: 'string',
      city: 'string',
      country: 'string',
      district: 'string',
      language: 'string',
      province: 'string',
      township: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

