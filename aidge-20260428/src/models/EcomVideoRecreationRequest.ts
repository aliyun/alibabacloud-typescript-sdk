// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class EcomVideoRecreationRequestInputProductInfo extends $dara.Model {
  /**
   * @remarks
   * The product category.  
   * Example: Women\"s clothing/Sun protection clothing
   * 
   * @example
   * Women\"s clothing/sun protection clothing
   */
  category?: string;
  /**
   * @remarks
   * The actual product information (such as SKU, brand, color, material, size, specifications, logo, and usage instructions), used to constrain voiceover facts.  
   * Example: Pale yellow, cooling fabric, sun protection down to the back of the hand, UPF50+
   * 
   * @example
   * Light moon yellow, cool-touch fabric, sun protection extending to the back of the hand, UPF50+
   */
  detail?: string;
  /**
   * @remarks
   * Required for product replacement. The name of the target product to be replaced. Maximum length: 200 characters.  
   * Example: Pale yellow cooling sun protection clothing
   * 
   * @example
   * Light moon yellow cool-touch sun protection clothing
   */
  title?: string;
  static names(): { [key: string]: string } {
    return {
      category: 'Category',
      detail: 'Detail',
      title: 'Title',
    };
  }

  static types(): { [key: string]: any } {
    return {
      category: 'string',
      detail: 'string',
      title: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class EcomVideoRecreationRequestInput extends $dara.Model {
  /**
   * @remarks
   * The description or supplementary constraints for the target person during person replacement. Length: 1 to 500 characters. Required when PersonReferenceImageUrls is not provided.   
   * Example: The target person is an adult male, retaining the original clothing and actions.
   * 
   * @example
   * The target character is an adult male, with the original costume and movements preserved.
   */
  changeDescription?: string;
  /**
   * @remarks
   * The replacement mode. Valid values: product_replacement (default) and person_replacement.
   * 
   * @example
   * product_replacement
   */
  mode?: string;
  /**
   * @remarks
   * The URLs of the reference images for the target person during person replacement. You can provide 1 to 5 images, which must be of the same person. We recommend arranging them in the order of facial close-up, front, 45-degree angle, side, and back.
   * 
   * @example
   * ["https://example.com/person.jpg"]
   */
  personReferenceImageUrls?: string[];
  /**
   * @remarks
   * Required for product replacement. The URL of the target product image. You can upload 1 to 8 images for the same SKU. If more than 8 images are passed, only the first 8 images are used. We recommend that the subject is clear, unoccluded, and has a clean background.
   * 
   * @example
   * ["https://example.com/product.png"]
   */
  productImageUrls?: string[];
  /**
   * @remarks
   * The target product information. We recommend that you fill in this field to improve voiceover accuracy.
   */
  productInfo?: EcomVideoRecreationRequestInputProductInfo;
  /**
   * @remarks
   * The generation mode. Default value: reference. Valid values: reference (directly references the original video) and rebuild (deconstructs the original video before regenerating). The reference mode only supports input videos up to 60 seconds.
   * 
   * @example
   * reference
   */
  recreateMode?: string;
  /**
   * @remarks
   * The HTTP(S) URL of the reference video. The duration ranges from 2 to 360 seconds. The URL must remain accessible during task execution. We recommend a validity period of no less than 24 hours.
   * 
   * This parameter is required.
   * 
   * @example
   * https://example.com/source.mp4
   */
  sourceVideoUrl?: string;
  static names(): { [key: string]: string } {
    return {
      changeDescription: 'ChangeDescription',
      mode: 'Mode',
      personReferenceImageUrls: 'PersonReferenceImageUrls',
      productImageUrls: 'ProductImageUrls',
      productInfo: 'ProductInfo',
      recreateMode: 'RecreateMode',
      sourceVideoUrl: 'SourceVideoUrl',
    };
  }

  static types(): { [key: string]: any } {
    return {
      changeDescription: 'string',
      mode: 'string',
      personReferenceImageUrls: { 'type': 'array', 'itemType': 'string' },
      productImageUrls: { 'type': 'array', 'itemType': 'string' },
      productInfo: EcomVideoRecreationRequestInputProductInfo,
      recreateMode: 'string',
      sourceVideoUrl: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.personReferenceImageUrls)) {
      $dara.Model.validateArray(this.personReferenceImageUrls);
    }
    if(Array.isArray(this.productImageUrls)) {
      $dara.Model.validateArray(this.productImageUrls);
    }
    if(this.productInfo && typeof (this.productInfo as any).validate === 'function') {
      (this.productInfo as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class EcomVideoRecreationRequestOutputSubtitles extends $dara.Model {
  /**
   * @remarks
   * Specifies whether to enable subtitles.
   */
  enabled?: boolean;
  static names(): { [key: string]: string } {
    return {
      enabled: 'Enabled',
    };
  }

  static types(): { [key: string]: any } {
    return {
      enabled: 'boolean',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class EcomVideoRecreationRequestOutput extends $dara.Model {
  /**
   * @remarks
   * The target duration in seconds. In reference mode, the input value is ignored and forced to -1, following the original video duration. In rebuild mode, you can pass an integer from 5 to 60 seconds, or pass -1 for automatic duration.
   * 
   * @example
   * -1
   */
  duration?: number;
  /**
   * @remarks
   * The output resolution. Default value: 720p.
   * 
   * @example
   * 720p、1080p
   */
  quality?: string;
  /**
   * @remarks
   * The output aspect ratio. Default value: auto (automatically matches the original video).
   * 
   * @example
   * auto、9:16、3:4、1:1、4:3、16:9
   */
  ratio?: string;
  /**
   * @remarks
   * The subtitle settings.
   */
  subtitles?: EcomVideoRecreationRequestOutputSubtitles;
  static names(): { [key: string]: string } {
    return {
      duration: 'Duration',
      quality: 'Quality',
      ratio: 'Ratio',
      subtitles: 'Subtitles',
    };
  }

  static types(): { [key: string]: any } {
    return {
      duration: 'number',
      quality: 'string',
      ratio: 'string',
      subtitles: EcomVideoRecreationRequestOutputSubtitles,
    };
  }

  validate() {
    if(this.subtitles && typeof (this.subtitles as any).validate === 'function') {
      (this.subtitles as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class EcomVideoRecreationRequest extends $dara.Model {
  /**
   * @remarks
   * The input parameters for video recreation.
   * 
   * This parameter is required.
   */
  input?: EcomVideoRecreationRequestInput;
  /**
   * @remarks
   * The output specifications and subtitle configuration for the final video.
   */
  output?: EcomVideoRecreationRequestOutput;
  static names(): { [key: string]: string } {
    return {
      input: 'Input',
      output: 'Output',
    };
  }

  static types(): { [key: string]: any } {
    return {
      input: EcomVideoRecreationRequestInput,
      output: EcomVideoRecreationRequestOutput,
    };
  }

  validate() {
    if(this.input && typeof (this.input as any).validate === 'function') {
      (this.input as any).validate();
    }
    if(this.output && typeof (this.output as any).validate === 'function') {
      (this.output as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

