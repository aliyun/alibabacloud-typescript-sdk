// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { View } from "./View";


export class ListViewDetailsResponseBody extends $dara.Model {
  /**
   * @remarks
   * The pagination token used to retrieve the next page of results. A null value indicates that the current page is the last page of results.
   * 
   * @example
   * “”
   */
  nextPageToken?: string;
  /**
   * @remarks
   * The list of views.
   */
  viewDetails?: View[];
  static names(): { [key: string]: string } {
    return {
      nextPageToken: 'nextPageToken',
      viewDetails: 'viewDetails',
    };
  }

  static types(): { [key: string]: any } {
    return {
      nextPageToken: 'string',
      viewDetails: { 'type': 'array', 'itemType': View },
    };
  }

  validate() {
    if(Array.isArray(this.viewDetails)) {
      $dara.Model.validateArray(this.viewDetails);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

