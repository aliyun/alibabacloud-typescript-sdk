// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateSchemeConfigRequest extends $dara.Model {
  /**
   * @remarks
   * The package name. This parameter is required when Platform is set to Android. The package name can contain digits, letters, hyphens (-), underscores (_), and periods (.) and must be 1 to 128 characters in length.
   * 
   * @example
   * com.aliyun.android
   */
  androidPackageName?: string;
  /**
   * @remarks
   * The package signature. This parameter is required when Platform is set to Android. The signature can contain digits and letters and must be 32 characters in length.
   * 
   * @example
   * dfsfaawklll1****olkweklk***
   */
  androidPackageSign?: string;
  /**
   * @remarks
   * The name of the app for the scheme. The name can contain only Chinese and English letters and must be up to 20 characters in length.
   * 
   * @example
   * Alibaba Cloud Communication
   */
  appName?: string;
  /**
   * @remarks
   * Reserved. H5 schemes are not supported.
   * 
   * @example
   * -
   */
  h5Origin?: string;
  /**
   * @remarks
   * Reserved. H5 schemes are not supported.
   * 
   * @example
   * -
   */
  h5Url?: string;
  /**
   * @remarks
   * The bundle ID. This parameter is required when osType is set to iOS. The bundle ID can contain digits, letters, hyphens (-), underscores (_), and periods (.) and must be 1 to 128 characters in length.
   * 
   * @example
   * com.aliyun.ios
   */
  iosBundleId?: string;
  ownerId?: number;
  /**
   * @remarks
   * The platform to which the scheme applies.
   * 
   * This parameter is required.
   * 
   * @example
   * Android
   */
  platform?: string;
  resourceOwnerAccount?: string;
  resourceOwnerId?: number;
  /**
   * @remarks
   * The scheme name. The name can contain only Chinese and English letters and must be up to 10 characters in length.
   * 
   * This parameter is required.
   * 
   * @example
   * App test scheme
   */
  schemeName?: string;
  static names(): { [key: string]: string } {
    return {
      androidPackageName: 'AndroidPackageName',
      androidPackageSign: 'AndroidPackageSign',
      appName: 'AppName',
      h5Origin: 'H5Origin',
      h5Url: 'H5Url',
      iosBundleId: 'IosBundleId',
      ownerId: 'OwnerId',
      platform: 'Platform',
      resourceOwnerAccount: 'ResourceOwnerAccount',
      resourceOwnerId: 'ResourceOwnerId',
      schemeName: 'SchemeName',
    };
  }

  static types(): { [key: string]: any } {
    return {
      androidPackageName: 'string',
      androidPackageSign: 'string',
      appName: 'string',
      h5Origin: 'string',
      h5Url: 'string',
      iosBundleId: 'string',
      ownerId: 'number',
      platform: 'string',
      resourceOwnerAccount: 'string',
      resourceOwnerId: 'number',
      schemeName: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

