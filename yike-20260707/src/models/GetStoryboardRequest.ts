// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetStoryboardRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the storyboard. This ID is returned by the CreateStoryboard operation and serves as the unique identifier for the storyboard.
   * 
   * @example
   * xxx134xxx
   */
  storyboardId?: string;
  static names(): { [key: string]: string } {
    return {
      storyboardId: 'StoryboardId',
    };
  }

  static types(): { [key: string]: any } {
    return {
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

