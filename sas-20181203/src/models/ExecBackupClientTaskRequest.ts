// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ExecBackupClientTaskRequest extends $dara.Model {
  /**
   * @remarks
   * The execution type. Valid values:
   * - **ExecuteBackupPlan**: Executes a backup.
   * 
   * This parameter is required.
   * 
   * @example
   * ExecuteBackupPlan
   */
  execType?: string;
  /**
   * @remarks
   * The ID of the policy for which you want to execute the task.
   * > Call the [DescribeBackupPolicies](~~DescribeBackupPolicies~~) operation to obtain this parameter.
   * 
   * @example
   * 123
   */
  policyId?: number;
  /**
   * @remarks
   * The list of UUIDs of the servers on which you want to execute the task.
   * > Call the [DescribeCloudCenterInstances](~~DescribeCloudCenterInstances~~) operation to obtain this parameter.
   */
  uuidList?: string[];
  static names(): { [key: string]: string } {
    return {
      execType: 'ExecType',
      policyId: 'PolicyId',
      uuidList: 'UuidList',
    };
  }

  static types(): { [key: string]: any } {
    return {
      execType: 'string',
      policyId: 'number',
      uuidList: { 'type': 'array', 'itemType': 'string' },
    };
  }

  validate() {
    if(Array.isArray(this.uuidList)) {
      $dara.Model.validateArray(this.uuidList);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

