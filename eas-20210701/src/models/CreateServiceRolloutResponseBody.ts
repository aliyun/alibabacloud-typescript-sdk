// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateServiceRolloutResponseBody extends $dara.Model {
  /**
   * @remarks
   * The returned message. Describes the request processing result.
   * 
   * @example
   * Rollout created successfully
   */
  message?: string;
  /**
   * @remarks
   * The request ID. The unique identifier returned for each request, used for troubleshooting and tracking.
   * 
   * @example
   * 40325405-579C-4D82****
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      message: 'Message',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      message: 'string',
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

