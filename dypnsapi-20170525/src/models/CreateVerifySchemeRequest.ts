// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateVerifySchemeRequest extends $dara.Model {
  /**
   * @remarks
   * The name of the app.
   * 
   * This parameter is required.
   * 
   * @example
   * Alibaba Cloud Communication
   */
  appName?: string;
  /**
   * @remarks
   * The authentication type. By default, this parameter is left empty. You can specify multiple values separated by commas (,) only when phone number authentication is supported. Valid values:
   * 
   * - **1**: Phone number authentication.
   * 
   * - **2**: SMS authentication.
   * 
   * @example
   * 1,2
   */
  authType?: string;
  /**
   * @remarks
   * The bundle ID. This parameter is required when OsType is set to iOS. The value must be 1 to 128 characters in length and can contain digits, letters, hyphens (-), underscores (_), and periods (.).
   * 
   * @example
   * example.aliyundoc.com
   */
  bundleId?: string;
  /**
   * @remarks
   * The code for the China Mobile channel. By default, this parameter is left empty.
   * 
   * @example
   * 1
   */
  cmApiCode?: number;
  /**
   * @remarks
   * The code for the China Telecom channel. By default, this parameter is left empty.
   * 
   * @example
   * 3
   */
  ctApiCode?: number;
  /**
   * @remarks
   * The code for the China Unicom channel. By default, this parameter is left empty.
   * 
   * @example
   * 2
   */
  cuApiCode?: number;
  /**
   * @remarks
   * The email address used to receive the key. By default, this parameter is left empty.
   * 
   * @example
   * username@aliyundoc.com
   */
  email?: string;
  /**
   * @remarks
   * The app ID. This parameter is required when OsType is set to `Harmony`. The value must be a 19-digit number.
   * 
   * @example
   * 57658*********34905
   */
  hmAppIdentifier?: string;
  /**
   * @remarks
   * The package name. This parameter is required when OsType is set to `Harmony`. The value must be 7 to 127 characters in length, start with a letter, and can contain digits, letters, underscores (_), and periods (.).
   * 
   * @example
   * com.aliyun.harmonydemo
   */
  hmPackageName?: string;
  /**
   * @remarks
   * The package signature. This parameter is required when OsType is set to `Harmony`. The value must be 64 characters in length and can contain digits and letters.
   * 
   * @example
   * 65C0B**********D4E80A135636F9A17AFFB540E4E9D2520DC095B68120EA812
   */
  hmSignName?: string;
  /**
   * @remarks
   * The IP address whitelist. By default, this parameter is left empty.
   * 
   * @example
   * 139.9.xx.xx
   * 122.112.xx.xx
   * 139.9.xx.xx/24
   */
  ipWhiteList?: string;
  /**
   * @remarks
   * The origin address of the H5 scheme page. We recommend that you specify a domain name.
   * 
   * @example
   * https://h5.minexiot.com
   */
  origin?: string;
  /**
   * @remarks
   * The type of the terminal operating system. Valid values:
   * 
   * - iOS
   * - Android
   * - Harmony
   * - Web
   * 
   * This parameter is required.
   * 
   * @example
   * iOS
   */
  osType?: string;
  ownerId?: number;
  /**
   * @remarks
   * The package name. This parameter is required when OsType is set to Android. The value must be 1 to 128 characters in length and can contain digits, letters, hyphens (-), underscores (_), and periods (.).
   * 
   * @example
   * com.aliyun
   */
  packName?: string;
  /**
   * @remarks
   * The package signature. This parameter is required when OsType is set to Android. The value must be 32 characters in length and can contain digits and letters.
   * 
   * @example
   * ecf65**********8ea68eda4c4a084cb
   */
  packSign?: string;
  resourceOwnerAccount?: string;
  resourceOwnerId?: number;
  /**
   * @remarks
   * The scheme type. By default, this parameter is left empty.
   * 
   * @example
   * 0
   */
  sceneType?: string;
  /**
   * @remarks
   * The name of the scheme.
   * 
   * This parameter is required.
   * 
   * @example
   * One-tap logon authentication scheme
   */
  schemeName?: string;
  /**
   * @remarks
   * The bound SMS signature. This parameter takes effect only when AuthType includes 2 (SMS authentication). The signature must be created under the Phone Number Authentication product and approved.
   * 
   * @example
   * Alibaba Cloud SMS test dedicated
   */
  smsSignName?: string;
  /**
   * @remarks
   * The URL of the page used for the H5 scheme.
   * 
   * @example
   * https://h5.minexiot.com/
   */
  url?: string;
  static names(): { [key: string]: string } {
    return {
      appName: 'AppName',
      authType: 'AuthType',
      bundleId: 'BundleId',
      cmApiCode: 'CmApiCode',
      ctApiCode: 'CtApiCode',
      cuApiCode: 'CuApiCode',
      email: 'Email',
      hmAppIdentifier: 'HmAppIdentifier',
      hmPackageName: 'HmPackageName',
      hmSignName: 'HmSignName',
      ipWhiteList: 'IpWhiteList',
      origin: 'Origin',
      osType: 'OsType',
      ownerId: 'OwnerId',
      packName: 'PackName',
      packSign: 'PackSign',
      resourceOwnerAccount: 'ResourceOwnerAccount',
      resourceOwnerId: 'ResourceOwnerId',
      sceneType: 'SceneType',
      schemeName: 'SchemeName',
      smsSignName: 'SmsSignName',
      url: 'Url',
    };
  }

  static types(): { [key: string]: any } {
    return {
      appName: 'string',
      authType: 'string',
      bundleId: 'string',
      cmApiCode: 'number',
      ctApiCode: 'number',
      cuApiCode: 'number',
      email: 'string',
      hmAppIdentifier: 'string',
      hmPackageName: 'string',
      hmSignName: 'string',
      ipWhiteList: 'string',
      origin: 'string',
      osType: 'string',
      ownerId: 'number',
      packName: 'string',
      packSign: 'string',
      resourceOwnerAccount: 'string',
      resourceOwnerId: 'number',
      sceneType: 'string',
      schemeName: 'string',
      smsSignName: 'string',
      url: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

