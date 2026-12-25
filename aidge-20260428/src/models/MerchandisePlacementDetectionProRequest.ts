// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class MerchandisePlacementDetectionProRequest extends $dara.Model {
  /**
   * @remarks
   * The HTTPS URL of the display image to be detected.
   * 
   * This parameter is required.
   * 
   * @example
   * https://example.com/image.jpg
   */
  imageUrl?: string;
  /**
   * @example
   * kb-202609120001
   */
  ragId?: string;
  /**
   * @remarks
   * The detection rule. If this parameter is not empty, it takes precedence as the model prompt.
   * 
   * @example
   * Recognize all Genki Forest beverages on the shelf and draw bounding boxes around their positions
   */
  rule?: string;
  /**
   * @example
   * 5
   */
  topK?: number;
  /**
   * @remarks
   * The product type. If the Rule parameter is empty, you must set this parameter to Genki Forest.
   * 
   * @example
   * Genki Forest
   */
  type?: string;
  static names(): { [key: string]: string } {
    return {
      imageUrl: 'ImageUrl',
      ragId: 'RagId',
      rule: 'Rule',
      topK: 'TopK',
      type: 'Type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      imageUrl: 'string',
      ragId: 'string',
      rule: 'string',
      topK: 'number',
      type: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

