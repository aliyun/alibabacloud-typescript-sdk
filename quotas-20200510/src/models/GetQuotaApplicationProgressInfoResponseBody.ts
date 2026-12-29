// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetQuotaApplicationProgressInfoResponseBodyModuleEstimatedApprovalDuration extends $dara.Model {
  /**
   * @example
   * 3
   */
  duration?: number;
  /**
   * @example
   * day
   */
  unit?: string;
  static names(): { [key: string]: string } {
    return {
      duration: 'Duration',
      unit: 'Unit',
    };
  }

  static types(): { [key: string]: any } {
    return {
      duration: 'number',
      unit: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetQuotaApplicationProgressInfoResponseBodyModuleReminderInfo extends $dara.Model {
  /**
   * @example
   * false
   */
  canRemind?: boolean;
  /**
   * @example
   * 2026-12-28T04:00:00Z
   */
  nextRemindTime?: string;
  /**
   * @example
   * A reminder has recently been sent for this application.
   */
  reason?: string;
  static names(): { [key: string]: string } {
    return {
      canRemind: 'CanRemind',
      nextRemindTime: 'NextRemindTime',
      reason: 'Reason',
    };
  }

  static types(): { [key: string]: any } {
    return {
      canRemind: 'boolean',
      nextRemindTime: 'string',
      reason: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetQuotaApplicationProgressInfoResponseBodyModule extends $dara.Model {
  /**
   * @example
   * 6b0e2312-6d38-4cd4-a03e-8a429d90e7a2
   */
  applicationId?: string;
  estimatedApprovalDuration?: GetQuotaApplicationProgressInfoResponseBodyModuleEstimatedApprovalDuration;
  /**
   * @example
   * 84
   */
  percent?: number;
  reminderInfo?: GetQuotaApplicationProgressInfoResponseBodyModuleReminderInfo;
  /**
   * @example
   * Process
   */
  status?: string;
  static names(): { [key: string]: string } {
    return {
      applicationId: 'ApplicationId',
      estimatedApprovalDuration: 'EstimatedApprovalDuration',
      percent: 'Percent',
      reminderInfo: 'ReminderInfo',
      status: 'Status',
    };
  }

  static types(): { [key: string]: any } {
    return {
      applicationId: 'string',
      estimatedApprovalDuration: GetQuotaApplicationProgressInfoResponseBodyModuleEstimatedApprovalDuration,
      percent: 'number',
      reminderInfo: GetQuotaApplicationProgressInfoResponseBodyModuleReminderInfo,
      status: 'string',
    };
  }

  validate() {
    if(this.estimatedApprovalDuration && typeof (this.estimatedApprovalDuration as any).validate === 'function') {
      (this.estimatedApprovalDuration as any).validate();
    }
    if(this.reminderInfo && typeof (this.reminderInfo as any).validate === 'function') {
      (this.reminderInfo as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetQuotaApplicationProgressInfoResponseBody extends $dara.Model {
  /**
   * @example
   * PARAMETER.ILLEGALL
   */
  dynamicCode?: string;
  /**
   * @example
   * Parameter[%s] is required.
   */
  dynamicMessage?: string;
  /**
   * @example
   * RAM.PERMISSION.DENIED
   */
  errorCode?: string;
  /**
   * @example
   * You are not authorized to do this action or the API input parameter is invalid.
   */
  errorMsg?: string;
  /**
   * @example
   * 200
   */
  httpStatusCode?: number;
  module?: GetQuotaApplicationProgressInfoResponseBodyModule;
  /**
   * @example
   * CB38DDF9-B1E0-48C1-9966-19C443C2841E
   */
  requestId?: string;
  /**
   * @example
   * true
   */
  success?: boolean;
  static names(): { [key: string]: string } {
    return {
      dynamicCode: 'DynamicCode',
      dynamicMessage: 'DynamicMessage',
      errorCode: 'ErrorCode',
      errorMsg: 'ErrorMsg',
      httpStatusCode: 'HttpStatusCode',
      module: 'Module',
      requestId: 'RequestId',
      success: 'Success',
    };
  }

  static types(): { [key: string]: any } {
    return {
      dynamicCode: 'string',
      dynamicMessage: 'string',
      errorCode: 'string',
      errorMsg: 'string',
      httpStatusCode: 'number',
      module: GetQuotaApplicationProgressInfoResponseBodyModule,
      requestId: 'string',
      success: 'boolean',
    };
  }

  validate() {
    if(this.module && typeof (this.module as any).validate === 'function') {
      (this.module as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

