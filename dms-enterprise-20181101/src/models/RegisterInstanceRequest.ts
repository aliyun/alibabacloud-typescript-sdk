// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class RegisterInstanceRequest extends $dara.Model {
  /**
   * @remarks
   * The name of the datalink for cross-database query.
   * 
   * > - This parameter is required if UseDsql is set to 1.
   * > - The datalink name can only contain lowercase letters and underscores (_).
   * > - The datalink name must be globally unique within the tenant.
   * 
   * @example
   * dblink_test
   */
  dataLinkName?: string;
  /**
   * @remarks
   * The password used to access the database.
   * 
   * This parameter is required.
   * 
   * @example
   * Example_passw0rd
   */
  databasePassword?: string;
  /**
   * @remarks
   * The username used to access the database.
   * 
   * This parameter is required.
   * 
   * @example
   * dmstest
   */
  databaseUser?: string;
  /**
   * @remarks
   * The UID of the user who assumes the DBA role for the instance. You can call the [ListUsers](https://help.aliyun.com/document_detail/141938.html) or [GetInstance](https://help.aliyun.com/document_detail/141567.html) operation to obtain the value of this parameter.
   * 
   * This parameter is required.
   * 
   * @example
   * 22275482072787****
   */
  dbaUid?: number;
  /**
   * @remarks
   * The string used to replace the DbaUid field. You can enter a non-numeric DBA UID, such as a role account.
   * 
   * @example
   * 22275482072787****
   */
  dbaUidByString?: string;
  /**
   * @remarks
   * Specifies whether schema evolution is prioritized. Valid values:
   * - **0**: not used
   * - **1**: native lock-free takes priority, falling back to execute in DMS if failed
   * - **2**: execute via DMS lock-free
   * 
   * > Supported database types: ApsaraDB RDS for MySQL, PolarDB for MySQL engine, ApsaraDB MyBase for MySQL, and MySQL databases from other sources.
   * 
   * @example
   * 2
   */
  ddlOnline?: number;
  /**
   * @remarks
   * The ECS instance ID.
   * 
   * > This parameter is required if InstanceSource is set to ECS_OWN.
   * 
   * @example
   * i-2zei9gs1t7h8l7ac****
   */
  ecsInstanceId?: string;
  /**
   * @remarks
   * The region where the instance resides.
   * 
   * > This parameter is required if InstanceSource is set to RDS, ECS_OWN, or VPC_IDC.
   * 
   * @example
   * cn-hangzhou
   */
  ecsRegion?: string;
  /**
   * @remarks
   * Specifies whether to enable sensitive data protection. Valid values:
   * - **Y**: enables sensitive data protection
   * - **NULL or other values**: disables sensitive data protection
   * 
   * @example
   * Y
   */
  enableSellSitd?: string;
  /**
   * @remarks
   * The environment type. Valid values:
   * - product: production environment
   * - dev: development environment
   * - pre: staging environment
   * - test: test environment
   * - sit: SIT environment
   * - uat: UAT environment
   * - pet: stress testing environment
   * - stag: STAG environment
   * 
   * This parameter is required.
   * 
   * @example
   * product
   */
  envType?: string;
  /**
   * @remarks
   * The export timeout period. Unit: seconds.
   * 
   * This parameter is required.
   * 
   * @example
   * 600
   */
  exportTimeout?: number;
  /**
   * @remarks
   * The host address of the destination database.
   * 
   * This parameter is required.
   * 
   * @example
   * 172.XX.XXX.254
   */
  host?: string;
  /**
   * @remarks
   * The alias of the instance. This alias helps you quickly identify and locate the instance.
   * 
   * This parameter is required.
   * 
   * @example
   * test_instance
   */
  instanceAlias?: string;
  /**
   * @remarks
   * The source of the database instance. Valid values:
   * 
   * - **PUBLIC_OWN**: self-managed instance connected over the Internet
   * - **RDS**: ApsaraDB RDS instance
   * - **ECS_OWN**: self-managed instance hosted on an ECS instance
   * - **VPC_IDC**: self-managed instance in a VPC-connected IDC
   * 
   * This parameter is required.
   * 
   * @example
   * RDS
   */
  instanceSource?: string;
  /**
   * @remarks
   * The database type. For valid values, see [DbType parameter description](https://help.aliyun.com/document_detail/198106.html).
   * 
   * This parameter is required.
   * 
   * @example
   * MySQL
   */
  instanceType?: string;
  /**
   * @remarks
   * The network type. Valid values:
   * 
   * - **CLASSIC**: classic network
   * - **VPC**: VPC
   * 
   * This parameter is required.
   * 
   * @example
   * VPC
   */
  networkType?: string;
  /**
   * @remarks
   * The access port of the destination database.
   * 
   * This parameter is required.
   * 
   * @example
   * 3306
   */
  port?: number;
  /**
   * @remarks
   * The query timeout period. Unit: seconds.
   * 
   * This parameter is required.
   * 
   * @example
   * 60
   */
  queryTimeout?: number;
  /**
   * @remarks
   * The name of the resource group to which the instance belongs.
   * 
   * @example
   * group1
   */
  resourceGroup?: string;
  /**
   * @remarks
   * The security rule set (GroupName) of the instance. You can call the [ListStandardGroups](https://help.aliyun.com/document_detail/417891.html) or [GetInstance](https://help.aliyun.com/document_detail/141567.html) operation to obtain the value of this parameter.
   * 
   * This parameter is required.
   * 
   * @example
   * test_rule
   */
  safeRule?: string;
  /**
   * @remarks
   * The SID of the database.
   * 
   * > This parameter is required if InstanceType is set to ORACLE.
   * 
   * @example
   * test_sid
   */
  sid?: string;
  /**
   * @remarks
   * Specifies whether the instance ignores the connectivity test. Valid values:
   * - **true**: ignored
   * - **false**: not ignored
   * 
   * @example
   * true
   */
  skipTest?: boolean;
  /**
   * @remarks
   * The ID of the classification template. You can call the [ListClassificationTemplates](https://help.aliyun.com/document_detail/460613.html) operation to obtain the value of this parameter.
   * 
   * @example
   * 31***
   */
  templateId?: number;
  /**
   * @remarks
   * The classification template type. You can call the [ListClassificationTemplates](https://help.aliyun.com/document_detail/460613.html) operation to obtain the value of this parameter.
   * 
   * @example
   * INNER
   */
  templateType?: string;
  /**
   * @remarks
   * The tenant ID. You can call the [GetUserActiveTenant](https://help.aliyun.com/document_detail/198073.html) operation to obtain the value of this parameter.
   * 
   * @example
   * 3***
   */
  tid?: number;
  /**
   * @remarks
   * Specifies whether to enable cross-instance query. Valid values:
   * - **0**: disabled
   * - **1**: enabled
   * 
   * > Supported database types: MySQL, SQL Server, PostgreSQL, PolarDB for PostgreSQL (Compatible with Oracle), and Redis.
   * 
   * @example
   * 1
   */
  useDsql?: number;
  /**
   * @remarks
   * The VPC ID.
   * 
   * > This parameter is required if InstanceSource is set to VPC_IDC.
   * 
   * @example
   * vpc-xxxxxxxxxxxxxxxxxxxxx
   */
  vpcId?: string;
  static names(): { [key: string]: string } {
    return {
      dataLinkName: 'DataLinkName',
      databasePassword: 'DatabasePassword',
      databaseUser: 'DatabaseUser',
      dbaUid: 'DbaUid',
      dbaUidByString: 'DbaUidByString',
      ddlOnline: 'DdlOnline',
      ecsInstanceId: 'EcsInstanceId',
      ecsRegion: 'EcsRegion',
      enableSellSitd: 'EnableSellSitd',
      envType: 'EnvType',
      exportTimeout: 'ExportTimeout',
      host: 'Host',
      instanceAlias: 'InstanceAlias',
      instanceSource: 'InstanceSource',
      instanceType: 'InstanceType',
      networkType: 'NetworkType',
      port: 'Port',
      queryTimeout: 'QueryTimeout',
      resourceGroup: 'ResourceGroup',
      safeRule: 'SafeRule',
      sid: 'Sid',
      skipTest: 'SkipTest',
      templateId: 'TemplateId',
      templateType: 'TemplateType',
      tid: 'Tid',
      useDsql: 'UseDsql',
      vpcId: 'VpcId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      dataLinkName: 'string',
      databasePassword: 'string',
      databaseUser: 'string',
      dbaUid: 'number',
      dbaUidByString: 'string',
      ddlOnline: 'number',
      ecsInstanceId: 'string',
      ecsRegion: 'string',
      enableSellSitd: 'string',
      envType: 'string',
      exportTimeout: 'number',
      host: 'string',
      instanceAlias: 'string',
      instanceSource: 'string',
      instanceType: 'string',
      networkType: 'string',
      port: 'number',
      queryTimeout: 'number',
      resourceGroup: 'string',
      safeRule: 'string',
      sid: 'string',
      skipTest: 'boolean',
      templateId: 'number',
      templateType: 'string',
      tid: 'number',
      useDsql: 'number',
      vpcId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

