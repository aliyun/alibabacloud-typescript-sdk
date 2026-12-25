// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class AddInstanceRequest extends $dara.Model {
  /**
   * @remarks
   * The name of the cross-database query datalink.
   * 
   * > - This parameter is required if UseDsql is set to 1.
   * > - The DBLink name can contain only lowercase letters and underscores (_).
   * > - The DBLink name must be globally unique within the tenant.
   * 
   * @example
   * dblink_test
   */
  dataLinkName?: string;
  /**
   * @remarks
   * The database password.
   * 
   * @example
   * test***
   */
  databasePassword?: string;
  /**
   * @remarks
   * The database account.
   * 
   * @example
   * testsdb
   */
  databaseUser?: string;
  /**
   * @remarks
   * The user ID of the DBA for the instance. You can call the [ListUsers](https://help.aliyun.com/document_detail/141938.html) or [GetInstance](https://help.aliyun.com/document_detail/141567.html) operation to obtain this value.
   * 
   * @example
   * 27****
   */
  dbaId?: number;
  /**
   * @remarks
   * Specifies whether DMS structure change is prioritized. Valid values:
   * - **0**: Do not use.
   * - **1**: Native Online DDL takes priority.
   * - **2**: DMS lock-free structure change takes priority.
   * 
   * > Supported database types: ApsaraDB RDS for MySQL, PolarDB for MySQL, MyBase for MySQL, and other MySQL sources.
   * 
   * @example
   * 2
   */
  ddlOnline?: number;
  /**
   * @remarks
   * The instance ID. For example, if your instance is a Database Gateway instance, enter the gateway ID.
   * 
   * > This parameter is required if InstanceSource is set to ECS_OWN or GATEWAY.
   * 
   * @example
   * i-2zei9gs1t7h8l7ac****
   */
  ecsInstanceId?: string;
  /**
   * @remarks
   * The region in which the instance resides.
   * 
   * > This parameter is required if InstanceSource is set to RDS, ECS_OWN, GATEWAY, or VPC_IDC.
   * 
   * @example
   * cn-hangzhou
   */
  ecsRegion?: string;
  /**
   * @remarks
   * Specifies whether to enable the security collaboration feature for the instance. Valid values:
   * - Y: Enable.
   * - N: Do not enable.
   * 
   * @example
   * Y
   */
  enableSellCommon?: string;
  /**
   * @remarks
   * Specifies whether to enable the sensitive data protection feature for the instance. Valid values:
   * - Y: Enable.
   * - N: Do not enable.
   * 
   * @example
   * Y
   */
  enableSellSitd?: string;
  /**
   * @remarks
   * Specifies whether to enable the stable change feature for the instance. Valid values:
   * - Y: Enable.
   * - N: Do not enable.
   * 
   * @example
   * N
   */
  enableSellStable?: string;
  /**
   * @remarks
   * Specifies whether to enable security hosting for the instance. Valid values:
   * - Y: Enable security hosting mode.
   * - N: Do not enable security hosting mode.
   * 
   * This parameter is required.
   * 
   * @example
   * Y
   */
  enableSellTrust?: string;
  /**
   * @remarks
   * The environment type. Valid values:
   * - **product**: production environment.
   * - **dev**: development environment.
   * - **pre**: pre-release environment.
   * - **test**: test environment.
   * - **sit**: SIT environment.
   * - **uat**: UAT environment.
   * - **pet**: stress testing environment.
   * - **stag**: STAG environment.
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
   * 86400
   */
  exportTimeout?: number;
  /**
   * @remarks
   * The database connection address.
   * 
   * This parameter is required.
   * 
   * @example
   * rm-bp1g3tf90******.sqlserver.rds.aliyuncs.com
   */
  host?: string;
  /**
   * @remarks
   * The alias of the instance, which helps you quickly identify the instance.
   * 
   * This parameter is required.
   * 
   * @example
   * Test instance.
   */
  instanceAlias?: string;
  /**
   * @remarks
   * The source of the instance. Valid values:
   * 
   * - **PUBLIC_OWN**: a self-managed instance connected over the Internet.
   * - **RDS**: an ApsaraDB RDS instance.
   * - **ECS_OWN**: a self-managed instance on an ECS instance.
   * - **VPC_IDC**: a self-managed instance in a VPC-connected IDC.
   * - **GATEWAY**: a Database Gateway instance.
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
   * - 0: username and password logon.
   * - 1: password-only (Redis).
   * - 2: password-free logon (Redis).
   * 
   * @example
   * 0
   */
  loginType?: number;
  /**
   * @remarks
   * The network type. Valid values:
   * 
   * - **CLASSIC**: classic network.
   * - **VPC**: VPC network.
   * 
   * This parameter is required.
   * 
   * @example
   * VPC
   */
  networkType?: string;
  /**
   * @remarks
   * The database connection port.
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
   * 7200
   */
  queryTimeout?: number;
  /**
   * @remarks
   * The ARN of the authorized role in the target account, used for cross-tenant registration.
   * 
   * @example
   * acs:ram::1760865*********:role/dms-role-arn
   */
  roleArn?: string;
  /**
   * @remarks
   * If you want to enable the security collaboration feature, you must specify the security rule set (GroupName) for the instance. You can call the [ListStandardGroups](https://help.aliyun.com/document_detail/465940.html) or [GetInstance](https://help.aliyun.com/document_detail/465826.html) operation to obtain this value.
   * 
   * @example
   * Finance-Production.
   */
  safeRule?: string;
  /**
   * @remarks
   * The SID of the instance.
   * 
   * > This parameter is required if InstanceType is set to ORACLE.
   * 
   * @example
   * testSid
   */
  sid?: string;
  /**
   * @remarks
   * Specifies whether to skip the connectivity test for the instance. Valid values:
   * - **true**: Skip.
   * - **false**: Do not skip.
   * 
   * @example
   * false
   */
  skipTest?: boolean;
  /**
   * @remarks
   * The ID of the data classification template. You can call the [ListClassificationTemplates](https://help.aliyun.com/document_detail/465947.html) operation to obtain this value.
   * 
   * @example
   * 31***
   */
  templateId?: number;
  /**
   * @remarks
   * The categorization templatetype. You can call the [ListClassificationTemplates](https://help.aliyun.com/document_detail/465947.html) operation to obtain this value.
   * 
   * @example
   * INNER
   */
  templateType?: string;
  /**
   * @remarks
   * The tenant ID.
   * > You can find the tenant ID by hovering over the profile icon in the upper-right corner of the DMS console.
   * 
   * @example
   * 23****
   */
  tid?: number;
  /**
   * @remarks
   * Specifies whether to enable cross-instance query. Valid values:
   * - **0**: Disable.
   * - **1**: Enable.
   * 
   * > Supported database types: MySQL, SQL Server, PostgreSQL, PolarDB for PostgreSQL (Oracle-Compatible), and Redis.
   * 
   * @example
   * 1
   */
  useDsql?: number;
  /**
   * @remarks
   * Specifies whether to enable SSL connection. After SSL is enabled, DMS connects to the database over SSL. The database must have SSL enabled before you use this parameter. Valid values:
   * 
   * - **0**: Default value (DMS and the database service automatically negotiate whether to enable SSL). The system automatically identifies whether the target database has SSL enabled. If SSL is enabled, DMS connects to the database over SSL. Otherwise, DMS connects through a regular method.
   * - **1**: Enable SSL connection. If the database does not have SSL enabled, this parameter does not take effect.
   * - **-1**: Disable SSL connection.
   * 
   * > - This configuration item is available only when the database type is MySQL or Redis.
   * > - SSL (Secure Sockets Layer) encrypts network Connections at the transport layer, improving the security and integrity of communication data, but increases network connection response time.
   * 
   * @example
   * 0
   */
  useSsl?: number;
  /**
   * @remarks
   * The instance ID of the VPC.
   * 
   * > This parameter is required if InstanceSource is set to VPC_IDC.
   * 
   * @example
   * vpc-2zef4o1hu7ljd****
   */
  vpcId?: string;
  static names(): { [key: string]: string } {
    return {
      dataLinkName: 'DataLinkName',
      databasePassword: 'DatabasePassword',
      databaseUser: 'DatabaseUser',
      dbaId: 'DbaId',
      ddlOnline: 'DdlOnline',
      ecsInstanceId: 'EcsInstanceId',
      ecsRegion: 'EcsRegion',
      enableSellCommon: 'EnableSellCommon',
      enableSellSitd: 'EnableSellSitd',
      enableSellStable: 'EnableSellStable',
      enableSellTrust: 'EnableSellTrust',
      envType: 'EnvType',
      exportTimeout: 'ExportTimeout',
      host: 'Host',
      instanceAlias: 'InstanceAlias',
      instanceSource: 'InstanceSource',
      instanceType: 'InstanceType',
      loginType: 'LoginType',
      networkType: 'NetworkType',
      port: 'Port',
      queryTimeout: 'QueryTimeout',
      roleArn: 'RoleArn',
      safeRule: 'SafeRule',
      sid: 'Sid',
      skipTest: 'SkipTest',
      templateId: 'TemplateId',
      templateType: 'TemplateType',
      tid: 'Tid',
      useDsql: 'UseDsql',
      useSsl: 'UseSsl',
      vpcId: 'VpcId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      dataLinkName: 'string',
      databasePassword: 'string',
      databaseUser: 'string',
      dbaId: 'number',
      ddlOnline: 'number',
      ecsInstanceId: 'string',
      ecsRegion: 'string',
      enableSellCommon: 'string',
      enableSellSitd: 'string',
      enableSellStable: 'string',
      enableSellTrust: 'string',
      envType: 'string',
      exportTimeout: 'number',
      host: 'string',
      instanceAlias: 'string',
      instanceSource: 'string',
      instanceType: 'string',
      loginType: 'number',
      networkType: 'string',
      port: 'number',
      queryTimeout: 'number',
      roleArn: 'string',
      safeRule: 'string',
      sid: 'string',
      skipTest: 'boolean',
      templateId: 'number',
      templateType: 'string',
      tid: 'number',
      useDsql: 'number',
      useSsl: 'number',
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

