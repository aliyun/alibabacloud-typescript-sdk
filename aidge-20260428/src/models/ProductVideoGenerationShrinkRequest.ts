// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ProductVideoGenerationShrinkRequest extends $dara.Model {
  /**
   * @example
   * 9:16
   */
  aspectRatio?: string;
  /**
   * @example
   * 15
   */
  duration?: number;
  /**
   * @remarks
   * This parameter is required.
   */
  productImagesShrink?: string;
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
      duration: 'duration',
      productImagesShrink: 'product_images',
      productTitle: 'product_title',
      resolution: 'resolution',
      script: 'script',
    };
  }

  static types(): { [key: string]: any } {
    return {
      aspectRatio: 'string',
      duration: 'number',
      productImagesShrink: 'string',
      productTitle: 'string',
      resolution: 'string',
      script: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

