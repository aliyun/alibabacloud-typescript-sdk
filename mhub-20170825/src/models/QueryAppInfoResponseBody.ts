// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class QueryAppInfoResponseBodyAppInfo extends $dara.Model {
  /**
   * @remarks
   * The AppKey that uniquely identifies the application.
   * 
   * @example
   * 123456
   */
  appKey?: string;
  /**
   * @remarks
   * The name of the application.
   * 
   * @example
   * My application
   */
  appName?: string;
  /**
   * @remarks
   * The bundle ID of the iOS application.
   * 
   * @example
   * com.test.ios
   */
  bundleId?: string;
  /**
   * @remarks
   * Indicates whether the developer push certificate in the push configuration is available.
   * 
   * @example
   * false
   */
  certDevelopAvail?: boolean;
  /**
   * @remarks
   * The expiration time of the push developer certificate, in UTC format.
   * 
   * @example
   * 2020-12-16T06:25:52Z
   */
  certDevelopExpiration?: string;
  /**
   * @remarks
   * Indicates whether the production push certificate in the push configuration is available.
   * 
   * @example
   * false
   */
  certProductAvail?: boolean;
  /**
   * @remarks
   * The expiration time of the push production certificate, in UTC format.
   * 
   * @example
   * 2020-12-16T06:25:52Z
   */
  certProductExpiration?: string;
  /**
   * @remarks
   * The time when the application was created, in UTC format.
   * 
   * @example
   * 2020-12-16T06:25:52Z
   */
  createTime?: string;
  /**
   * @example
   * cn
   */
  dataRegion?: string;
  /**
   * @remarks
   * The Base64-encoded string of the icon image.
   * 
   * @example
   * Base64-encoded string of the icon image
   */
  encodedIcon?: string;
  /**
   * @remarks
   * The industry ID. Valid values:
   * - 0: Social.
   * - 1: Photo and Video.
   * - 2: Productivity.
   * - 3: Lifestyle.
   * - 4: Food and Drink.
   * - 5: Utilities.
   * - 6: Entertainment.
   * - 7: Games.
   * - 8: Kids.
   * - 9: Education.
   * - 10: Newspapers and Magazines.
   * - 11: Health and Fitness.
   * - 12: Travel.
   * - 13: Music.
   * - 14: Sports.
   * - 15: Business.
   * - 16: News.
   * - 17: Finance.
   * - 18: Reference.
   * - 19: Navigation.
   * - 20: Medical.
   * - 21: Books.
   * - 22: Weather.
   * - 23: Smart IoT.
   * 
   * @example
   * 1
   */
  industryId?: number;
  /**
   * @remarks
   * The package name of the Android application.
   * 
   * @example
   * com.test.android
   */
  packageName?: string;
  /**
   * @remarks
   * The ID of the workspace to which the application belongs.
   * 
   * @example
   * 1234
   */
  productId?: number;
  /**
   * @remarks
   * Indicates whether the application is in a read-only state.
   * 
   * > This field is used in specific scenarios and can be ignored if not needed.
   * 
   * @example
   * false
   */
  readonly?: boolean;
  /**
   * @remarks
   * The status of the application. Valid values:
   * - 0: Normal.
   * - -1: Soft deleted.
   * - -2: Permanently deleted.
   * 
   * @example
   * 0
   */
  status?: number;
  /**
   * @remarks
   * The type of the application. Valid values:
   * - 1: iOS.
   * - 2: Android.
   * - 8: Mobi web.
   * - 9: Mobi mobile.
   * 
   * @example
   * 1
   */
  type?: number;
  static names(): { [key: string]: string } {
    return {
      appKey: 'AppKey',
      appName: 'AppName',
      bundleId: 'BundleId',
      certDevelopAvail: 'CertDevelopAvail',
      certDevelopExpiration: 'CertDevelopExpiration',
      certProductAvail: 'CertProductAvail',
      certProductExpiration: 'CertProductExpiration',
      createTime: 'CreateTime',
      dataRegion: 'DataRegion',
      encodedIcon: 'EncodedIcon',
      industryId: 'IndustryId',
      packageName: 'PackageName',
      productId: 'ProductId',
      readonly: 'Readonly',
      status: 'Status',
      type: 'Type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      appKey: 'string',
      appName: 'string',
      bundleId: 'string',
      certDevelopAvail: 'boolean',
      certDevelopExpiration: 'string',
      certProductAvail: 'boolean',
      certProductExpiration: 'string',
      createTime: 'string',
      dataRegion: 'string',
      encodedIcon: 'string',
      industryId: 'number',
      packageName: 'string',
      productId: 'number',
      readonly: 'boolean',
      status: 'number',
      type: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class QueryAppInfoResponseBody extends $dara.Model {
  /**
   * @remarks
   * The basic information about the application.
   */
  appInfo?: QueryAppInfoResponseBodyAppInfo;
  /**
   * @remarks
   * The ID of the request.
   * 
   * @example
   * 126D4DDD-05A5-49B1-B18C-39C4A929BFB2
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      appInfo: 'AppInfo',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      appInfo: QueryAppInfoResponseBodyAppInfo,
      requestId: 'string',
    };
  }

  validate() {
    if(this.appInfo && typeof (this.appInfo as any).validate === 'function') {
      (this.appInfo as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

