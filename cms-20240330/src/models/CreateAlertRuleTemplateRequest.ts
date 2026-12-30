// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { AlertRuleTemplateBody } from "./AlertRuleTemplateBody";


export class CreateAlertRuleTemplateRequest extends $dara.Model {
  /**
   * @remarks
   * The flat request body.
   * 
   * @example
   * {"templateName":"prometheus-target-down","schemaVersion":"v2","ruleConfigs":"{\"datasourceConfig\":{\"type\":\"PROMETHEUS\",\"regionId\":\"cn-hangzhou\"},\"queryConfig\":{\"type\":\"PROMETHEUS_SINGLE_QUERY\",\"expr\":\"up == 0\"}}"}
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
  static names(): { [key: string]: string } {
    return {
      body: 'body',
      lang: 'lang',
      templateBody: 'templateBody',
    };
  }

  static types(): { [key: string]: any } {
    return {
      body: 'string',
      lang: 'string',
      templateBody: AlertRuleTemplateBody,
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

