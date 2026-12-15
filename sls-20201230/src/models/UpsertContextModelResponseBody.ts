// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpsertContextModelResponseBody extends $dara.Model {
  /**
   * @remarks
   * The status of the call result. If the write operation is successful, success is returned. A single model can contain up to 50,000 elements, and a single request can include up to 2,000 elements. If either limit is exceeded, no elements are written in the current request.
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

