// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { Snapshot } from "./Snapshot";


export class ListSnapshotsOutput extends $dara.Model {
  /**
   * @remarks
   * The token for querying the next page. This parameter is not returned when no more results are available.
   * 
   * @example
   * MTIzNCNhYmM=
   */
  nextToken?: string;
  /**
   * @remarks
   * The snapshot list.
   * 
   * This parameter is required.
   */
  snapshots?: Snapshot[];
  static names(): { [key: string]: string } {
    return {
      nextToken: 'nextToken',
      snapshots: 'snapshots',
    };
  }

  static types(): { [key: string]: any } {
    return {
      nextToken: 'string',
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

