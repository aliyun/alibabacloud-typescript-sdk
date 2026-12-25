// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CountIntegrationEventResponseBody extends $dara.Model {
  /**
   * @example
   * 0
   */
  data?: number;
  /**
   * @example
   * 12AB34CD-56EF-4789-9ABC-0123456789AB
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      data: 'data',
      requestId: 'requestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      data: 'number',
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

