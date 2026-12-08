// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { Gym } from "./Gym";


export class ListGymsResponseBody extends $dara.Model {
  /**
   * @remarks
   * The basic information about the training gyms on the current page. Deep-level fields such as params and result in config, assets, and actions are omitted.
   */
  gyms?: Gym[];
  /**
   * @remarks
   * The maximum number of items per page used in the current query.
   * 
   * @example
   * 50
   */
  maxResults?: number;
  /**
   * @remarks
   * The pagination token for the next page. A valid value is returned only when more matching results exist.
   * 
   * @example
   * MTIzNDU2Nzg5MA==
   */
  nextToken?: string;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * 9ACFB10A-1B2C-4D4E-8F6A-7B8C9D0E1F2A
   */
  requestId?: string;
  /**
   * @remarks
   * The total number of training gyms that meet all filter conditions.
   * 
   * @example
   * 1
   */
  totalCount?: number;
  static names(): { [key: string]: string } {
    return {
      gyms: 'gyms',
      maxResults: 'maxResults',
      nextToken: 'nextToken',
      requestId: 'requestId',
      totalCount: 'totalCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      gyms: { 'type': 'array', 'itemType': Gym },
      maxResults: 'number',
      nextToken: 'string',
      requestId: 'string',
      totalCount: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.gyms)) {
      $dara.Model.validateArray(this.gyms);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

