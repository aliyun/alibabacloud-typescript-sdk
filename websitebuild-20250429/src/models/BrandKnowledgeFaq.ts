// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class BrandKnowledgeFaq extends $dara.Model {
  /**
   * @remarks
   * The answer to the FAQ.
   * 
   * @example
   * Implementation services can be provided within the agreed scope
   */
  answer?: string;
  /**
   * @remarks
   * The FAQ text.
   * 
   * @example
   * Are implementation services provided?
   */
  question?: string;
  static names(): { [key: string]: string } {
    return {
      answer: 'Answer',
      question: 'Question',
    };
  }

  static types(): { [key: string]: any } {
    return {
      answer: 'string',
      question: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

