// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class QueryContactInfoResponseBody extends $dara.Model {
  /**
   * @remarks
   * The mailing address in English.
   * 
   * @example
   * xi hu qu *** jiedao *** xiaoqu *** zhuang 101
   */
  address?: string;
  /**
   * @remarks
   * The city in English.
   * 
   * @example
   * hang zhou shi
   */
  city?: string;
  /**
   * @remarks
   * The country code. For example, **CN** represents China, and **US** represents the United States.
   * 
   * @example
   * CN
   */
  country?: string;
  /**
   * @remarks
   * The domain name registration date. The time format varies based on the site and the Lang parameter. For the China site, the format is yyyy-MM-dd HH:mm:ss in the default time zone of the service runtime. For the International site, if Lang is set to zh, the format is yyyy-MM-dd HH:mm:ss (UTC). If Lang is set to en or other values, the format is MMM dd, yyyy HH:mm:ss (UTC).
   * 
   * @example
   * 2019-03-20 11:37:29
   */
  createDate?: string;
  /**
   * @remarks
   * The email address.
   * 
   * @example
   * username@example.com
   */
  email?: string;
  /**
   * @remarks
   * The postal code.
   * 
   * @example
   * 310024
   */
  postalCode?: string;
  /**
   * @remarks
   * The province in English.
   * 
   * @example
   * zhe jiang
   */
  province?: string;
  /**
   * @remarks
   * The name of the contact in English.
   * 
   * @example
   * zhang san
   */
  registrantName?: string;
  /**
   * @remarks
   * The name of the domain name registrant in English.
   * 
   * @example
   * zhang san
   */
  registrantOrganization?: string;
  /**
   * @remarks
   * The unique request ID.
   * 
   * @example
   * C39ECA8A-BB5E-4F92-B013-6A032FA06B04
   */
  requestId?: string;
  /**
   * @remarks
   * The country calling code. For example, the country calling code for China is **86**.
   * 
   * @example
   * 86
   */
  telArea?: string;
  /**
   * @remarks
   * The extension number.
   * 
   * @example
   * 1234
   */
  telExt?: string;
  /**
   * @remarks
   * The phone number.
   * 
   * @example
   * 1820000****
   */
  telephone?: string;
  /**
   * @remarks
   * The mailing address in Chinese.
   * 
   * @example
   * 西湖区***街道***小区***幢101
   */
  zhAddress?: string;
  /**
   * @remarks
   * The city in Chinese.
   * 
   * @example
   * 杭州市
   */
  zhCity?: string;
  /**
   * @remarks
   * The province in Chinese.
   * 
   * @example
   * 浙江
   */
  zhProvince?: string;
  /**
   * @remarks
   * The name of the contact in Chinese.
   * 
   * @example
   * 张三
   */
  zhRegistrantName?: string;
  /**
   * @remarks
   * The name of the domain name registrant in Chinese.
   * 
   * @example
   * 张三
   */
  zhRegistrantOrganization?: string;
  static names(): { [key: string]: string } {
    return {
      address: 'Address',
      city: 'City',
      country: 'Country',
      createDate: 'CreateDate',
      email: 'Email',
      postalCode: 'PostalCode',
      province: 'Province',
      registrantName: 'RegistrantName',
      registrantOrganization: 'RegistrantOrganization',
      requestId: 'RequestId',
      telArea: 'TelArea',
      telExt: 'TelExt',
      telephone: 'Telephone',
      zhAddress: 'ZhAddress',
      zhCity: 'ZhCity',
      zhProvince: 'ZhProvince',
      zhRegistrantName: 'ZhRegistrantName',
      zhRegistrantOrganization: 'ZhRegistrantOrganization',
    };
  }

  static types(): { [key: string]: any } {
    return {
      address: 'string',
      city: 'string',
      country: 'string',
      createDate: 'string',
      email: 'string',
      postalCode: 'string',
      province: 'string',
      registrantName: 'string',
      registrantOrganization: 'string',
      requestId: 'string',
      telArea: 'string',
      telExt: 'string',
      telephone: 'string',
      zhAddress: 'string',
      zhCity: 'string',
      zhProvince: 'string',
      zhRegistrantName: 'string',
      zhRegistrantOrganization: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

