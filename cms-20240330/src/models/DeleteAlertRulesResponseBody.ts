// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DeleteAlertRulesResponseBody extends $dara.Model {
  /**
   * @remarks
   * The number of deleted rules.
   * 
   * @example
   * 3
   */
  data?: number;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * AF67585B-C3BD-5471-80D1-E933CC4751D1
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

