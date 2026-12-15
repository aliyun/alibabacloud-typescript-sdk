// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { ShareResource } from "./ShareResource";


export class ListShareResourcesResponseBody extends $dara.Model {
  /**
   * @remarks
   * The ID of the data catalog.
   * 
   * @example
   * clg-paimon-xxxx
   */
  catalogId?: string;
  /**
   * @remarks
   * The pagination token used to retrieve the next page of data. A null value indicates that the last page of results is returned.
   * 
   * @example
   * ""
   */
  nextPageToken?: string;
  /**
   * @remarks
   * The list of shared resources.
   */
  shareResources?: ShareResource[];
  static names(): { [key: string]: string } {
    return {
      catalogId: 'catalogId',
      nextPageToken: 'nextPageToken',
      shareResources: 'shareResources',
    };
  }

  static types(): { [key: string]: any } {
    return {
      catalogId: 'string',
      nextPageToken: 'string',
      shareResources: { 'type': 'array', 'itemType': ShareResource },
    };
  }

  validate() {
    if(Array.isArray(this.shareResources)) {
      $dara.Model.validateArray(this.shareResources);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

