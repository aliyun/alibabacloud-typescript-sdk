// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateStoryboardMaterialRequest extends $dara.Model {
  /**
   * @remarks
   * The material information.
   * 
   * @example
   * [{\"materialType\":\"image\",\"sourceType\":\"asset\",\"assetUrl\":\"http://aiacs.idlbv65r.prod.xaliyun.com/probe2.png\"}]
   */
  materials?: string;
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
      materials: 'Materials',
      storyboardId: 'StoryboardId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      materials: 'string',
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

