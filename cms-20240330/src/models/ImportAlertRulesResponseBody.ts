// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ImportAlertRulesResponseBody extends $dara.Model {
  /**
   * @remarks
   * The business response code in the response body. The value is 200 when batch processing results are returned.
   * 
   * @example
   * 200
   */
  code?: string;
  /**
   * @remarks
   * The processing results of the current batch import. total is the number of rules processed individually, successCount is the number of successful imports, skippedCount is the number of skipped or failed rules, and results contains the individual processing results.
   * 
   * @example
   * {"total":1,"successCount":1,"skippedCount":0,"results":[{"ruleName":"[node-alerts] HighCpuUsage","ruleId":"2e3a241a-2b97-4d30-8454-4087ac104a5e","errorInfo":"Imported successfully","success":true}]}
   */
  data?: any;
  /**
   * @remarks
   * The error description when the entire batch import fails. An example is the field-level error cause when the rule list is empty, which corresponds to ParameterInvalid (HTTP 400). The final prompt from the gateway may include a prefix. This field is omitted when batch results are returned normally. For the processing description of a single rule, see data.results[].errorInfo.
   * 
   * @example
   * No rules to import
   */
  message?: string;
  /**
   * @remarks
   * Id of the request
   * 
   * @example
   * 6B175268-4F7A-4C18-9B2A-3D56E259F0C1
   */
  requestId?: string;
  /**
   * @remarks
   * Indicates whether the batch import request successfully returned processing results. When the value is true, you can check data.results[].success to confirm whether each rule was imported successfully.
   * 
   * @example
   * true
   */
  success?: boolean;
  static names(): { [key: string]: string } {
    return {
      code: 'code',
      data: 'data',
      message: 'message',
      requestId: 'requestId',
      success: 'success',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'string',
      data: 'any',
      message: 'string',
      requestId: 'string',
      success: 'boolean',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

