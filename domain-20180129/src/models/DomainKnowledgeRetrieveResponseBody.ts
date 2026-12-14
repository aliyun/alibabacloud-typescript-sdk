// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DomainKnowledgeRetrieveResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The score of the retrieved text. A higher score indicates a more relevant result.
   * 
   * @example
   * 0.6
   */
  score?: number;
  /**
   * @remarks
   * Source of retrieve results.
   * 
   * @example
   * Domestic Business Knowledge Base
   */
  source?: string;
  /**
   * @remarks
   * Retrieved text.
   * 
   * @example
   * On Alibaba Cloud\"s domestic website, domain name renewal can be done through the following methods.
   */
  text?: string;
  static names(): { [key: string]: string } {
    return {
      score: 'Score',
      source: 'Source',
      text: 'Text',
    };
  }

  static types(): { [key: string]: any } {
    return {
      score: 'number',
      source: 'string',
      text: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DomainKnowledgeRetrieveResponseBody extends $dara.Model {
  /**
   * @remarks
   * The list of retrieve result.
   */
  data?: DomainKnowledgeRetrieveResponseBodyData[];
  /**
   * @remarks
   * Id of the request
   * 
   * @example
   * 019FABCB-6C7D-18FE-AA42-922BFC9555D9
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      data: 'Data',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      data: { 'type': 'array', 'itemType': DomainKnowledgeRetrieveResponseBodyData },
      requestId: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.data)) {
      $dara.Model.validateArray(this.data);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

