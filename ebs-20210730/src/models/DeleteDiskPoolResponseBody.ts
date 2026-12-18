// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DeleteDiskPoolResponseBody extends $dara.Model {
  /**
   * @remarks
   * The number of cloud disks in the DiskPool. If the value is greater than 0, the DiskPool cannot be released.
   * 
   * @example
   * 0
   */
  diskCount?: number;
  /**
   * @remarks
   * The request ID. This ID is returned regardless of whether the API call is successful.
   * 
   * @example
   * A1C00637-AC84-5EFD-89B5-D5CE39F0F2B1
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      diskCount: 'DiskCount',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      diskCount: 'number',
      requestId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

