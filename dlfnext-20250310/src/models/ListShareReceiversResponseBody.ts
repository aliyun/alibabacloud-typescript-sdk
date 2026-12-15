// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { Receiver } from "./Receiver";


export class ListShareReceiversResponseBody extends $dara.Model {
  /**
   * @remarks
   * The pagination token used to retrieve the next page of data. A null value indicates that the current page is the last page of results.
   * 
   * @example
   * “”
   */
  nextPageToken?: string;
  /**
   * @remarks
   * The list of receivers.
   */
  receivers?: Receiver[];
  static names(): { [key: string]: string } {
    return {
      nextPageToken: 'nextPageToken',
      receivers: 'receivers',
    };
  }

  static types(): { [key: string]: any } {
    return {
      nextPageToken: 'string',
      receivers: { 'type': 'array', 'itemType': Receiver },
    };
  }

  validate() {
    if(Array.isArray(this.receivers)) {
      $dara.Model.validateArray(this.receivers);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

