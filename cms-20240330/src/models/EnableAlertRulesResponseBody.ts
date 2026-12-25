// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class EnableAlertRulesResponseBody extends $dara.Model {
  /**
   * @remarks
   * The number of updated rules.
   * 
   * @example
   * 1
   */
  data?: number;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * 1E92F783-E057-58F1-BD5C-92DED088E7A5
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

