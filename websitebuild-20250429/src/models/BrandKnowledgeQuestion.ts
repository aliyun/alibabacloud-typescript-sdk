// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class BrandKnowledgeQuestion extends $dara.Model {
  /**
   * @remarks
   * The full question used for monitoring.
   * 
   * @example
   * How to select enterprise software?
   */
  prompt?: string;
  /**
   * @remarks
   * The purpose of the monitoring issue.
   * 
   * @example
   * NORMAL
   */
  purpose?: string;
  /**
   * @remarks
   * The optional GEO question type. This field is empty if it is not recorded in history.
   * 
   * @example
   * product_comparison
   */
  questionType?: string;
  /**
   * @remarks
   * The topic of the monitoring issue.
   * 
   * @example
   * Product selection
   */
  topic?: string;
  static names(): { [key: string]: string } {
    return {
      prompt: 'Prompt',
      purpose: 'Purpose',
      questionType: 'QuestionType',
      topic: 'Topic',
    };
  }

  static types(): { [key: string]: any } {
    return {
      prompt: 'string',
      purpose: 'string',
      questionType: 'string',
      topic: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

