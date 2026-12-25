// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetObservabilityConfigResponseBody extends $dara.Model {
  /**
   * @example
   * kvcs-insight-0123456789abcdef0123456789abcdef
   */
  observabilityTag?: string;
  /**
   * @example
   * request-id-xxx
   */
  requestId?: string;
  /**
   * @example
   * Active
   */
  status?: string;
  static names(): { [key: string]: string } {
    return {
      observabilityTag: 'ObservabilityTag',
      requestId: 'RequestId',
      status: 'Status',
    };
  }

  static types(): { [key: string]: any } {
    return {
      observabilityTag: 'string',
      requestId: 'string',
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

