// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateAlertRuleTemplateArmsSyncResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The number of ARMS alert rule templates that failed to be converted to CloudMonitor 2.0 templates.
   * 
   * @example
   * 1
   */
  convertFailed?: number;
  /**
   * @remarks
   * The number of ARMS alert rule templates for which exceptions occurred when querying, creating, or updating CloudMonitor 2.0 templates.
   * 
   * @example
   * 1
   */
  failed?: number;
  /**
   * @remarks
   * The number of ARMS alert rule templates skipped during the synchronization.
   * 
   * @example
   * 0
   */
  skipped?: number;
  /**
   * @remarks
   * The number of CloudMonitor 2.0 alert rule templates created during the synchronization.
   * 
   * @example
   * 6
   */
  success?: number;
  /**
   * @remarks
   * The total number of ARMS alert rule templates under the current user queried at the beginning of the synchronization.
   * 
   * @example
   * 10
   */
  total?: number;
  /**
   * @remarks
   * The number of existing CloudMonitor 2.0 alert rule templates updated during the synchronization.
   * 
   * @example
   * 2
   */
  updated?: number;
  static names(): { [key: string]: string } {
    return {
      convertFailed: 'convertFailed',
      failed: 'failed',
      skipped: 'skipped',
      success: 'success',
      total: 'total',
      updated: 'updated',
    };
  }

  static types(): { [key: string]: any } {
    return {
      convertFailed: 'number',
      failed: 'number',
      skipped: 'number',
      success: 'number',
      total: 'number',
      updated: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class UpdateAlertRuleTemplateArmsSyncResponseBody extends $dara.Model {
  /**
   * @remarks
   * The synchronization statistics for ARMS alert rule templates.
   */
  data?: UpdateAlertRuleTemplateArmsSyncResponseBodyData;
  /**
   * @remarks
   * Id of the request
   * 
   * @example
   * d29a5326-8f4c-4b6c-9131-15c8f5a9bc50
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
      data: UpdateAlertRuleTemplateArmsSyncResponseBodyData,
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

