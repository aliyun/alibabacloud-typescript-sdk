// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CheckSasePermissionResponseBody extends $dara.Model {
  /**
   * @remarks
   * Indicates whether SASE service authorization has been granted.
   */
  authorize?: boolean;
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
      authorize: 'Authorize',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      authorize: 'boolean',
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

