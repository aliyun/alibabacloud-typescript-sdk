// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { AlertRuleTemplate } from "./AlertRuleTemplate";


export class GetAlertRuleTemplateResponseBody extends $dara.Model {
  /**
   * @remarks
   * The details of the queried alert rule template.
   */
  data?: AlertRuleTemplate;
  /**
   * @remarks
   * Id of the request
   * 
   * @example
   * A83F1C42-6B5E-4D19-9F02-78C0A1B3D5E7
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
      data: AlertRuleTemplate,
      requestId: 'string',
    };
  }

  validate() {
    if(this.data && typeof (this.data as any).validate === 'function') {
      (this.data as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

