// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class EnableReplicationResponseBody extends $dara.Model {
  /**
   * @remarks
   * The API status code or POP error code. Valid values: 2xx: Success. 3xx: Redirection. 4xx: Client error. 5xx: Server error.
   * 
   * @example
   * 200
   */
  code?: string;
  /**
   * @remarks
   * The response message. If the request is successful, success is returned.
   * 
   * @example
   * successful
   */
  message?: string;
  /**
   * @remarks
   * The unique identifier of the request.
   * 
   * @example
   * E50FE4A6-C876-5D6F-8A09-93442308AA7B
   */
  requestId?: string;
  /**
   * @remarks
   * Indicates whether the request is successful.
   * 
   * @example
   * True
   */
  success?: boolean;
  static names(): { [key: string]: string } {
    return {
      code: 'Code',
      message: 'Message',
      requestId: 'RequestId',
      success: 'Success',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'string',
      message: 'string',
      requestId: 'string',
      success: 'boolean',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

