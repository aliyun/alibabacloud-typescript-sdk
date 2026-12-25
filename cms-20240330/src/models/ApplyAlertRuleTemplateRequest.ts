// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ApplyAlertRuleTemplateRequest extends $dara.Model {
  /**
   * @remarks
   * Specifies whether to execute the operation in the background. A value of `true` indicates that the operation is submitted for background execution and the initial processing result is immediately returned. A value of `false` indicates synchronous execution and returns the processing result of the current operation. Default value: `false`.
   * 
   * @example
   * false
   */
  async?: string;
  /**
   * @remarks
   * The call source for delivering the alert rule. For example, `health` indicates the health business.
   * 
   * @example
   * health
   */
  bizType?: string;
  /**
   * @remarks
   * The positioning and filtering conditions for the Runbook template, specified as a JSON string. `runbookSetName` is the required name of the rule set, and `runbookDomain` is the domain to which the rule set belongs. You can use `runbookTemplateName` and `runbookRuleName` to filter templates or rules. When specifying multiple rules, you can use `runbookRuleNameList`, but a single rule name takes precedence.
   * 
   * @example
   * {"runbookDomain":"acs","runbookSetName":"acs.cms.demo.health"}
   */
  body?: string;
  /**
   * @remarks
   * Specifies the language for the display name, summary, and description of the alert rule. A value of `zh` indicates Chinese, and a value of `en` indicates English. Default value: `zh`.
   * 
   * @example
   * zh
   */
  lang?: string;
  /**
   * @remarks
   * The source type of the alert rule template. Set this parameter to `Runbook` when applying a Runbook template.
   * 
   * @example
   * Runbook
   */
  sourceType?: string;
  /**
   * @remarks
   * The UUID of the alert rule template. Omit this parameter when applying a template through Runbook.
   */
  uuid?: string;
  /**
   * @remarks
   * The target workspace to which the alert rule template is applied.
   * 
   * @example
   * example-cms-0000000000000000-cn-shanghai
   */
  workspace?: string;
  static names(): { [key: string]: string } {
    return {
      async: 'async',
      bizType: 'bizType',
      body: 'body',
      lang: 'lang',
      sourceType: 'sourceType',
      uuid: 'uuid',
      workspace: 'workspace',
    };
  }

  static types(): { [key: string]: any } {
    return {
      async: 'string',
      bizType: 'string',
      body: 'string',
      lang: 'string',
      sourceType: 'string',
      uuid: 'string',
      workspace: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

