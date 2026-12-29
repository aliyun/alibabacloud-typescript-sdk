// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ImageScore extends $dara.Model {
  /**
   * @remarks
   * The overall quality score of the image. This score is automatically evaluated by AI and is primarily based on subjective aesthetics. It is affected by multiple factors such as composition, brightness, contrast, color, and clarity. The value ranges from 0 to 1. A higher value indicates better quality.
   * 
   * @example
   * 0.736
   */
  overallQualityScore?: number;
  static names(): { [key: string]: string } {
    return {
      overallQualityScore: 'OverallQualityScore',
    };
  }

  static types(): { [key: string]: any } {
    return {
      overallQualityScore: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

