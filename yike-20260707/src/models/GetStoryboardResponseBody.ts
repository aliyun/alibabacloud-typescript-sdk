// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetStoryboardResponseBody extends $dara.Model {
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
   * The complete JSON of the storyboard.
   * 
   * @example
   * {"xxx":"xxx"}
   */
  storyboard?: string;
  static names(): { [key: string]: string } {
    return {
      requestId: 'RequestId',
      storyboard: 'Storyboard',
    };
  }

  static types(): { [key: string]: any } {
    return {
      requestId: 'string',
      storyboard: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

