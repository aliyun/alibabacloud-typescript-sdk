// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateStoryboardResponseBody extends $dara.Model {
  /**
   * @remarks
   * Id of the request
   * 
   * @example
   * ******11-DB8D-4A9A-875B-275798******
   */
  requestId?: string;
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
      requestId: 'RequestId',
      storyboardId: 'StoryboardId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      requestId: 'string',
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

