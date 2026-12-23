// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class QueryProductInfoResponseBodyProductInfo extends $dara.Model {
  /**
   * @remarks
   * The time when the application was created, in UTC format.
   * 
   * @example
   * 2022-12-02T09:50:01Z
   */
  createTime?: string;
  /**
   * @remarks
   * The brief description of the project.
   * 
   * @example
   * endpoint for ecs: kangaroo-xuanji-cn-hangzhou-ecs-console-mirror-0(i-bp1fs84ua5zw4aljdlh1)
   */
  description?: string;
  /**
   * @remarks
   * The Base64 string of the icon image.
   * 
   * @example
   * Base64 string of the icon image
   */
  encodedIcon?: string;
  /**
   * @remarks
   * The name of the icon image.
   * 
   * @example
   * Icon name
   */
  iconName?: string;
  /**
   * @remarks
   * The industry ID. Valid values:
   *      * 0: Social Networking
   *      * 1: Photo and Video
   *      * 2: Productivity
   *      * 3: Lifestyle
   *      * 4: Food and Drink
   *      * 5: Utilities
   *      * 6: Entertainment
   *      * 7: Games
   *      * 8: Kids
   *      * 9: Education
   *      * 10: Newsstand
   *      * 11: Health and Fitness
   *      * 12: Travel
   *      * 13: Music
   *      * 14: Sports
   *      * 15: Business
   *      * 16: News
   *      * 17: Finance
   *      * 18: Reference
   *      * 19: Navigation
   *      * 20: Medical
   *      * 21: Books
   *      * 22: Weather
   *      * 23: AIoT
   * 
   * @example
   * 1
   */
  industryId?: number;
  /**
   * @remarks
   * The name of the project.
   * 
   * @example
   * My Project
   */
  name?: string;
  /**
   * @remarks
   * The platforms of the applications in the project, including Android and iOS.
   * 
   * @example
   * linux/amd64
   */
  platforms?: string;
  /**
   * @remarks
   * The ID of the project.
   * 
   * @example
   * 3910360
   */
  productId?: number;
  /**
   * @remarks
   * Indicates whether the project is read-only.
   * 
   * > This field is used in specific scenarios and can be ignored if not needed.
   * 
   * @example
   * false
   */
  readonly?: boolean;
  static names(): { [key: string]: string } {
    return {
      createTime: 'CreateTime',
      description: 'Description',
      encodedIcon: 'EncodedIcon',
      iconName: 'IconName',
      industryId: 'IndustryId',
      name: 'Name',
      platforms: 'Platforms',
      productId: 'ProductId',
      readonly: 'Readonly',
    };
  }

  static types(): { [key: string]: any } {
    return {
      createTime: 'string',
      description: 'string',
      encodedIcon: 'string',
      iconName: 'string',
      industryId: 'number',
      name: 'string',
      platforms: 'string',
      productId: 'number',
      readonly: 'boolean',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class QueryProductInfoResponseBody extends $dara.Model {
  /**
   * @remarks
   * The details of the project.
   */
  productInfo?: QueryProductInfoResponseBodyProductInfo;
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
      productInfo: 'ProductInfo',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      productInfo: QueryProductInfoResponseBodyProductInfo,
      requestId: 'string',
    };
  }

  validate() {
    if(this.productInfo && typeof (this.productInfo as any).validate === 'function') {
      (this.productInfo as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

