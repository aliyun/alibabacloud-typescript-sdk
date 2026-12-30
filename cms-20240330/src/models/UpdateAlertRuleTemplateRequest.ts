// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { AlertRuleTemplateBody } from "./AlertRuleTemplateBody";


export class UpdateAlertRuleTemplateRequest extends $dara.Model {
  /**
   * @remarks
   * The flat request body.
   * 
   * @example
   * {"uuid":"template-fe802a16-663a-4d63-bade-2b2a9908f2f7","description":"CPU usage alert template description"}
   */
  body?: string;
  /**
   * @remarks
   * The business source (monitoring type). Valid values:
   * - CI: CloudInsight.
   * - CMS_ENT: Hybrid Cloud Monitoring.
   * 
   * @example
   * CMS_ENT
   */
  lang?: string;
  /**
   * @remarks
   * The structured request body.
   */
  templateBody?: AlertRuleTemplateBody;
  /**
   * @remarks
   * The unique identifier of the custom alert rule template to update. If uuid is also provided in the request body, the value of this query parameter takes precedence.
   * 
   * @example
   * template-fe802a16-663a-4d63-bade-2b2a9908f2f7
   */
  uuid?: string;
  static names(): { [key: string]: string } {
    return {
      body: 'body',
      lang: 'lang',
      templateBody: 'templateBody',
      uuid: 'uuid',
    };
  }

  static types(): { [key: string]: any } {
    return {
      body: 'string',
      lang: 'string',
      templateBody: AlertRuleTemplateBody,
      uuid: 'string',
    };
  }

  validate() {
    if(this.templateBody && typeof (this.templateBody as any).validate === 'function') {
      (this.templateBody as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

