// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateUniRestorePlanRequest extends $dara.Model {
  /**
   * @remarks
   * The name of the database.
   * 
   * @example
   * qtc
   */
  database?: string;
  /**
   * @remarks
   * The unique identifier of the database backup client on the target server for restoration.
   * > You can call the [DescribeUniBackupDatabase](~~DescribeUniBackupDatabase~~) operation to obtain this parameter.
   * 
   * @example
   * ac457b30598d11ed800000163e02****
   */
  instanceUuid?: string;
  /**
   * @remarks
   * The ID of the database anti-ransomware backup policy.
   * > You can call the [DescribeUniBackupPolicies](~~DescribeUniBackupPolicies~~) operation to obtain this parameter.
   * 
   * Before you call this operation, complete the following steps in sequence:
   * 
   * 1. Install the Security Center agent on the ECS instance and deploy a MySQL, Oracle, or MSSQL database.
   * 2. Call the StartDiscoverDatabaseTask operation to discover the database.
   * 3. Call the CreateUniBackupPolicy operation to create a backup policy and obtain the PolicyId.
   * 4. Wait for the policy to complete at least one successful backup.
   * 
   * Dependency sequence: Database and agent preparation → Database discovery → Backup policy creation → Successful backup → Restoration plan creation.
   * 
   * This parameter is required.
   * 
   * @example
   * 123
   */
  policyId?: number;
  /**
   * @remarks
   * The **reset_scn** value of the selected record in the queried restorable points in time for an Oracle database backup.
   * > You can call the [DescribeUniRecoverableList](~~DescribeUniRecoverableList~~) operation to obtain this parameter.
   * 
   * @example
   * 925702.0
   */
  resetScn?: string;
  /**
   * @remarks
   * The **reset_time** value of the selected record in the queried restorable points in time for an Oracle database backup.
   * > You can call the [DescribeUniRecoverableList](~~DescribeUniRecoverableList~~) operation to obtain this parameter. The format is YYYY-MM-DD HH:mm:ss.
   * 
   * @example
   * 2022-10-29 01:06:24
   */
  resetTime?: string;
  /**
   * @remarks
   * The ID of the member accounts (Alibaba Cloud account) in the resource folder.
   * > You can invoke the [DescribeMonitorAccounts](~~DescribeMonitorAccounts~~) operation to obtain this parameter.
   * 
   * @example
   * 127608589417****
   */
  resourceDirectoryAccountId?: number;
  /**
   * @remarks
   * The database restoration information when the restored database type is MSSQL. The value is a JSON string that contains the following fields:
   * - **name**: The name of the database.
   * - **files**: The path of the database files.
   * > You can call the [DescribeUniRecoverableList](~~DescribeUniRecoverableList~~) operation to obtain this parameter.
   * 
   * @example
   * {"files": {"qtc":"F:\\database\\qtc.mdf","qtc_log":"F:\\database\\qtc_0.ldf"},
   * "name":"qtc"}
   */
  restoreInfo?: string;
  /**
   * @remarks
   * The restoration point in time.
   * > You can call the [DescribeRestorePlans](~~DescribeRestorePlans~~) operation to obtain this parameter. The value is a UNIX timestamp in milliseconds.
   * 
   * This parameter is required.
   * 
   * @example
   * 1656957664000
   */
  timePoint?: number;
  static names(): { [key: string]: string } {
    return {
      database: 'Database',
      instanceUuid: 'InstanceUuid',
      policyId: 'PolicyId',
      resetScn: 'ResetScn',
      resetTime: 'ResetTime',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
      restoreInfo: 'RestoreInfo',
      timePoint: 'TimePoint',
    };
  }

  static types(): { [key: string]: any } {
    return {
      database: 'string',
      instanceUuid: 'string',
      policyId: 'number',
      resetScn: 'string',
      resetTime: 'string',
      resourceDirectoryAccountId: 'number',
      restoreInfo: 'string',
      timePoint: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

