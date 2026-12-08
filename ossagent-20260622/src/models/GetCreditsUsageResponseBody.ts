// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetCreditsUsageResponseBody extends $dara.Model {
  /**
   * @remarks
   * The monthly cumulative credits usage.
   * 
   * @example
   * 13721.15
   */
  credits?: number;
  /**
   * @remarks
   * Id of the request
   * 
   * @example
   * UUID
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      credits: 'credits',
      requestId: 'requestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      credits: 'number',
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

