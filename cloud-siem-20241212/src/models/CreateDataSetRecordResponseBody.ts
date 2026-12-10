// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateDataSetRecordResponseBody extends $dara.Model {
  /**
   * @remarks
   * The primary key value of the created record.
   * 
   * @example
   * tf-t0-3-record
   */
  data?: string;
  /**
   * @remarks
   * The unique identifier of the request.
   * 
   * @example
   * B32A6AC4-9D33-4A2B-89D4-9116B51E7F50
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      data: 'Data',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      data: 'string',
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

