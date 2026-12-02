// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateSmsSignRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the app ICP filing entity.
   * > - When SignSource is 2, the ICP filing entity ID is required.
   * > - You can obtain the ICP filing entity ID by calling the [Create an ICP filing entity](~~CreateSmsAppIcpRecord~~) API operation.
   * 
   * @example
   * 10000****029
   */
  appIcpRecordId?: number;
  /**
   * @remarks
   * >Notice: Signatures from launched apps are no longer supported.
   * The app store link. If the signature source is "Launched App", which means the value of SignSource is 2, enter an app store link starting with http:// or https://, and ensure that the app is launched.
   * 
   * @example
   * http://www.aliyun.com/
   */
  applySceneContent?: string;
  /**
   * @remarks
   * The ID of the letter of authorization. When the signature is for third-party use, the letter of authorization ID cannot be empty, otherwise the signature review will fail. The unified social credit code in the letter of authorization must be consistent with the unified social credit code field in the qualification information bound to the signature, otherwise the signature creation fails.
   * 
   * @example
   * 1000********1234
   */
  authorizationLetterId?: number;
  /**
   * @remarks
   * Additional materials. Upload supplementary business proof documents or business screenshots to help reviewers understand your business details. For more information, see [Signature application materials](~~108076#section-xup-k46-yi4~~) to upload relevant materials.
   */
  moreData?: string[];
  ownerId?: number;
  /**
   * @remarks
   * The ID of the approved qualification.
   * 
   * > - Before applying for a text message signature, [apply for a qualification](https://help.aliyun.com/document_detail/2539801.html) first.
   * > - You can view the qualification ID on the [Qualification Management](https://dysms.console.aliyun.com/domestic/text/qualification) page.
   * 
   * This parameter is required.
   * 
   * @example
   * 8563**
   */
  qualificationId?: number;
  /**
   * @remarks
   * The scenario description of the text message signature. This is one of the reference information for signature review. The length cannot exceed 200 characters.
   * >  - You can provide the usage scenarios of launched services and provide website links or app store download links of the actual services.
   * >  - You can provide a complete text message example to reflect your business scenario.
   * >  - You can provide the parameter passing content of variables to describe the business usage scenarios and the reasons for choosing this variable attribute in detail.
   * >  - If the signature involves government or enterprise institutions, note the fixed telephone number of the institution.
   * 
   * Complete application descriptions improve the review efficiency of signatures and templates. Failure to fill in or filling in incorrectly according to the specifications may affect the approval of your signature review.
   * 
   * @example
   * Use verification codes for logon scenarios
   */
  remark?: string;
  resourceOwnerAccount?: string;
  resourceOwnerId?: number;
  /**
   * @remarks
   * The name of the signature. The signature name must comply with the [Signature specifications](~~108076#section-0p8-qn8-mmy~~):
   * 
   * - The length is limited to 2 to 18 characters. Words such as "test" are not supported.
   * 
   * - Symbols such as [], (), and [] are not supported. Special characters such as enumeration commas, commas, periods, and spaces are not supported.
   * 
   * > - The signature name is case-sensitive. For example, [Aliyun Communication] and [aliyun Communication] are considered two different signatures.
   * > - If your verification code signature and general signature have the same name, the system uses the general signature to send text messages by default.
   * 
   * This parameter is required.
   * 
   * @example
   * Alibaba Cloud Verification Code
   */
  signName?: string;
  /**
   * @remarks
   * The source of the signature. Valid values:
   * 
   * -  **0**: The full name or abbreviation of an enterprise or institution. **(Recommended)**
   * -  **5**: The full name or abbreviation of a trademark.
   * -  **2**: The full name or abbreviation of an app. **(Not recommended)**
   * 
   * For detailed descriptions of signature sources, see [Signature sources](~~108076#section-fow-bfu-wo9~~).
   * 
   * This parameter is required.
   * 
   * @example
   * 0
   */
  signSource?: number;
  /**
   * @remarks
   * The type of the signature. Valid values:
   * 
   * - **0**: Verification code.
   * 
   * - **1**: General (default).
   * 
   * Use the default value: **General**.
   * 
   * @example
   * 1
   */
  signType?: number;
  /**
   * @remarks
   * The purpose of the signature. Valid values:
   * 
   * - false: Self-use (default). The signature is the enterprise, website, or product name verified under the current account.
   * 
   * - true: Third-party use. The signature is an enterprise, website, or product name not verified under the current account.
   * >Notice: When the signature is for self-use, select a self-use qualification ID. When the signature is for third-party use, select a third-party qualification ID.
   * 
   * @example
   * false
   */
  thirdParty?: boolean;
  /**
   * @remarks
   * The ID of the trademark entity.
   * > - 1. When SignSource is 5, the trademark entity ID is required.
   * > - 2. You can obtain the trademark entity ID by calling the [Create a trademark entity](~~CreateSmsTrademark~~) API operation.
   * > - 3. According to the real-name registration and reporting regulatory requirements of operators, you must transmit the relevant field information. Otherwise, the probability of review failure or operator reporting failure will significantly increase.
   * 
   * @example
   * 1000009081***
   */
  trademarkId?: number;
  static names(): { [key: string]: string } {
    return {
      appIcpRecordId: 'AppIcpRecordId',
      applySceneContent: 'ApplySceneContent',
      authorizationLetterId: 'AuthorizationLetterId',
      moreData: 'MoreData',
      ownerId: 'OwnerId',
      qualificationId: 'QualificationId',
      remark: 'Remark',
      resourceOwnerAccount: 'ResourceOwnerAccount',
      resourceOwnerId: 'ResourceOwnerId',
      signName: 'SignName',
      signSource: 'SignSource',
      signType: 'SignType',
      thirdParty: 'ThirdParty',
      trademarkId: 'TrademarkId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      appIcpRecordId: 'number',
      applySceneContent: 'string',
      authorizationLetterId: 'number',
      moreData: { 'type': 'array', 'itemType': 'string' },
      ownerId: 'number',
      qualificationId: 'number',
      remark: 'string',
      resourceOwnerAccount: 'string',
      resourceOwnerId: 'number',
      signName: 'string',
      signSource: 'number',
      signType: 'number',
      thirdParty: 'boolean',
      trademarkId: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.moreData)) {
      $dara.Model.validateArray(this.moreData);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

