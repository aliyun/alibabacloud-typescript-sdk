// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class QueryConfigResponseBodyDataNacosRunningEnvFencePolicy extends $dara.Model {
  /**
   * @remarks
   * The list of modules for which security protection is enabled.
   */
  enabledModules?: string[];
  /**
   * @remarks
   * The interception policy mapping for security protection.
   */
  interceptPolicy?: { [key: string]: string };
  /**
   * @remarks
   * The service name for security protection.
   * 
   * @example
   * query_security_check
   */
  serviceName?: string;
  static names(): { [key: string]: string } {
    return {
      enabledModules: 'enabledModules',
      interceptPolicy: 'interceptPolicy',
      serviceName: 'serviceName',
    };
  }

  static types(): { [key: string]: any } {
    return {
      enabledModules: { 'type': 'array', 'itemType': 'string' },
      interceptPolicy: { 'type': 'map', 'keyType': 'string', 'valueType': 'string' },
      serviceName: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.enabledModules)) {
      $dara.Model.validateArray(this.enabledModules);
    }
    if(this.interceptPolicy) {
      $dara.Model.validateMap(this.interceptPolicy);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class QueryConfigResponseBodyDataNacosRunningEnv extends $dara.Model {
  /**
   * @remarks
   * Specifies whether empty push protection is enabled.
   * 
   * @example
   * true
   */
  emptyProtect?: boolean;
  /**
   * @remarks
   * Specifies whether Nacos security protection is enabled. Valid values:
   * - true: Enabled.
   * - false: Disabled.
   */
  fenceEnabled?: boolean;
  /**
   * @remarks
   * The Nacos security protection policy.
   */
  fencePolicy?: QueryConfigResponseBodyDataNacosRunningEnvFencePolicy;
  /**
   * @remarks
   * Specifies whether Nacos canary authentication is enabled. Valid values:
   * - true: Enabled.
   * - false: Disabled.
   * 
   * @example
   * false
   */
  grayAuth?: string;
  static names(): { [key: string]: string } {
    return {
      emptyProtect: 'emptyProtect',
      fenceEnabled: 'fenceEnabled',
      fencePolicy: 'fencePolicy',
      grayAuth: 'grayAuth',
    };
  }

  static types(): { [key: string]: any } {
    return {
      emptyProtect: 'boolean',
      fenceEnabled: 'boolean',
      fencePolicy: QueryConfigResponseBodyDataNacosRunningEnvFencePolicy,
      grayAuth: 'string',
    };
  }

  validate() {
    if(this.fencePolicy && typeof (this.fencePolicy as any).validate === 'function') {
      (this.fencePolicy as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class QueryConfigResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The ZooKeeper SASL forced authentication switch.
   * 
   * @example
   * true
   */
  authEnabled?: boolean;
  /**
   * @remarks
   * The reserved field.
   * 
   * @example
   * none
   */
  autopurgePurgeInterval?: string;
  /**
   * @remarks
   * The reserved field.
   * 
   * @example
   * none
   */
  autopurgeSnapRetainCount?: string;
  /**
   * @remarks
   * The cluster name.
   * 
   * @example
   * name
   */
  clusterName?: string;
  /**
   * @remarks
   * The Nacos configuration. Specifies whether RAM authentication is enabled for the configuration center. Valid values:
   * - true: Enabled.
   * - false: Disabled.
   * 
   * @example
   * true
   */
  configAuthEnabled?: boolean;
  /**
   * @remarks
   * The Nacos configuration. Specifies whether the configuration center of the current cluster supports Resource Access Management (RAM) authentication. Valid values:
   * - true: Supported.
   * - false: Not supported.
   * 
   * @example
   * true
   */
  configAuthSupported?: boolean;
  /**
   * @remarks
   * The maximum content size for a single configuration, in KB.
   * 
   * @example
   * 100
   */
  configContentLimit?: number;
  /**
   * @remarks
   * The Nacos configuration. Specifies whether configuration encryption is enabled in the configuration center of the current cluster. Valid values:
   * - true: Enabled.
   * - false: Disabled.
   * 
   * @example
   * true
   */
  configSecretEnabled?: boolean;
  /**
   * @remarks
   * The Nacos configuration. Specifies whether the current cluster supports configuration encryption in the configuration center. Valid values:
   * - true: Supported.
   * - false: Not supported.
   * 
   * @example
   * true
   */
  configSecretSupported?: boolean;
  /**
   * @remarks
   * Specifies whether the Nacos open source console is enabled.
   * 
   * @example
   * true
   */
  consoleUIEnabled?: boolean;
  /**
   * @remarks
   * Specifies whether four-letter-word commands are enabled.
   * 
   * @example
   * true
   */
  enable4lw?: boolean;
  /**
   * @remarks
   * Specifies whether to open port 8761 for Eureka protocol access. If this port is closed, applications cannot use the Eureka protocol for service registration and discovery.
   * 
   * @example
   * true
   */
  eurekaSupported?: boolean;
  /**
   * @remarks
   * The ZooKeeper parameter. Specifies whether TTL configuration is enabled.
   * 
   * @example
   * true
   */
  extendedTypesEnable?: boolean;
  /**
   * @remarks
   * The ZooKeeper configuration. The maximum connection time for the instance, in seconds.
   * 
   * @example
   * 100
   */
  initLimit?: string;
  /**
   * @remarks
   * The ZooKeeper configuration. The maximum amount of data for each node, in bytes.
   * 
   * @example
   * 1
   */
  juteMaxbuffer?: string;
  /**
   * @remarks
   * The reserved field.
   * 
   * @example
   * none
   */
  jvmFlagsCustom?: string;
  /**
   * @remarks
   * The Nacos configuration. Specifies whether MCP is enabled. Valid values:
   * - true: Enabled.
   * - false: Disabled.
   * 
   * @example
   * true
   */
  MCPEnabled?: boolean;
  /**
   * @remarks
   * The Nacos configuration. Specifies whether MCP is supported. Valid values:
   * - true: Supported.
   * - false: Not supported.
   * 
   * @example
   * true
   */
  MCPSupported?: boolean;
  /**
   * @remarks
   * The ZooKeeper configuration. The maximum number of connections between a single client and a single server. If this parameter is set to 0, no limit is imposed.
   * 
   * @example
   * 0
   */
  maxClientCnxns?: string;
  /**
   * @remarks
   * The ZooKeeper configuration. The maximum timeout period.
   * 
   * @example
   * -1
   */
  maxSessionTimeout?: string;
  /**
   * @remarks
   * The ZooKeeper configuration. The minimum timeout period.
   * 
   * @example
   * -1
   */
  minSessionTimeout?: string;
  /**
   * @remarks
   * The Nacos runtime configuration.
   */
  nacosRunningEnv?: QueryConfigResponseBodyDataNacosRunningEnv;
  /**
   * @remarks
   * The Nacos configuration. Specifies whether RAM authentication is enabled for the registry center. Valid values:
   * - true: Enabled.
   * - false: Disabled.
   * 
   * @example
   * false
   */
  namingAuthEnabled?: boolean;
  /**
   * @remarks
   * The Nacos configuration. Specifies whether the current cluster supports RAM authentication for services. Valid values:
   * - true: Supported.
   * - false: Not supported.
   * 
   * @example
   * true
   */
  namingAuthSupported?: boolean;
  /**
   * @remarks
   * The Nacos configuration. Specifies whether the current cluster supports service creation. Valid values:
   * - true: Supported.
   * - false: Not supported.
   * 
   * @example
   * true
   */
  namingCreateServiceSupported?: boolean;
  /**
   * @remarks
   * The ZooKeeper configuration. Specifies whether super permissions are enabled. Valid values:
   * - true: Enabled.
   * - false: Disabled.
   * 
   * @example
   * true
   */
  openSuperAcl?: boolean;
  /**
   * @remarks
   * The user password. This value is displayed when OpenSuperAcl is set to true.
   * 
   * @example
   * password
   */
  passWord?: string;
  /**
   * @remarks
   * Specifies whether the Prometheus service discovery protocol is enabled. Valid values:
   * - true: Enabled.
   * - false: Disabled.
   * 
   * @example
   * true
   */
  prometheusSdProtocolEnabled?: string;
  /**
   * @remarks
   * Specifies whether the current cluster has been restarted and the new configuration is applied. Valid values:
   * - true: The restart succeeded.
   * - false: The restart failed.
   * 
   * @example
   * true
   */
  restartFlag?: boolean;
  /**
   * @remarks
   * The ZooKeeper configuration. The frequency of generating snapshots.
   * 
   * @example
   * 100000
   */
  snapshotCount?: string;
  /**
   * @remarks
   * The ZooKeeper configuration. The connection timeout period for the instance, in seconds.
   * 
   * @example
   * 10
   */
  syncLimit?: string;
  /**
   * @remarks
   * MSE Nacos supports TLS encryption in transit starting from version 2.1.2.1. You must upgrade nacos-client to version 2.2.1 or later. After TLS is enabled, performance decreases by about 10%. Evaluate the system capacity properly. For operation guidelines, refer to Nacos TLS encryption in transit.
   * 
   * @example
   * true
   */
  TLSEnabled?: boolean;
  /**
   * @remarks
   * The ZooKeeper configuration. A time unit in the engine. The default value is 2000 milliseconds.
   * 
   * @example
   * 2000
   */
  tickTime?: string;
  /**
   * @remarks
   * The username. This value is displayed when OpenSuperAcl is set to true.
   * 
   * @example
   * name
   */
  userName?: string;
  static names(): { [key: string]: string } {
    return {
      authEnabled: 'AuthEnabled',
      autopurgePurgeInterval: 'AutopurgePurgeInterval',
      autopurgeSnapRetainCount: 'AutopurgeSnapRetainCount',
      clusterName: 'ClusterName',
      configAuthEnabled: 'ConfigAuthEnabled',
      configAuthSupported: 'ConfigAuthSupported',
      configContentLimit: 'ConfigContentLimit',
      configSecretEnabled: 'ConfigSecretEnabled',
      configSecretSupported: 'ConfigSecretSupported',
      consoleUIEnabled: 'ConsoleUIEnabled',
      enable4lw: 'Enable4lw',
      eurekaSupported: 'EurekaSupported',
      extendedTypesEnable: 'ExtendedTypesEnable',
      initLimit: 'InitLimit',
      juteMaxbuffer: 'JuteMaxbuffer',
      jvmFlagsCustom: 'JvmFlagsCustom',
      MCPEnabled: 'MCPEnabled',
      MCPSupported: 'MCPSupported',
      maxClientCnxns: 'MaxClientCnxns',
      maxSessionTimeout: 'MaxSessionTimeout',
      minSessionTimeout: 'MinSessionTimeout',
      nacosRunningEnv: 'NacosRunningEnv',
      namingAuthEnabled: 'NamingAuthEnabled',
      namingAuthSupported: 'NamingAuthSupported',
      namingCreateServiceSupported: 'NamingCreateServiceSupported',
      openSuperAcl: 'OpenSuperAcl',
      passWord: 'PassWord',
      prometheusSdProtocolEnabled: 'PrometheusSdProtocolEnabled',
      restartFlag: 'RestartFlag',
      snapshotCount: 'SnapshotCount',
      syncLimit: 'SyncLimit',
      TLSEnabled: 'TLSEnabled',
      tickTime: 'TickTime',
      userName: 'UserName',
    };
  }

  static types(): { [key: string]: any } {
    return {
      authEnabled: 'boolean',
      autopurgePurgeInterval: 'string',
      autopurgeSnapRetainCount: 'string',
      clusterName: 'string',
      configAuthEnabled: 'boolean',
      configAuthSupported: 'boolean',
      configContentLimit: 'number',
      configSecretEnabled: 'boolean',
      configSecretSupported: 'boolean',
      consoleUIEnabled: 'boolean',
      enable4lw: 'boolean',
      eurekaSupported: 'boolean',
      extendedTypesEnable: 'boolean',
      initLimit: 'string',
      juteMaxbuffer: 'string',
      jvmFlagsCustom: 'string',
      MCPEnabled: 'boolean',
      MCPSupported: 'boolean',
      maxClientCnxns: 'string',
      maxSessionTimeout: 'string',
      minSessionTimeout: 'string',
      nacosRunningEnv: QueryConfigResponseBodyDataNacosRunningEnv,
      namingAuthEnabled: 'boolean',
      namingAuthSupported: 'boolean',
      namingCreateServiceSupported: 'boolean',
      openSuperAcl: 'boolean',
      passWord: 'string',
      prometheusSdProtocolEnabled: 'string',
      restartFlag: 'boolean',
      snapshotCount: 'string',
      syncLimit: 'string',
      TLSEnabled: 'boolean',
      tickTime: 'string',
      userName: 'string',
    };
  }

  validate() {
    if(this.nacosRunningEnv && typeof (this.nacosRunningEnv as any).validate === 'function') {
      (this.nacosRunningEnv as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class QueryConfigResponseBody extends $dara.Model {
  /**
   * @remarks
   * The result code.
   * 
   * @example
   * 200
   */
  code?: number;
  /**
   * @remarks
   * The data overview.
   */
  data?: QueryConfigResponseBodyData;
  /**
   * @remarks
   * The HTTP status code.
   * 
   * @example
   * 200
   */
  httpStatusCode?: number;
  /**
   * @remarks
   * The message.
   * 
   * @example
   * Request processed successfully
   */
  message?: string;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * 8BD1E58D-0755-42AC-A599-E6B55112EC53
   */
  requestId?: string;
  /**
   * @remarks
   * The request result. Valid values:
   * - true: The request is successful.
   * - false: The request fails.
   * 
   * @example
   * true
   */
  success?: boolean;
  static names(): { [key: string]: string } {
    return {
      code: 'Code',
      data: 'Data',
      httpStatusCode: 'HttpStatusCode',
      message: 'Message',
      requestId: 'RequestId',
      success: 'Success',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'number',
      data: QueryConfigResponseBodyData,
      httpStatusCode: 'number',
      message: 'string',
      requestId: 'string',
      success: 'boolean',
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

