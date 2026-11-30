// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class EnableSearchServerlessResponseBody extends $dara.Model {
  /**
   * @remarks
   * The unique identifier of the request. This identifier is used to locate the request and is not a background task ID.
   * 
   * @example
   * 5E71541A-6007-4DCC-A38A-F872C31FEB45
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

