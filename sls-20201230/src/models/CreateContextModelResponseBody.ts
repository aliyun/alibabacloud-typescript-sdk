// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateContextModelResponseBody extends $dara.Model {
  /**
   * @remarks
   * The call result status. If the creation is successful, `success` is returned. If the call fails, the error is indicated by the HTTP status code and `errorCode`, and this field is not returned.
   * 
   * @example
   * success
   */
  status?: string;
  static names(): { [key: string]: string } {
    return {
      status: 'status',
    };
  }

  static types(): { [key: string]: any } {
    return {
      status: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

