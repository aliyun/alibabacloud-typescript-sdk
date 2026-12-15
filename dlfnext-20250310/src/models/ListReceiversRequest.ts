// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListReceiversRequest extends $dara.Model {
  /**
   * @remarks
   * The maximum number of records to return in this request.
   * 
   * @example
   * 1000
   */
  maxResults?: number;
  /**
   * @remarks
   * The pagination token used to retrieve the next page of data. If the response does not provide a token, pass an empty string ("") or an empty character (\"\").
   * 
   * @example
   * ""
   */
  pageToken?: string;
  /**
   * @remarks
   * The name of the recipient.
   * 
   * @example
   * receiver_name
   */
  receiverName?: string;
  static names(): { [key: string]: string } {
    return {
      maxResults: 'maxResults',
      pageToken: 'pageToken',
      receiverName: 'receiverName',
    };
  }

  static types(): { [key: string]: any } {
    return {
      maxResults: 'number',
      pageToken: 'string',
      receiverName: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

