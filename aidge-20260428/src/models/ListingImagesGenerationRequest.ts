// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListingImagesGenerationRequest extends $dara.Model {
  /**
   * @remarks
   * Specifies whether the first image has a white background. This parameter takes effect only when the suite type is mainImage and no reference images are provided. If set to true, the first image is generated with a white background. If reference images are provided, this parameter does not take effect. Default value: false.
   * 
   * @example
   * false
   */
  firstImageWhiteBackground?: boolean;
  /**
   * @remarks
   * The product image URLs. Supports multiple specifications or angles for the same product. The lite mode supports up to 2 images, and the plus mode supports up to 5 images. We recommend using white-background images. The URLs must be publicly accessible over HTTP or HTTPS. Supported formats: JPG, JPEG, PNG, BMP, and WEBP. Resolution: 256 to 2,049 pixels per side. Maximum file size: 10 MB.
   * 
   * This parameter is required.
   * 
   * @example
   * ["https://example.com/product.png"]
   */
  imageUrl?: string[];
  /**
   * @remarks
   * The generation mode. Valid values:
   * - plus: The only supported value.
   * 
   * This parameter is required.
   * 
   * @example
   * lite
   */
  mode?: string;
  /**
   * @remarks
   * The product description. The length is 1 to 2,000 characters. It can include materials, specifications, usage, and actual selling points, which are used to generate the suite content.
   * 
   * @example
   * Ergonomic office chair with adjustable lumbar support
   */
  productDescription?: string;
  /**
   * @remarks
   * The product title. The length is 1 to 200 characters.
   * 
   * This parameter is required.
   * 
   * @example
   * Ergonomic Office Chair
   */
  productTitle?: string;
  /**
   * @remarks
   * The aspect ratio. Valid values: 1:1, 2:3, 3:2, 3:4, 4:3, 9:16, and 16:9. This parameter takes effect only for main images and detail images. Both A+ types use fixed sizes, so this parameter does not take effect for A+ images. Default value: 1:1.
   * 
   * @example
   * 1:1
   */
  ratio?: string;
  /**
   * @remarks
   * The layout reference images for each page. If specified, the number of images must equal RequestedImageCount, and the images correspond to each page in array order. Currently, this parameter references the structural layout, while the overall style is provided by separate style text. Upload as many images as you need to generate. Maximum number of images: 8.
   * 
   * @example
   * ["https://example.com/reference.png"]
   */
  referenceImageUrl?: string[];
  /**
   * @remarks
   * The number of images to generate. When no reference images are provided, the valid values are integers from 4 to 8. Default value: 6.
   * 
   * @example
   * 6
   */
  requestedImageCount?: number;
  /**
   * @remarks
   * The resolution. Valid values:
   * - 1K: 1K resolution.
   * - 2K: 2K resolution.
   * This parameter is required for non-A+ suites. It does not take effect when SuiteType is set to aplus or aplusProWeb.
   * 
   * @example
   * 1K
   */
  resolution?: string;
  /**
   * @remarks
   * The suite image type. Valid values:
   * - mainImage: Main image.
   * - detailImage: Detail image.
   * - aplus: Standard A+ image.
   * - aplusProWeb: Premium A+ image for web.
   * 
   * This parameter is required.
   * 
   * @example
   * mainImage
   */
  suiteType?: string;
  /**
   * @remarks
   * The target language code. Valid values:
   * - zh: Chinese.
   * - en: English.
   * - de: German.
   * - fr: French.
   * - ru: Russian.
   * - it: Italian.
   * - es: Spanish.
   * - ko: Korean.
   * - th: Thai.
   * - pt: Portuguese.
   * - ms: Malay.
   * - nl: Dutch.
   * - pl: Polish.
   * - sv: Swedish.
   * - tr: Turkish.
   * - ja: Japanese.
   * 
   * This parameter is required.
   * 
   * @example
   * en
   */
  targetLanguage?: string;
  static names(): { [key: string]: string } {
    return {
      firstImageWhiteBackground: 'FirstImageWhiteBackground',
      imageUrl: 'ImageUrl',
      mode: 'Mode',
      productDescription: 'ProductDescription',
      productTitle: 'ProductTitle',
      ratio: 'Ratio',
      referenceImageUrl: 'ReferenceImageUrl',
      requestedImageCount: 'RequestedImageCount',
      resolution: 'Resolution',
      suiteType: 'SuiteType',
      targetLanguage: 'TargetLanguage',
    };
  }

  static types(): { [key: string]: any } {
    return {
      firstImageWhiteBackground: 'boolean',
      imageUrl: { 'type': 'array', 'itemType': 'string' },
      mode: 'string',
      productDescription: 'string',
      productTitle: 'string',
      ratio: 'string',
      referenceImageUrl: { 'type': 'array', 'itemType': 'string' },
      requestedImageCount: 'number',
      resolution: 'string',
      suiteType: 'string',
      targetLanguage: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.imageUrl)) {
      $dara.Model.validateArray(this.imageUrl);
    }
    if(Array.isArray(this.referenceImageUrl)) {
      $dara.Model.validateArray(this.referenceImageUrl);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

