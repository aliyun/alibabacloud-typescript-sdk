// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListDetectConfigsRequest extends $dara.Model {
  /**
   * @remarks
   * The name of the drift detection configuration. Fuzzy match is supported.
   * 
   * @example
   * test
   */
  detectConfigName?: string;
  /**
   * @remarks
   * The maximum number of records to return at a time. Valid values: 1 to 200. Default value: 100.
   * 
   * @example
   * 20
   */
  maxResults?: number;
  /**
   * @remarks
   * The pagination token. Set the value to the NextToken value returned from the previous API call.
   * 
   * @example
   * 30BaZ9ekYWXJdqshYecA++coNg7qT1Zbm3RfLyFIZeY=
   */
  nextToken?: string;
  static names(): { [key: string]: string } {
    return {
      detectConfigName: 'detectConfigName',
      maxResults: 'maxResults',
      nextToken: 'nextToken',
    };
  }

  static types(): { [key: string]: any } {
    return {
      detectConfigName: 'string',
      maxResults: 'number',
      nextToken: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

