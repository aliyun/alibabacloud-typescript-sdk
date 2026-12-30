// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { AlertRuleTemplate } from "./AlertRuleTemplate";


export class CreateAlertRuleTemplateResponseBody extends $dara.Model {
  /**
   * @remarks
   * The alert rule template information returned upon successful creation.
   */
  data?: AlertRuleTemplate;
  /**
   * @remarks
   * Id of the request
   * 
   * @example
   * A73C8D61-5B24-4FA1-9C62-0B3D5478E21F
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

