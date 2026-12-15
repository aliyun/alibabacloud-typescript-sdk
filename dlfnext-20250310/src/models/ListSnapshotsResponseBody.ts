// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { Snapshot } from "./Snapshot";


export class ListSnapshotsResponseBody extends $dara.Model {
  /**
   * @remarks
   * The page token used to retrieve the next page of results. A null value indicates that the current query has reached the last page of results.
   * 
   * @example
   * E8ABEB1C3DB893D16576269017992F57
   */
  nextPageToken?: string;
  /**
   * @remarks
   * The list of snapshots.
   */
  snapshots?: Snapshot[];
  static names(): { [key: string]: string } {
    return {
      nextPageToken: 'nextPageToken',
      snapshots: 'snapshots',
    };
  }

  static types(): { [key: string]: any } {
    return {
      nextPageToken: 'string',
      snapshots: { 'type': 'array', 'itemType': Snapshot },
    };
  }

  validate() {
    if(Array.isArray(this.snapshots)) {
      $dara.Model.validateArray(this.snapshots);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

