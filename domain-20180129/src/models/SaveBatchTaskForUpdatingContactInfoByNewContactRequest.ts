// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class SaveBatchTaskForUpdatingContactInfoByNewContactRequest extends $dara.Model {
  /**
   * @remarks
   * The detailed address.
   * 
   * @example
   * chao yang qu
   */
  address?: string;
  /**
   * @remarks
   * The city.
   * 
   * @example
   * bei jing shi
   */
  city?: string;
  /**
   * @remarks
   * The contact type. Valid values:
   * - **registrant**: Domain name registrant.
   * - **admin**: Administrator.
   * - **billing**: Billing contact.
   * - **tech**: Technical contact.
   * 
   * This parameter is required.
   * 
   * @example
   * registrant
   */
  contactType?: string;
  /**
   * @remarks
   * The country code, such as **CN** or **US**.
   * 
   * @example
   * CN
   */
  country?: string;
  /**
   * @remarks
   * The list of domain names.
   * 
   * This parameter is required.
   * 
   * @example
   * alibabacloud.com
   */
  domainName?: string[];
  /**
   * @remarks
   * The email address.
   * 
   * @example
   * test@aliyun.com
   */
  email?: string;
  /**
   * @remarks
   * The language of the error message returned by the API operation. Valid values:
   * - **zh**: Chinese.
   * - **en**: English.
   * 
   * Default value: **en**.
   * 
   * @example
   * en
   */
  lang?: string;
  /**
   * @remarks
   * The postal code.
   * 
   * @example
   * 123456
   */
  postalCode?: string;
  /**
   * @remarks
   * The province.
   * 
   * @example
   * bei jing
   */
  province?: string;
  /**
   * @remarks
   * The name of the contact.
   * 
   * @example
   * ce shi
   */
  registrantName?: string;
  /**
   * @remarks
   * The name of the registrant.
   * 
   * @example
   * ce shi
   */
  registrantOrganization?: string;
  /**
   * @remarks
   * The registrant type. Valid values:
   * - **1**: Individual.
   * - **2**: Enterprise.
   * 
   * This parameter is required.
   * 
   * @example
   * 1
   */
  registrantType?: string;
  /**
   * @remarks
   * The country code of the phone number.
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
   * 1235
   */
  telExt?: string;
  /**
   * @remarks
   * The phone number.
   * 
   * @example
   * 1234567890
   */
  telephone?: string;
  /**
   * @remarks
   * Specifies whether to add a transfer prohibition lock. This parameter takes effect only when **ContactType** is set to **registrant**, and specifies whether to restrict the domain name from being transferred out within 60 days after the registrant is modified. Default value: **false**, which indicates that the transfer-out is not restricted.
   * 
   * @example
   * false
   */
  transferOutProhibited?: boolean;
  /**
   * @remarks
   * The IP address of the user.
   * 
   * @example
   * 127.0.0.1
   */
  userClientIp?: string;
  /**
   * @remarks
   * The address in Chinese.
   * 
   * @example
   * 朝阳区
   */
  zhAddress?: string;
  /**
   * @remarks
   * The city name in Chinese.
   * 
   * @example
   * 北京市
   */
  zhCity?: string;
  /**
   * @remarks
   * The province name in Chinese.
   * 
   * @example
   * 北京
   */
  zhProvince?: string;
  /**
   * @remarks
   * The contact name in Chinese.
   * 
   * @example
   * 测试
   */
  zhRegistrantName?: string;
  /**
   * @remarks
   * The registrant name in Chinese.
   * 
   * @example
   * 测试
   */
  zhRegistrantOrganization?: string;
  static names(): { [key: string]: string } {
    return {
      address: 'Address',
      city: 'City',
      contactType: 'ContactType',
      country: 'Country',
      domainName: 'DomainName',
      email: 'Email',
      lang: 'Lang',
      postalCode: 'PostalCode',
      province: 'Province',
      registrantName: 'RegistrantName',
      registrantOrganization: 'RegistrantOrganization',
      registrantType: 'RegistrantType',
      telArea: 'TelArea',
      telExt: 'TelExt',
      telephone: 'Telephone',
      transferOutProhibited: 'TransferOutProhibited',
      userClientIp: 'UserClientIp',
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
      contactType: 'string',
      country: 'string',
      domainName: { 'type': 'array', 'itemType': 'string' },
      email: 'string',
      lang: 'string',
      postalCode: 'string',
      province: 'string',
      registrantName: 'string',
      registrantOrganization: 'string',
      registrantType: 'string',
      telArea: 'string',
      telExt: 'string',
      telephone: 'string',
      transferOutProhibited: 'boolean',
      userClientIp: 'string',
      zhAddress: 'string',
      zhCity: 'string',
      zhProvince: 'string',
      zhRegistrantName: 'string',
      zhRegistrantOrganization: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.domainName)) {
      $dara.Model.validateArray(this.domainName);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

