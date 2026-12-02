// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeBoundRamUsersResponseBody extends $dara.Model {
  /**
   * @remarks
   * The list of bound RAM user IDs.
   */
  ramIds?: string[];
  /**
   * @remarks
   * The unique ID of the request.
   * 
   * @example
   * 1CBAFFAB-B697-4049-A9B1-67E1FC5F****
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      ramIds: 'RamIds',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      ramIds: { 'type': 'array', 'itemType': 'string' },
      requestId: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.ramIds)) {
      $dara.Model.validateArray(this.ramIds);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

