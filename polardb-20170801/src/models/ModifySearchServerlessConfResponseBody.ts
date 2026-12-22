// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ModifySearchServerlessConfResponseBody extends $dara.Model {
  /**
   * @remarks
   * The unique identifier of the current request, which is used to locate the request. This is not a background task ID.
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

