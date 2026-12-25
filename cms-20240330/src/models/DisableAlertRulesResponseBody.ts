// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DisableAlertRulesResponseBody extends $dara.Model {
  /**
   * @remarks
   * The number of updated rules.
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
   * 7B29AEF3-95F0-571D-A1C6-E31D59BAD3A4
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

