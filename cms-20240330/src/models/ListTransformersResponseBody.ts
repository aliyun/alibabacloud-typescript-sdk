// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { TransformerForView } from "./TransformerForView";


export class ListTransformersResponseBody extends $dara.Model {
  /**
   * @remarks
   * The maximum number of results per page.
   * 
   * @example
   * 10
   */
  maxResults?: number;
  /**
   * @remarks
   * The pagination token.
   * 
   * @example
   * xxxxxxxxxx
   */
  nextToken?: string;
  /**
   * @remarks
   * Id of the request
   * 
   * @example
   * 111111-222-333-1111-33333
   */
  requestId?: string;
  /**
   * @remarks
   * The list of event transformers.
   */
  transformerList?: TransformerForView[];
  static names(): { [key: string]: string } {
    return {
      maxResults: 'maxResults',
      nextToken: 'nextToken',
      requestId: 'requestId',
      transformerList: 'transformerList',
    };
  }

  static types(): { [key: string]: any } {
    return {
      maxResults: 'number',
      nextToken: 'string',
      requestId: 'string',
      transformerList: { 'type': 'array', 'itemType': TransformerForView },
    };
  }

  validate() {
    if(Array.isArray(this.transformerList)) {
      $dara.Model.validateArray(this.transformerList);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

