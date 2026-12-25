// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class PatchAlertRuleResponseBody extends $dara.Model {
  /**
   * @remarks
   * The number of updated rules.
   * 
   * @example
   * 6
   */
  data?: number;
  /**
   * @remarks
   * Id of the request
   * 
   * @example
   * 33F1C328-1FE4-57F1-AAFA-ED1385027CB3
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

