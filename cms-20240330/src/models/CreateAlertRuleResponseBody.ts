// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateAlertRuleResponseBody extends $dara.Model {
  /**
   * @remarks
   * The unique ID of the newly created alert rule.
   * 
   * @example
   * a809e3c7-5db6-451a-80f8-bd0f07cf84a2
   */
  alertRuleId?: string;
  /**
   * @remarks
   * Id of the request
   * 
   * @example
   * 3430AE20-AFFF-597C-B553-2DF04B2933AA
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      alertRuleId: 'alertRuleId',
      requestId: 'requestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      alertRuleId: 'string',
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

