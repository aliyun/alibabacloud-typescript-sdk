// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


/**
 */
export class AuditTaskStateRuntimeError extends $dara.Model {
  /**
   * @example
   * task_status_query_failed
   */
  code?: string;
  /**
   * @example
   * error
   */
  message?: string;
  /**
   * @example
   * GUID
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      code: 'code',
      message: 'message',
      requestId: 'requestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'string',
      message: 'string',
      requestId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class AuditTaskState extends $dara.Model {
  enabled?: boolean;
  runtimeError?: AuditTaskStateRuntimeError;
  /**
   * @example
   * running
   */
  runtimeStatus?: string;
  /**
   * @example
   * 1
   */
  runtimeStatusCheckedAt?: string;
  task?: { [key: string]: any };
  /**
   * @example
   * custom_host_intrusion_audit
   */
  taskId?: string;
  /**
   * @example
   * 7
   */
  version?: number;
  static names(): { [key: string]: string } {
    return {
      enabled: 'enabled',
      runtimeError: 'runtimeError',
      runtimeStatus: 'runtimeStatus',
      runtimeStatusCheckedAt: 'runtimeStatusCheckedAt',
      task: 'task',
      taskId: 'taskId',
      version: 'version',
    };
  }

  static types(): { [key: string]: any } {
    return {
      enabled: 'boolean',
      runtimeError: AuditTaskStateRuntimeError,
      runtimeStatus: 'string',
      runtimeStatusCheckedAt: 'string',
      task: { 'type': 'map', 'keyType': 'string', 'valueType': 'any' },
      taskId: 'string',
      version: 'number',
    };
  }

  validate() {
    if(this.runtimeError && typeof (this.runtimeError as any).validate === 'function') {
      (this.runtimeError as any).validate();
    }
    if(this.task) {
      $dara.Model.validateMap(this.task);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

