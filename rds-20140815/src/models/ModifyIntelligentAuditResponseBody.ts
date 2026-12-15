// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ModifyIntelligentAuditResponseBody extends $dara.Model {
  /**
   * @remarks
   * The number of days for which audit details are retained.
   * 
   * @example
   * 7
   */
  auditRetentionDays?: number;
  /**
   * @remarks
   * The status of the SQL analysis task. After the current API operation delivers an asynchronous task, PENDING is returned.
   * 
   * @example
   * PENDING
   */
  auditStatus?: string;
  /**
   * @remarks
   * The instance ID.
   * 
   * @example
   * rm-uf6wjk5xxxxxxx
   */
  DBInstanceName?: string;
  /**
   * @remarks
   * Indicates whether the legacy Simple Log Service (SLS) audit log delivery is retained.
   * 
   * @example
   * false
   */
  keepOldAudit?: boolean;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * 4C467B38-3910-447D-87BC-AC049166F216
   */
  requestId?: string;
  /**
   * @remarks
   * The task ID.
   * 
   * @example
   * 99999
   */
  taskId?: number;
  static names(): { [key: string]: string } {
    return {
      auditRetentionDays: 'AuditRetentionDays',
      auditStatus: 'AuditStatus',
      DBInstanceName: 'DBInstanceName',
      keepOldAudit: 'KeepOldAudit',
      requestId: 'RequestId',
      taskId: 'TaskId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      auditRetentionDays: 'number',
      auditStatus: 'string',
      DBInstanceName: 'string',
      keepOldAudit: 'boolean',
      requestId: 'string',
      taskId: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

