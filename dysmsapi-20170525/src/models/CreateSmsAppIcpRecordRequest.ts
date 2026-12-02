// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateSmsAppIcpRecordRequest extends $dara.Model {
  /**
   * @remarks
   * The ICP filing approval date. The format is YYYY-MM-DD.
   * 
   * This parameter is required.
   * 
   * @example
   * 2025-05-22
   */
  appApprovalDate?: string;
  /**
   * @remarks
   * The ICP filing/license number. The length cannot exceed 15 characters.
   * 
   * This parameter is required.
   * 
   * @example
   * 浙B2-20080101
   */
  appIcpLicenseNumber?: string;
  /**
   * @remarks
   * The fileKey of the APP-ICP filing details screenshot.
   * 
   * 1. ICP filing query method:
   * Go to the [MIIT Service Platform](https://beian.miit.gov.cn/#/Integrated/recordQuery) to query the ICP filing and go to the details page.
   * 
   * 2. ICP filing file information uploaded to OSS. File upload requirements:
   * 
   * - The name of the file to be uploaded cannot contain Chinese characters or special characters.
   * - Only JPG, PNG, GIF, and JPEG image formats are supported. The image size cannot exceed 5 MB.
   * - The screenshot must contain the complete URL.
   * - Select APP for the filing type in the search.
   * - The name of the sponsoring unit must be exactly the same as the name of the enterprise or institution associated with the signature qualification.
   * - The ICP filing/license number must be complete and clear.
   * - The service name must be exactly the same as the signature name.
   * 
   * 3. How to obtain the fileKey: [Upload files through OSS](https://help.aliyun.com/document_detail/2833114.html).
   * 
   * This parameter is required.
   * 
   * @example
   * 123456/test1719383196031.jpg
   */
  appIcpRecordPic?: string;
  /**
   * @remarks
   * ICP filing: the name of the sponsoring unit. The length cannot exceed 50 characters.
   * 
   * This parameter is required.
   * 
   * @example
   * Alibaba Cloud Computing Ltd
   */
  appPrincipalUnitName?: string;
  /**
   * @remarks
   * The OSS key of the APP actual runtime screenshot.
   * 
   * @example
   * Sample value sample value sample value
   */
  appRuntimePic?: string;
  /**
   * @remarks
   * ICP filing: the service name. The length cannot exceed 15 characters.
   * 
   * This parameter is required.
   * 
   * @example
   * Alibaba Cloud
   */
  appServiceName?: string;
  /**
   * @remarks
   * The OSS key of the APP app store download screenshot.
   * 
   * @example
   * Sample value sample value sample value
   */
  appStoreDownloadPic?: string;
  /**
   * @remarks
   * The APP app store link.
   * 
   * > 
   * > - The link must start with http:// or https://.
   * 
   * This parameter is required.
   * 
   * @example
   * https://apps.apple.com/cn/app/alibaba-cloud/id981011420
   */
  domain?: string;
  ownerId?: number;
  resourceOwnerAccount?: string;
  resourceOwnerId?: number;
  static names(): { [key: string]: string } {
    return {
      appApprovalDate: 'AppApprovalDate',
      appIcpLicenseNumber: 'AppIcpLicenseNumber',
      appIcpRecordPic: 'AppIcpRecordPic',
      appPrincipalUnitName: 'AppPrincipalUnitName',
      appRuntimePic: 'AppRuntimePic',
      appServiceName: 'AppServiceName',
      appStoreDownloadPic: 'AppStoreDownloadPic',
      domain: 'Domain',
      ownerId: 'OwnerId',
      resourceOwnerAccount: 'ResourceOwnerAccount',
      resourceOwnerId: 'ResourceOwnerId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      appApprovalDate: 'string',
      appIcpLicenseNumber: 'string',
      appIcpRecordPic: 'string',
      appPrincipalUnitName: 'string',
      appRuntimePic: 'string',
      appServiceName: 'string',
      appStoreDownloadPic: 'string',
      domain: 'string',
      ownerId: 'number',
      resourceOwnerAccount: 'string',
      resourceOwnerId: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

