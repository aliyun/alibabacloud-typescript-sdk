// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class BrandKnowledgeMissing extends $dara.Model {
  /**
   * @remarks
   * The content not covered in the materials.
   * 
   * @example
   * Missing the main feature differences between the Standard Edition and the Professional Edition
   */
  missing?: string;
  /**
   * @remarks
   * The suggested supplementary materials.
   * 
   * @example
   * Supplement the existing service version comparison table
   */
  suggestMaterial?: string;
  static names(): { [key: string]: string } {
    return {
      missing: 'Missing',
      suggestMaterial: 'SuggestMaterial',
    };
  }

  static types(): { [key: string]: any } {
    return {
      missing: 'string',
      suggestMaterial: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

