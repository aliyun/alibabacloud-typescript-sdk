// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UnapplyAlertRuleTemplateRequest extends $dara.Model {
  /**
   * @remarks
   * Specifies whether to execute the operation asynchronously. If you set this parameter to `true`, the initial result is returned immediately and the cancellation is executed in the background. If you set this parameter to `false`, the system waits for the processing to complete and returns the result.
   * 
   * @example
   * false
   */
  async?: string;
  /**
   * @remarks
   * The call source identifier. For the health service, pass `health`.
   * 
   * @example
   * health
   */
  bizType?: string;
  /**
   * @remarks
   * The parameters for canceling the application of a Runbook, passed as a JSON object string. runbookSetName is a required key that indicates the Runbook set name. You can use runbookDomain, runbookTemplateName, and runbookRuleName to limit the scope. When specifying multiple rules, omit runbookRuleName and pass a string array of rule names through runbookRuleNameList.
   * 
   * @example
   * {"runbookSetName":"demo-runbook","runbookTemplateName":"demo-template","runbookRuleName":"demo-rule"}
   */
  body?: string;
  /**
   * @remarks
   * The request language identifier. `zh` indicates Chinese, and `en` indicates English.
   * 
   * @example
   * zh
   */
  lang?: string;
  /**
   * @remarks
   * The source type of the alert rule template. When canceling the application by Runbook, pass `Runbook` and leave uuid empty.
   * 
   * @example
   * Runbook
   */
  sourceType?: string;
  /**
   * @remarks
   * The historical identifier of the alert rule template. The method of directly canceling the application by identifier is deprecated. The field example is only used to identify the format of the historical identifier. For current requests, omit uuid, set sourceType to `Runbook`, and specify the scope of the cancellation through body.
   * 
   * @example
   * template-6f3a2d10-9c48-4b7e-8a63-5d2c0e71f924
   */
  uuid?: string;
  /**
   * @remarks
   * The name of the CloudMonitor workspace where the alert rules to be deleted are located.
   * 
   * @example
   * demo-workspace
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

