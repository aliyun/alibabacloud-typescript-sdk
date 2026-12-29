// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateStoryboardShotRequest extends $dara.Model {
  /**
   * @remarks
   * The new planned duration of the shot in integer seconds. Valid values: 3 to 30. This parameter is optional. If you do not specify this parameter, the original duration is retained, because updating the description usually does not require changing the duration. **If the duration changes, you must specify this parameter.** Non-numeric or out-of-range values are rejected.
   * 
   * @example
   * 5
   */
  durationSeconds?: string;
  /**
   * @remarks
   * The new natural language description of the shot. The description must be 2,048 characters or fewer and cannot be empty. This parameter is required.
   * 
   * @example
   * Close-up: The product is squeezed onto the back of the hand, showcasing its refreshing texture
   */
  shotDesc?: string;
  /**
   * @remarks
   * The ID of the shot to update. The shot must already exist in the shots[] array of the storyboard. Otherwise, the request is rejected. You can obtain this ID from the shotId field in the shots[] array returned by GetStoryboard.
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

