// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetCreditsQuotaResponseBody extends $dara.Model {
  /**
   * @remarks
   * The monthly Credits usage quota configuration for the OSS Agent Alibaba Cloud account.
   * 
   * @example
   * 1500
   */
  quota?: number;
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
      quota: 'quota',
      requestId: 'requestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      quota: 'number',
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

