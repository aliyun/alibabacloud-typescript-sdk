// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ModifyAppRequest extends $dara.Model {
  /**
   * @remarks
   * The AppKey of the application, which uniquely identifies the application in API requests.
   * 
   * This parameter is required.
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
   * The Base64-encoded string of the image.
   * 
   * @example
   * Base64-encoded string of the image
   */
  encodedIcon?: string;
  /**
   * @remarks
   * The ID of the industry. Valid values:  
   *    
   *      * 0: social
   *      * 1: photography and videography
   *      * 2: productivity
   *      * 3: lifestyle
   *      * 4: food and drink
   *      * 5: utilities
   *      * 6: entertainment
   *      * 7: games
   *      * 8: kids
   *      * 9: education
   *      * 10: newspapers and magazines
   *      * 11: health and fitness
   *      * 12: travel
   *      * 13: music
   *      * 14: sports
   *      * 15: business
   *      * 16: news
   *      * 17: finance
   *      * 18: reference
   *      * 19: navigation
   *      * 20: medical
   *      * 21: books
   *      * 22: weather
   *      * 23: smart IoT
   * 
   * @example
   * 1
   */
  industryId?: number;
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
  static names(): { [key: string]: string } {
    return {
      appKey: 'AppKey',
      bundleId: 'BundleId',
      encodedIcon: 'EncodedIcon',
      industryId: 'IndustryId',
      name: 'Name',
      packageName: 'PackageName',
    };
  }

  static types(): { [key: string]: any } {
    return {
      appKey: 'string',
      bundleId: 'string',
      encodedIcon: 'string',
      industryId: 'number',
      name: 'string',
      packageName: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

