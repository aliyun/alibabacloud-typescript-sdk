// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateUniBackupPolicyRequest extends $dara.Model {
  /**
   * @remarks
   * The name of the database account.
   * 
   * @example
   * admin
   */
  accountName?: string;
  /**
   * @remarks
   * The password of the database account.
   * 
   * @example
   * Pass****
   */
  accountPassword?: string;
  /**
   * @remarks
   * Specifies whether the database is added by the user. Valid values:
   * 
   * - **true**: Yes.
   * - **false**: No.
   * 
   * @example
   * true
   */
  databaseAddByUser?: string;
  /**
   * @remarks
   * The type of the database. Valid values:
   * 
   * - **MYSQL**
   * - **ORACLE**
   * - **MSSQL**
   * 
   * This parameter is required.
   * 
   * @example
   * MYSQL
   */
  databaseType?: string;
  /**
   * @remarks
   * The full backup policy. The value is in JSON format and includes the following fields:
   * 
   * - **start**: the backup start time
   * - **interval**: the interval period
   * - **type**: the unit of the interval period
   * - **days**: the days of the week when the backup is executed
   * 
   * This parameter is required.
   * 
   * @example
   * {"days":[4],"interval":1,"planType":"weekly","startTime":"22:00:00"}
   */
  fullPlan?: { [key: string]: any };
  /**
   * @remarks
   * The incremental backup policy. The value is in JSON format and includes the following fields:
   * - **start**: the backup start time
   * - **interval**: the interval period
   * - **type**: the unit of the interval period
   * - **days**: the days of the week when the backup is executed
   * 
   * This parameter is required.
   * 
   * @example
   * {"interval":1,"planType":"daily","startTime":"23:30:00"}
   */
  incPlan?: { [key: string]: any };
  /**
   * @remarks
   * The ID of the ECS instance.
   * > You can call the [DescribeUniBackupDatabase](~~DescribeUniBackupDatabase~~) operation to query this parameter.
   * 
   * This parameter is required.
   * 
   * @example
   * i-bp1fu4aqltf1huhc****
   */
  instanceId?: string;
  /**
   * @remarks
   * The name of the anti-ransomware backup policy.
   * 
   * This parameter is required.
   * 
   * @example
   * mysql-policy
   */
  policyName?: string;
  /**
   * @remarks
   * The ID of the member account in the resource directory (Alibaba Cloud account).
   * > You can call the [DescribeMonitorAccounts](~~DescribeMonitorAccounts~~) operation to query this parameter.
   * 
   * @example
   * 127608589417****
   */
  resourceDirectoryAccountId?: number;
  /**
   * @remarks
   * The retention period of backups, in days.
   * 
   * This parameter is required.
   * 
   * @example
   * 7
   */
  retention?: number;
  /**
   * @remarks
   * The network bandwidth limit for backups. Unit: bytes.
   * 
   * This parameter is required.
   * 
   * @example
   * 5242880
   */
  speedLimiter?: number;
  /**
   * @remarks
   * The region of the server protected by the backup policy.
   * 
   * This parameter is required.
   * 
   * @example
   * cn-hangzhou
   */
  uniRegionId?: string;
  /**
   * @remarks
   * The UUID of the server on which the database anti-ransomware backup is performed.
   * > You can call the [DescribeCloudCenterInstances](https://help.aliyun.com/document_detail/141932.html) operation to query the UUID of the server.
   * 
   * @example
   * 045cad48-eb08-4047-a70c-713aec7b****
   */
  uuid?: string;
  static names(): { [key: string]: string } {
    return {
      accountName: 'AccountName',
      accountPassword: 'AccountPassword',
      databaseAddByUser: 'DatabaseAddByUser',
      databaseType: 'DatabaseType',
      fullPlan: 'FullPlan',
      incPlan: 'IncPlan',
      instanceId: 'InstanceId',
      policyName: 'PolicyName',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
      retention: 'Retention',
      speedLimiter: 'SpeedLimiter',
      uniRegionId: 'UniRegionId',
      uuid: 'Uuid',
    };
  }

  static types(): { [key: string]: any } {
    return {
      accountName: 'string',
      accountPassword: 'string',
      databaseAddByUser: 'string',
      databaseType: 'string',
      fullPlan: { 'type': 'map', 'keyType': 'string', 'valueType': 'any' },
      incPlan: { 'type': 'map', 'keyType': 'string', 'valueType': 'any' },
      instanceId: 'string',
      policyName: 'string',
      resourceDirectoryAccountId: 'number',
      retention: 'number',
      speedLimiter: 'number',
      uniRegionId: 'string',
      uuid: 'string',
    };
  }

  validate() {
    if(this.fullPlan) {
      $dara.Model.validateMap(this.fullPlan);
    }
    if(this.incPlan) {
      $dara.Model.validateMap(this.incPlan);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

