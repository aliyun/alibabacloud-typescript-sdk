// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class SubmitStoryboardComposeRequest extends $dara.Model {
  /**
   * @remarks
   * The composition parameters in JSON string format. This parameter is optional. Fields:
   * - subtitleParams (Object): The subtitle parameter object, which is passed through to the engine as-is.
   * - bgmUrl (String): The URL of the background music. The URL must start with http:// or https:// and be no more than 2,048 characters in length. Otherwise, the request is rejected.
   * - shotIds (Array): The array of shot IDs that participate in the composition and their sequence. By default, all completed shots are used. If this field is specified, each item must be a completed shot that has the status of completed and video artifacts generated. Otherwise, the request is rejected.
   * 
   * @example
   * "{\"bgmUrl\":\"https://example.com/bgm.mp3\",\"shotIds\":[\"shot_001\",\"shot_002\"]}"
   */
  composeParams?: string;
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
      composeParams: 'ComposeParams',
      storyboardId: 'StoryboardId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      composeParams: 'string',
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

