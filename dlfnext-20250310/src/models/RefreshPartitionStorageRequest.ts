// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class RefreshPartitionStorageRequest extends $dara.Model {
  /**
   * @remarks
   * 要核查的一个分区名，例如 dt=2026-12-01/hour=09。
   * 
   * This parameter is required.
   * 
   * @example
   * dt=2026-12-01/hr=10
   */
  partitionName?: string;
  static names(): { [key: string]: string } {
    return {
      partitionName: 'partitionName',
    };
  }

  static types(): { [key: string]: any } {
    return {
      partitionName: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

