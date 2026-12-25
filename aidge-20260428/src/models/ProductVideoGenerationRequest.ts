// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ProductVideoGenerationRequest extends $dara.Model {
  /**
   * @example
   * 9:16
   */
  aspectRatio?: string;
  /**
   * @example
   * auto
   */
  audioMode?: string;
  /**
   * @example
   * 15
   */
  duration?: number;
  /**
   * @example
   * standard
   */
  model?: string;
  /**
   * @remarks
   * This parameter is required.
   */
  productImages?: string[];
  /**
   * @remarks
   * This parameter is required.
   * 
   * @example
   * 白色简约陶瓷马克杯
   */
  productTitle?: string;
  /**
   * @example
   * 720P
   */
  resolution?: string;
  /**
   * @example
   * create a dog
   */
  script?: string;
  static names(): { [key: string]: string } {
    return {
      aspectRatio: 'aspect_ratio',
      audioMode: 'audio_mode',
      duration: 'duration',
      model: 'model',
      productImages: 'product_images',
      productTitle: 'product_title',
      resolution: 'resolution',
      script: 'script',
    };
  }

  static types(): { [key: string]: any } {
    return {
      aspectRatio: 'string',
      audioMode: 'string',
      duration: 'number',
      model: 'string',
      productImages: { 'type': 'array', 'itemType': 'string' },
      productTitle: 'string',
      resolution: 'string',
      script: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.productImages)) {
      $dara.Model.validateArray(this.productImages);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

