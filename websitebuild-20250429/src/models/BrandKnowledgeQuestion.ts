// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class BrandKnowledgeQuestion extends $dara.Model {
  /**
   * @example
   * 企业软件如何选型？
   */
  prompt?: string;
  /**
   * @example
   * NORMAL
   */
  purpose?: string;
  /**
   * @example
   * product_comparison
   */
  questionType?: string;
  /**
   * @example
   * 产品选择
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

