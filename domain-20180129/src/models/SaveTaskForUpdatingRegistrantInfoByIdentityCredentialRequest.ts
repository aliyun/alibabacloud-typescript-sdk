// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class SaveTaskForUpdatingRegistrantInfoByIdentityCredentialRequest extends $dara.Model {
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
   * The country code, such as **CN** and **US**.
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
   * The Base64-encoded image of the identity verification certificate. The image must meet the following requirements:
   * - The image is in **jpg** or **bmp** format.
   * - The size of the original image is **55 KB to 1 MB**.
   * 
   * This parameter is required.
   * 
   * @example
   * h6UPhXz/ADP/2Q==
   */
  identityCredential?: string;
  /**
   * @remarks
   * The number of the identity verification certificate, such as the ID card number or Unified Social Credit Code.
   * 
   * This parameter is required.
   * 
   * @example
   * 5****************9
   */
  identityCredentialNo?: string;
  /**
   * @remarks
   * The type of the identity verification certificate. Valid values:
   * - **SFZ**: ID card.
   * - **HZ**: Passport.
   * - **YYZZ**: Business license.
   * - **ORG**: Organization code certificate.
   * - **XYDM**: Unified Social Credit Code certificate.
   * - **TXZ**: Mainland Travel Permit for Hong Kong and Macao Residents.
   * 
   * If the certificate you use is not listed above, see [Supported identity verification certificate types](https://help.aliyun.com/document_detail/72209.html) for the values of the corresponding certificate types.
   * 
   * > Make sure that the selected certificate type matches the certificate you provide.
   * 
   * This parameter is required.
   * 
   * @example
   * SFZ
   */
  identityCredentialType?: string;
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
   * The name of the domain name registrant.
   * 
   * @example
   * ce shi
   */
  registrantOrganization?: string;
  /**
   * @remarks
   * The type of the domain name registrant. Valid values:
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
   * The country code for the telephone number.
   * 
   * This parameter is required.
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
   * 12345
   */
  telExt?: string;
  /**
   * @remarks
   * The telephone number.
   * 
   * This parameter is required.
   * 
   * @example
   * 12345678
   */
  telephone?: string;
  /**
   * @remarks
   * Specifies whether to add a transfer prohibition lock, which restricts the domain name from being transferred out within 60 days after the registrant information is updated. Default value: **false**, which indicates that the transfer-out is not restricted.
   * 
   * This parameter is required.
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
   * The name of the contact in Chinese.
   * 
   * @example
   * 测试
   */
  zhRegistrantName?: string;
  /**
   * @remarks
   * The name of the domain name registrant in Chinese.
   * 
   * @example
   * 测试
   */
  zhRegistrantOrganization?: string;
  static names(): { [key: string]: string } {
    return {
      address: 'Address',
      city: 'City',
      country: 'Country',
      domainName: 'DomainName',
      email: 'Email',
      identityCredential: 'IdentityCredential',
      identityCredentialNo: 'IdentityCredentialNo',
      identityCredentialType: 'IdentityCredentialType',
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
      country: 'string',
      domainName: { 'type': 'array', 'itemType': 'string' },
      email: 'string',
      identityCredential: 'string',
      identityCredentialNo: 'string',
      identityCredentialType: 'string',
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

