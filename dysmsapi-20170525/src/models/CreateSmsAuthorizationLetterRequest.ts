// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateSmsAuthorizationLetterRequest extends $dara.Model {
  /**
   * @remarks
   * The authorizer, which is the signature owner. Only the middle dot `·`, Chinese brackets `【】（）`, English parentheses `()`, and spaces are supported as symbols. Other symbols or pure numeric input is not allowed. The maximum length is 150 characters.
   * 
   * This parameter is required.
   * 
   * @example
   * Cainiao Network Technology Co., Ltd
   */
  authorization?: string;
  /**
   * @remarks
   * The validity period of the authorization letter. Format: `YYYY-MM-DD~YYYY-MM-DD`.
   * 
   * > The recommended validity period is 1 to 3 years. Set a reasonable time period to avoid an excessively long or short validity period.
   * 
   * This parameter is required.
   * 
   * @example
   * 2023-01-01~2026-01-01
   */
  authorizationLetterExpDate?: string;
  /**
   * @remarks
   * The name of the authorization letter. The name cannot be the same as any of your other authorization letters. Only Chinese characters, English letters, or combinations with numbers are supported. Symbols or pure numeric input is not allowed. The maximum length is 100 characters.
   * 
   * This parameter is required.
   * 
   * @example
   * Cainiao Company Authorization Letter
   */
  authorizationLetterName?: string;
  /**
   * @remarks
   * The fileKey of the authorization letter.
   * 
   * 1. The file information of the authorization letter uploaded to OSS. Download the [authorization letter template](https://help-static-aliyun-doc.aliyuncs.com/file-manage-files/zh-CN/20250414/bvpcmo/%E6%8E%88%E6%9D%83%E5%A7%94%E6%89%98%E4%B9%A6%E6%A8%A1%E7%89%88.doc), fill in the template according to the [specifications](https://help.aliyun.com/document_detail/56741.html), stamp it, and upload it. File upload requirements:
   * - The file name cannot contain Chinese characters or special characters.
   * - Only images in jpg, png, gif, or jpeg format are supported. The image size cannot exceed 5 MB.
   * 
   * 2. For information about how to obtain the fileKey, see [Upload a file through OSS](https://help.aliyun.com/document_detail/2833114.html).
   * 
   * This parameter is required.
   * 
   * @example
   * 123456/test1719383196031.jpg
   */
  authorizationLetterPic?: string;
  /**
   * @remarks
   * The unified social credit code of the authorizer. The maximum length is 150 characters. The credit code must be consistent with the unified social credit code field in the qualification information bound to the signature. Otherwise, the signature creation fails.
   * 
   * This parameter is required.
   * 
   * @example
   * 9****************A
   */
  organizationCode?: string;
  ownerId?: number;
  /**
   * @remarks
   * The authorized party, which is the signature applicant. Only the middle dot `·`, Chinese brackets `【】（）`, English parentheses `()`, and spaces are supported as symbols. Other symbols or pure numeric input is not allowed. The maximum length is 150 characters.
   * 
   * This parameter is required.
   * 
   * @example
   * Alipay (China) Network Technology Co., Ltd
   */
  proxyAuthorization?: string;
  resourceOwnerAccount?: string;
  resourceOwnerId?: number;
  /**
   * @remarks
   * The list of authorized signatures. The number of signatures cannot exceed 100.
   * 
   * > We recommend that you authorize all signatures that you may need in the authorization letter at one time. This prevents signature applications from being rejected because the signature is not within the scope of the authorization letter, which would require you to create a new authorization letter.
   * 
   * This parameter is required.
   */
  signList?: string[];
  static names(): { [key: string]: string } {
    return {
      authorization: 'Authorization',
      authorizationLetterExpDate: 'AuthorizationLetterExpDate',
      authorizationLetterName: 'AuthorizationLetterName',
      authorizationLetterPic: 'AuthorizationLetterPic',
      organizationCode: 'OrganizationCode',
      ownerId: 'OwnerId',
      proxyAuthorization: 'ProxyAuthorization',
      resourceOwnerAccount: 'ResourceOwnerAccount',
      resourceOwnerId: 'ResourceOwnerId',
      signList: 'SignList',
    };
  }

  static types(): { [key: string]: any } {
    return {
      authorization: 'string',
      authorizationLetterExpDate: 'string',
      authorizationLetterName: 'string',
      authorizationLetterPic: 'string',
      organizationCode: 'string',
      ownerId: 'number',
      proxyAuthorization: 'string',
      resourceOwnerAccount: 'string',
      resourceOwnerId: 'number',
      signList: { 'type': 'array', 'itemType': 'string' },
    };
  }

  validate() {
    if(Array.isArray(this.signList)) {
      $dara.Model.validateArray(this.signList);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

