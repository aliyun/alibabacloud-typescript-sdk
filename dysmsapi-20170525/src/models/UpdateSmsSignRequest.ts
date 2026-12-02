// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateSmsSignRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the app ICP filing entity.
   * > - If SignSource is set to 2, you must pass the ICP filing entity ID.
   * > - You can obtain the ICP filing entity ID by calling the [CreateSmsAppIcpRecord](~~CreateSmsAppIcpRecord~~) API operation.
   * 
   * @example
   * 100001***1234
   */
  appIcpRecordId?: number;
  /**
   * @remarks
   * The app store link. If the signature source is "Launched App", which means the SignSource parameter is set to 2, enter an app store link that starts with http:// or https:// and make sure that the app is launched.
   * 
   * @example
   * http://www.aliyun.com/
   */
  applySceneContent?: string;
  /**
   * @remarks
   * The ID of the letter of authorization. If the signature is for third-party use, the ID of the letter of authorization cannot be empty. Otherwise, the signature review fails. The unified social credit code in the letter of authorization must be consistent with the unified social credit code field in the qualification information bound to the signature. Otherwise, the signature creation fails.
   * 
   * @example
   * 1000********1234
   */
  authorizationLetterId?: number;
  /**
   * @remarks
   * The additional materials. Upload supplementary business proof documents or business screenshots to help reviewers understand your business details. For more information, see [Signature application materials](~~108076#section-xup-k46-yi4~~) and upload the relevant materials.
   */
  moreData?: string[];
  ownerId?: number;
  /**
   * @remarks
   * The ID of the approved qualification.
   * 
   * > - Before applying for an SMS signature, [apply for a qualification](https://www.alibabacloud.com/help/en/sms/user-guide/new-qualification).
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
   * The scenario description of the SMS signature. This is one of the reference information for signature review. The length cannot exceed 200 characters.
   * >  - You can provide the usage scenarios of launched services and provide website links or app store download links for the actual services.
   * >  - You can provide a complete SMS example to reflect your business scenarios.
   * >  - You can provide the parameter passing content of variables to describe the business usage scenarios and the reasons for selecting the variable attributes in detail.
   * >  - If the signature involves government or enterprise institutions, add a remark with the landline phone number of the institution.
   * 
   * A complete application description improves the review efficiency of signatures and templates. If the description is not filled out according to the specifications or is left blank, the signature review may be affected.
   * 
   * @example
   * Apply for a verification code for the logon scenario
   */
  remark?: string;
  resourceOwnerAccount?: string;
  resourceOwnerId?: number;
  /**
   * @remarks
   * The SMS signature that has not passed the review. You can view the SMS signatures that failed the review on the [Domestic Message > Signature Management](https://dysms.console.aliyun.com/domestic/text/sign) tab in the console. You can also call the [QuerySmsSignList](~~QuerySmsSignList~~) API operation to view the SMS signatures that failed the review.
   * 
   * This parameter is required.
   * 
   * @example
   * Alibaba Cloud Verification Code
   */
  signName?: string;
  /**
   * @remarks
   * The signature source. Valid values:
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
   * 2
   */
  signSource?: number;
  /**
   * @remarks
   * The signature type. Valid values:
   * 
   * - **0**: Verification code.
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
   * The signature usage. Valid values:
   * 
   * - false: Self-use (default). The signature is the enterprise, website, or product name that has passed the real-name verification of the current account.
   * 
   * - true: Third-party use. The signature is an enterprise, website, or product name that has not passed the real-name verification of the current account.
   * >Notice: If the signature is for self-use, select a self-use qualification ID. If the signature is for third-party use, select a third-party use qualification ID.</notice>
   * 
   * @example
   * false
   */
  thirdParty?: boolean;
  /**
   * @remarks
   * The ID of the trademark entity.
   * > - If SignSource is set to 5, you must pass the trademark entity ID.
   * > - You can obtain the trademark entity ID by calling the [CreateSmsTrademark](~~CreateSmsTrademark~~) API operation.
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

