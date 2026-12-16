// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetFeedbackInfoRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the feedback ticket.
   * > You can call the [ListFeedback](~~ListFeedback~~) operation to obtain this parameter.
   * 
   * This parameter is required.
   * 
   * @example
   * 818a1fa5-42d8-48d8-8a24-8d67ed9e****
   */
  feedbackId?: string;
  /**
   * @remarks
   * The language of the request and response messages. Default value: **zh**. Valid values:
   * - **zh**: Chinese.
   * - **en**: English.
   * 
   * @example
   * zh
   */
  lang?: string;
  static names(): { [key: string]: string } {
    return {
      feedbackId: 'FeedbackId',
      lang: 'Lang',
    };
  }

  static types(): { [key: string]: any } {
    return {
      feedbackId: 'string',
      lang: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

