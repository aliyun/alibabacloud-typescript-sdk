// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


/**
 */
export class CreateAppResponseBodyAppInfo extends $dara.Model {
  /**
   * @remarks
   * The AppKey of the application, which uniquely identifies the application in API requests.
   * 
   * @example
   * 123456
   */
  appKey?: string;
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
   * The UTC time when the application was created.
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
   * The description of the application.
   * 
   * @example
   * Application description
   */
  description?: string;
  /**
   * @remarks
   * The UTC time when the application was last modified.
   * 
   * @example
   * 2020-12-16T06:25:52Z
   */
  modifyTime?: string;
  /**
   * @remarks
   * The name of the application.
   * 
   * @example
   * My application
   */
  name?: string;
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
   * 123456
   */
  productId?: number;
  /**
   * @remarks
   * The type of the application. Valid values:
   * - 1: iOS
   * - 2: Android
   * - 8: Mobi web
   * - 9: Mobi mobile
   * 
   * @example
   * 1
   */
  type?: number;
  static names(): { [key: string]: string } {
    return {
      appKey: 'AppKey',
      bundleId: 'BundleId',
      createTime: 'CreateTime',
      dataRegion: 'DataRegion',
      description: 'Description',
      modifyTime: 'ModifyTime',
      name: 'Name',
      packageName: 'PackageName',
      productId: 'ProductId',
      type: 'Type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      appKey: 'string',
      bundleId: 'string',
      createTime: 'string',
      dataRegion: 'string',
      description: 'string',
      modifyTime: 'string',
      name: 'string',
      packageName: 'string',
      productId: 'number',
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

export class CreateAppResponseBody extends $dara.Model {
  /**
   * @remarks
   * The basic information of the application.
   */
  appInfo?: CreateAppResponseBodyAppInfo;
  /**
   * @remarks
   * The unique identifier of the request.
   * 
   * @example
   * 126D4DDD-05A5-49B1-B18C-39C4A929****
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
      appInfo: CreateAppResponseBodyAppInfo,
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

