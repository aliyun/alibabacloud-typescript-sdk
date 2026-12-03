// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class KillJobsResponseBody extends $dara.Model {
  /**
   * @remarks
   * Returns success if the operation is successful.
   * 
   * @example
   * success
   */
  data?: string;
  /**
   * @remarks
   * Indicates whether the operation is successful. If the value is not empty and is not 200, the operation failed.
   * 
   * @example
   * 200
   */
  httpCode?: number;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * 0abb7ede16814560741256732e91b6
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      data: 'data',
      httpCode: 'httpCode',
      requestId: 'requestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      data: 'string',
      httpCode: 'number',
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

