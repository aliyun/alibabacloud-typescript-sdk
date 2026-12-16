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
   * The list of target material IDs in the form of a JSON array string. All specified IDs must exist in the materials[] array of the storyboard. Only materials whose sourceType is ai_generated and that have a description or prompt can be submitted. Materials of the asset type are rejected. The operation is idempotent per object: materials that are already being generated are not resubmitted.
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

