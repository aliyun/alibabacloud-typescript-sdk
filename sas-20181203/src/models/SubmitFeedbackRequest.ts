// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class SubmitFeedbackRequest extends $dara.Model {
  /**
   * @remarks
   * The list of keys for the uploaded attachments.
   */
  userAttachments?: string[];
  /**
   * @remarks
   * The feedback content.
   * 
   * This parameter is required.
   * 
   * @example
   * The \"field\" field needs to be made accessible.
   */
  userContent?: string;
  static names(): { [key: string]: string } {
    return {
      userAttachments: 'UserAttachments',
      userContent: 'UserContent',
    };
  }

  static types(): { [key: string]: any } {
    return {
      userAttachments: { 'type': 'array', 'itemType': 'string' },
      userContent: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.userAttachments)) {
      $dara.Model.validateArray(this.userAttachments);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

