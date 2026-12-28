// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { AlertRuleTemplate } from "./AlertRuleTemplate";


export class UnapplyAlertRuleTemplateResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The number of rules that failed to be converted. This field is 0 in the cancellation process.
   * 
   * @example
   * 0
   */
  convertFailed?: string;
  /**
   * @remarks
   * The list of alert rule templates in the result. An empty list is returned for the cancellation.
   */
  data?: AlertRuleTemplate[];
  /**
   * @remarks
   * The failure count. If a deletion fails or an entire batch is rejected, the count is calculated based on the number of involved rules. If an exception is thrown when querying the rules to be deleted, the count is 1.
   * 
   * @example
   * 1
   */
  failed?: string;
  /**
   * @remarks
   * The list of processing details for the cancellation, which records information such as query exceptions, entire batch rejections, or deletion failures.
   */
  messages?: string[];
  /**
   * @remarks
   * The number of skipped rules counted in the result. This field is 0 in the cancellation process.
   * 
   * @example
   * 0
   */
  skipped?: string;
  /**
   * @remarks
   * The number of submitted alert rules in the batches that are successfully returned by the downstream batch deletion.
   * 
   * @example
   * 0
   */
  success?: string;
  /**
   * @remarks
   * The number of alert rules included in the current cancellation after querying and filtering.
   * 
   * @example
   * 1
   */
  total?: string;
  /**
   * @remarks
   * The number of updated rules. This field is 0 in the cancellation process.
   * 
   * @example
   * 0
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

export class UnapplyAlertRuleTemplateResponseBody extends $dara.Model {
  /**
   * @remarks
   * The processing result of the cancellation, including the alert rule count and processing details. Synchronous calls return the current processing result, while asynchronous calls return the initial result first.
   */
  data?: UnapplyAlertRuleTemplateResponseBodyData;
  /**
   * @remarks
   * Id of the request
   * 
   * @example
   * 5d0e6598-1d1b-47b8-a701-e1d45c080101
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
      data: UnapplyAlertRuleTemplateResponseBodyData,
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

