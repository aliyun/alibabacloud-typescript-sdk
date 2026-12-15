// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CleanRoomRunAsset extends $dara.Model {
  /**
   * @remarks
   * The asset version frozen at runtime.
   * 
   * @example
   * 2
   */
  assetVersion?: number;
  /**
   * @remarks
   * The asset referenced at runtime, in the format of <participant alias>.<asset alias>.
   * 
   * @example
   * owner.trips
   */
  ref?: string;
  /**
   * @remarks
   * The Paimon snapshot ID frozen at runtime.
   * 
   * @example
   * 1
   */
  snapshotId?: number;
  static names(): { [key: string]: string } {
    return {
      assetVersion: 'assetVersion',
      ref: 'ref',
      snapshotId: 'snapshotId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      assetVersion: 'number',
      ref: 'string',
      snapshotId: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

