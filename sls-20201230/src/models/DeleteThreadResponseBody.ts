// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DeleteThreadResponseBody extends $dara.Model {
  /**
   * @remarks
   * The ID of the request, which is used to locate the call during troubleshooting.
   * 
   * @example
   * 5B0A6B60BB6EE39764D458B5
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      requestId: 'requestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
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

