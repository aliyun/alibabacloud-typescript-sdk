// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { AlertRuleTemplate } from "./AlertRuleTemplate";


export class ApplyAlertRuleTemplateResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The number of failures recorded during the template conversion phase.
   * 
   * @example
   * 0
   */
  convertFailed?: string;
  /**
   * @remarks
   * The list of template information corresponding to the alert rules that are successfully created or updated. This list is empty when no rules are successfully created or updated.
   */
  data?: AlertRuleTemplate[];
  /**
   * @remarks
   * The number of alert rules that fail to be applied.
   * 
   * @example
   * 1
   */
  failed?: string;
  /**
   * @remarks
   * The list of processing details, such as the reasons for filter misses or alert rule delivery failures. This list is empty when there are no details.
   */
  messages?: string[];
  /**
   * @remarks
   * The number of alert rules that are skipped during the current processing.
   * 
   * @example
   * 0
   */
  skipped?: string;
  /**
   * @remarks
   * The number of alert rules that are successfully created.
   * 
   * @example
   * 1
   */
  success?: string;
  /**
   * @remarks
   * The total number of alert rules that enter the application process after conversion.
   * 
   * @example
   * 3
   */
  total?: string;
  /**
   * @remarks
   * The number of existing alert rules that are successfully updated.
   * 
   * @example
   * 1
   */
  updated?: string;
  static names(): { [key: string]: string } {
    return {
      convertFailed: 'convertFailed',
      data: 'data',
      failed: 'failed',
      messages: 'messages',
      skipped: 'skipped',
      success: 'success',
      total: 'total',
      updated: 'updated',
    };
  }

  static types(): { [key: string]: any } {
    return {
      convertFailed: 'string',
      data: { 'type': 'array', 'itemType': AlertRuleTemplate },
      failed: 'string',
      messages: { 'type': 'array', 'itemType': 'string' },
      skipped: 'string',
      success: 'string',
      total: 'string',
      updated: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.data)) {
      $dara.Model.validateArray(this.data);
    }
    if(Array.isArray(this.messages)) {
      $dara.Model.validateArray(this.messages);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ApplyAlertRuleTemplateResponseBody extends $dara.Model {
  /**
   * @remarks
   * The application result of the alert rule template. When executed synchronously, this includes the rule processing statistics, processing details, and information about the successfully applied templates.
   */
  data?: ApplyAlertRuleTemplateResponseBodyData;
  /**
   * @remarks
   * The unique identifier of the request.
   * 
   * @example
   * 18A2B3C4-123A-4B56-8C90-00ABCDEF0123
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
      data: ApplyAlertRuleTemplateResponseBodyData,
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

