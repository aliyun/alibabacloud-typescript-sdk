// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class SubmitStoryboardMaterialGenerateRequest extends $dara.Model {
  /**
   * @remarks
   * The generation type.
   * 
   * @example
   * generateType
   */
  generateType?: string;
  /**
   * @remarks
   * The list of target material IDs as a JSON array string. All IDs must exist in the materials[] array of the storyboard. Only materials with sourceType set to ai_generated and containing a description or prompt can be submitted. Materials of the asset type are rejected. The operation is idempotent for each object: materials that are already being generated are not submitted again.
   * 
   * @example
   * "[\"mat_001\",\"mat_002\"]"
   */
  materialIds?: string;
  /**
   * @remarks
   * The storyboard ID.
   * 
   * @example
   * xxx134xxx
   */
  storyboardId?: string;
  static names(): { [key: string]: string } {
    return {
      generateType: 'GenerateType',
      materialIds: 'MaterialIds',
      storyboardId: 'StoryboardId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      generateType: 'string',
      materialIds: 'string',
      storyboardId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

