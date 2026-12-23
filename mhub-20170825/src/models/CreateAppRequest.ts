// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateAppRequest extends $dara.Model {
  /**
   * @remarks
   * The bundle ID of the iOS application. This parameter is required when you create an iOS application.
   * 
   * @example
   * com.test.ios
   */
  bundleId?: string;
  complianceConfirmed?: boolean;
  /**
   * @example
   * cn
   */
  dataRegion?: string;
  /**
   * @remarks
   * The Base64-encoded string of the image.
   * 
   * @example
   * Base64-encoded image string
   */
  encodedIcon?: string;
  /**
   * @remarks
   * The ID of the industry to which the application belongs. Valid values:
   * - 0: Social
   * - 1: Photo and video
   * - 2: Productivity
   * - 3: Lifestyle
   * - 4: Food and drink
   * - 5: Utilities
   * - 6: Entertainment
   * - 7: Games
   * - 8: Kids
   * - 9: Education
   * - 10: Newspapers and magazines
   * - 11: Health and fitness
   * - 12: Travel
   * - 13: Music
   * - 14: Sports
   * - 15: Business
   * - 16: News
   * - 17: Finance
   * - 18: Reference
   * - 19: Navigation
   * - 20: Medical
   * - 21: Books
   * - 22: Weather
   * - 23: Smart IoT
   * 
   * @example
   * 1
   */
  industryId?: string;
  /**
   * @remarks
   * The name of the application. The name can be up to 26 characters in length and cannot contain special characters other than underscores.
   * 
   * This parameter is required.
   * 
   * @example
   * My application
   */
  name?: string;
  /**
   * @remarks
   * The package name of the Android application. This parameter is required when you create an Android application.
   * 
   * @example
   * com.test.android
   */
  packageName?: string;
  /**
   * @remarks
   * The ID of the workspace where the application is created.
   * 
   * This parameter is required.
   * 
   * @example
   * 123456
   */
  productId?: string;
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
      bundleId: 'BundleId',
      complianceConfirmed: 'ComplianceConfirmed',
      dataRegion: 'DataRegion',
      encodedIcon: 'EncodedIcon',
      industryId: 'IndustryId',
      name: 'Name',
      packageName: 'PackageName',
      productId: 'ProductId',
      type: 'Type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      bundleId: 'string',
      complianceConfirmed: 'boolean',
      dataRegion: 'string',
      encodedIcon: 'string',
      industryId: 'string',
      name: 'string',
      packageName: 'string',
      productId: 'string',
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

