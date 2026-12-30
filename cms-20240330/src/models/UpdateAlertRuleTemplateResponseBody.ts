// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { AlertRuleTemplate } from "./AlertRuleTemplate";


export class UpdateAlertRuleTemplateResponseBody extends $dara.Model {
  /**
   * @remarks
   * The updated alert rule template.
   */
  data?: AlertRuleTemplate;
  /**
   * @remarks
   * Id of the request
   * 
   * @example
   * a553bbf8-4899-4532-820a-b2836567659d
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

