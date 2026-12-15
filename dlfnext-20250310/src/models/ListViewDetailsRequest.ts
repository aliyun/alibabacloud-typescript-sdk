// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListViewDetailsRequest extends $dara.Model {
  /**
   * @remarks
   * The maximum number of records to retrieve at a time.
   * 
   * @example
   * 1000
   */
  maxResults?: number;
  /**
   * @remarks
   * The pagination token used to retrieve the next page of results. If not provided in the response, pass an empty string ("") or an empty character (\"\").
   * 
   * @example
   * ""
   */
  pageToken?: string;
  /**
   * @remarks
   * The fuzzy match pattern for the view name.
   * 
   * @example
   * view%
   */
  viewNamePattern?: string;
  static names(): { [key: string]: string } {
    return {
      maxResults: 'maxResults',
      pageToken: 'pageToken',
      viewNamePattern: 'viewNamePattern',
    };
  }

  static types(): { [key: string]: any } {
    return {
      maxResults: 'number',
      pageToken: 'string',
      viewNamePattern: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

