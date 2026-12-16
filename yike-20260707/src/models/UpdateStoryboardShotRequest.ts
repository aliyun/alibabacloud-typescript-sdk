// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateStoryboardShotRequest extends $dara.Model {
  /**
   * @remarks
   * The new planned duration of the shot in seconds. The value must be an integer ranging from 3 to 30. This parameter is optional. If you do not specify this parameter, the original duration is retained. Modifying the script usually does not require changing the duration. **You must specify this parameter if the duration changes.** Non-numeric or out-of-range values are rejected.
   * 
   * @example
   * 5
   */
  durationSeconds?: string;
  /**
   * @remarks
   * The new natural language description of the shot. This parameter is required and must be 1 to 2,048 characters in length.
   * 
   * @example
   * Close-up: The product is squeezed onto the back of the hand, showcasing its refreshing texture
   */
  shotDesc?: string;
  /**
   * @remarks
   * The ID of the shot to be updated. The shot must already exist in the shots[] array of the storyboard. Otherwise, the request is rejected. You can obtain this ID from the shots[].shotId field returned by the GetStoryboard operation.
   * 
   * @example
   * shot_00x
   */
  shotId?: string;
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
      durationSeconds: 'DurationSeconds',
      shotDesc: 'ShotDesc',
      shotId: 'ShotId',
      storyboardId: 'StoryboardId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      durationSeconds: 'string',
      shotDesc: 'string',
      shotId: 'string',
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

