// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DisableProjectExtensionResponseBody extends $dara.Model {
  /**
   * @remarks
   * The request ID of the operation. This operation does not return the extension list. You can call ListEnabledExtensionsForProject to verify the result.
   * 
   * @example
   * 4BFA702A-9F6B-4ACF-81B5-0E6EF10EE824
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      requestId: 'RequestId',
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

