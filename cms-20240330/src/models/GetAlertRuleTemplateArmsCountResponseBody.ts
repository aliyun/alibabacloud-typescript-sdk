// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetAlertRuleTemplateArmsCountResponseBody extends $dara.Model {
  /**
   * @remarks
   * The total number of alert rule templates in the queried ARMS region for the current account. If no matching templates are found, `0` is returned.
   * 
   * @example
   * 0
   */
  data?: number;
  /**
   * @remarks
   * Id of the request
   * 
   * @example
   * 8b6ae2c4-1f9d-4ab0-83d7-2ecb1ab5f762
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

