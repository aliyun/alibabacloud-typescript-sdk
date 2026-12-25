// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class SyncNotifyTargetFromV1ResponseBody extends $dara.Model {
  /**
   * @remarks
   * Id of the request
   * 
   * @example
   * 7b1c92d4-53ae-4f06-9a38-c2d870e165b9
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

