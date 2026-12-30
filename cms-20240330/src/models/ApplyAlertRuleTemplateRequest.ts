// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ApplyAlertRuleTemplateRequest extends $dara.Model {
  /**
   * @remarks
   * Specifies whether to execute the task in the background. Valid values: `true`: Submits the task for background execution and immediately returns the initial processing result. `false`: Executes the task synchronously and returns the current processing result. Default value: `false`.
   * 
   * @example
   * false
   */
  async?: string;
  /**
   * @remarks
   * The call source for delivering the alert rule. For example, `health` indicates the health service.
   * 
   * @example
   * health
   */
  bizType?: string;
  /**
   * @remarks
   * The location and filter conditions of the Runbook template, specified as a JSON string. `runbookSetName` is the required name of the rule set, and `runbookDomain` is the domain of the rule set. You can use `runbookTemplateName` and `runbookRuleName` to filter templates or rules. To specify multiple rules, use `runbookRuleNameList`. A single rule name takes precedence.
   * 
   * @example
   * {"runbookDomain":"acs","runbookSetName":"acs.cms.demo.health"}
   */
  body?: string;
  /**
   * @remarks
   * Specifies the language for the display name, summary, and description of the alert rule. Valid values: `zh` for Chinese and `en` for English. Default value: `zh`.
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
   * 
   * @example
   * template-6f3a2d10-9c48-4b7e-8a63-5d2c0e71f924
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

