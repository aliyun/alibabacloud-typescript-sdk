// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class SaveTaskForSubmittingDomainRealNameVerificationByIdentityCredentialRequest extends $dara.Model {
  /**
   * @remarks
   * The list of domain names.
   * 
   * This parameter is required.
   * 
   * @example
   * aliyun.com,alibabacloud.com
   */
  domainName?: string[];
  /**
   * @remarks
   * The Base64-encoded image of the real-name verification material. The image must meet the following requirements:
   * - The image is in **JPG** or **BMP** format.
   * - The size of the original image is **55 KB to 1 MB**.
   * 
   * This parameter is required.
   * 
   * @example
   * base64Img
   */
  identityCredential?: string;
  /**
   * @remarks
   * The certificate number of the real-name verification material, such as the ID card number or Unified Social Credit Code.
   * 
   * This parameter is required.
   * 
   * @example
   * 000000000000000000
   */
  identityCredentialNo?: string;
  /**
   * @remarks
   * The type of the certificate used for real-name verification. Valid values:
   * - **SFZ**: ID card.
   * - **HZ**: Passport.
   * - **YYZZ**: Business license.
   * - **ORG**: Organization code certificate.
   * - **XYDM**: Unified Social Credit Code certificate.
   * - **TXZ**: Mainland Travel Permit for Hong Kong and Macao Residents.
   * 
   * If the certificate you use is not listed above, refer to the [Certificate types supported for real-name verification](https://help.aliyun.com/document_detail/72209.html) section to view the value of the corresponding certificate type.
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
   * The language of the error message returned by the operation. Valid values:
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
   * The IP address of the user.
   * 
   * @example
   * 127.0.0.1
   */
  userClientIp?: string;
  static names(): { [key: string]: string } {
    return {
      domainName: 'DomainName',
      identityCredential: 'IdentityCredential',
      identityCredentialNo: 'IdentityCredentialNo',
      identityCredentialType: 'IdentityCredentialType',
      lang: 'Lang',
      userClientIp: 'UserClientIp',
    };
  }

  static types(): { [key: string]: any } {
    return {
      domainName: { 'type': 'array', 'itemType': 'string' },
      identityCredential: 'string',
      identityCredentialNo: 'string',
      identityCredentialType: 'string',
      lang: 'string',
      userClientIp: 'string',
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

