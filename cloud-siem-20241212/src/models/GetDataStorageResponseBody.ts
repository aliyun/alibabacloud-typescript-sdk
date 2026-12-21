// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetDataStorageResponseBodyDataDeliverySettingsAccounts extends $dara.Model {
  /**
   * @remarks
   * The Alibaba Cloud account ID of the account.
   * 
   * @example
   * 1234567890123456
   */
  accountId?: string;
  /**
   * @remarks
   * The name of the account.
   * 
   * @example
   * 1234567890123456
   */
  accountName?: string;
  /**
   * @remarks
   * Indicates whether the account is authorized.
   * 
   * @example
   * true
   */
  authorized?: boolean;
  /**
   * @remarks
   * Indicates whether the account is a management account.
   * 
   * @example
   * true
   */
  daAccount?: boolean;
  static names(): { [key: string]: string } {
    return {
      accountId: 'AccountId',
      accountName: 'AccountName',
      authorized: 'Authorized',
      daAccount: 'DaAccount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      accountId: 'string',
      accountName: 'string',
      authorized: 'boolean',
      daAccount: 'boolean',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetDataStorageResponseBodyDataDeliverySettingsTypesExecutions extends $dara.Model {
  /**
   * @remarks
   * The Alibaba Cloud account ID of the source account.
   * 
   * @example
   * 1234567890123457
   */
  accountId?: string;
  /**
   * @remarks
   * A reserved field. The cause of historical delivery failures is not returned.
   * 
   * @example
   * null
   */
  errorCode?: string;
  /**
   * @remarks
   * The last successfully saved log delivery status of the source account. RUNNING indicates that the delivery is running, and STOPPED indicates that the delivery is stopped. This status does not represent the real-time arrival of current logs.
   * 
   * @example
   * RUNNING
   */
  status?: string;
  /**
   * @remarks
   * The update time of the last successfully saved delivery status for the source account. The value is a UNIX timestamp in milliseconds.
   * 
   * @example
   * 1792399200000
   */
  updateTime?: number;
  static names(): { [key: string]: string } {
    return {
      accountId: 'AccountId',
      errorCode: 'ErrorCode',
      status: 'Status',
      updateTime: 'UpdateTime',
    };
  }

  static types(): { [key: string]: any } {
    return {
      accountId: 'string',
      errorCode: 'string',
      status: 'string',
      updateTime: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetDataStorageResponseBodyDataDeliverySettingsTypes extends $dara.Model {
  /**
   * @remarks
   * Specifies whether to automatically include newly managed accounts in the delivery scope for this log type.
   * 
   * @example
   * true
   */
  autoIncludeNewAccounts?: boolean;
  /**
   * @remarks
   * The list of delivery statuses returned by source account for this log type.
   * 
   * @example
   * []
   */
  executions?: GetDataStorageResponseBodyDataDeliverySettingsTypesExecutions[];
  /**
   * @remarks
   * The code of the Security Center native log type.
   * 
   * @example
   * aegis-log-client
   */
  logCode?: string;
  /**
   * @remarks
   * The list of account IDs selected for delivery of this log type.
   * 
   * @example
   * ["1234567890123456"]
   */
  selectedAccountIds?: string[];
  static names(): { [key: string]: string } {
    return {
      autoIncludeNewAccounts: 'AutoIncludeNewAccounts',
      executions: 'Executions',
      logCode: 'LogCode',
      selectedAccountIds: 'SelectedAccountIds',
    };
  }

  static types(): { [key: string]: any } {
    return {
      autoIncludeNewAccounts: 'boolean',
      executions: { 'type': 'array', 'itemType': GetDataStorageResponseBodyDataDeliverySettingsTypesExecutions },
      logCode: 'string',
      selectedAccountIds: { 'type': 'array', 'itemType': 'string' },
    };
  }

  validate() {
    if(Array.isArray(this.executions)) {
      $dara.Model.validateArray(this.executions);
    }
    if(Array.isArray(this.selectedAccountIds)) {
      $dara.Model.validateArray(this.selectedAccountIds);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetDataStorageResponseBodyDataDeliverySettings extends $dara.Model {
  /**
   * @remarks
   * The list of accounts available for multi-account log delivery.
   * 
   * @example
   * [{"AccountId":"1234567890123456","AccountName":"1234567890123456","DaAccount":true,"Authorized":true}]
   */
  accounts?: GetDataStorageResponseBodyDataDeliverySettingsAccounts[];
  /**
   * @remarks
   * Indicates whether the current account can configure multi-account log delivery.
   * 
   * @example
   * true
   */
  canConfigure?: boolean;
  /**
   * @remarks
   * The configuration version of the multi-account delivery settings.
   * 
   * @example
   * 1
   */
  configurationVersion?: number;
  /**
   * @remarks
   * The Alibaba Cloud account ID of the management account.
   * 
   * @example
   * 1234567890123456
   */
  daAccountId?: string;
  /**
   * @remarks
   * Indicates whether the master switch for multi-account log delivery is enabled.
   * 
   * @example
   * true
   */
  enabled?: boolean;
  /**
   * @remarks
   * Indicates whether the multi-account log delivery settings are initialized.
   * 
   * @example
   * true
   */
  initialized?: boolean;
  /**
   * @remarks
   * Indicates whether the prerequisite for account management required for multi-account delivery is enabled.
   * 
   * @example
   * true
   */
  prerequisiteEnabled?: boolean;
  /**
   * @remarks
   * The target Simple Log Service project for multi-account log delivery.
   * 
   * @example
   * aliyun-cloudsiem-data-1234567890123456-cn-shanghai
   */
  targetProject?: string;
  /**
   * @remarks
   * The target region ID for multi-account log delivery.
   * 
   * @example
   * cn-shanghai
   */
  targetRegion?: string;
  /**
   * @remarks
   * The list of delivery scopes and delivery statuses configured by log type.
   * 
   * @example
   * [{"LogCode":"aegis-log-client","SelectedAccountIds":["1234567890123456"],"AutoIncludeNewAccounts":true,"Executions":[]}]
   */
  types?: GetDataStorageResponseBodyDataDeliverySettingsTypes[];
  /**
   * @remarks
   * The reason why multi-account log delivery cannot be configured.
   * 
   * @example
   * DA_UNAUTHORIZED
   */
  unavailableReason?: string;
  static names(): { [key: string]: string } {
    return {
      accounts: 'Accounts',
      canConfigure: 'CanConfigure',
      configurationVersion: 'ConfigurationVersion',
      daAccountId: 'DaAccountId',
      enabled: 'Enabled',
      initialized: 'Initialized',
      prerequisiteEnabled: 'PrerequisiteEnabled',
      targetProject: 'TargetProject',
      targetRegion: 'TargetRegion',
      types: 'Types',
      unavailableReason: 'UnavailableReason',
    };
  }

  static types(): { [key: string]: any } {
    return {
      accounts: { 'type': 'array', 'itemType': GetDataStorageResponseBodyDataDeliverySettingsAccounts },
      canConfigure: 'boolean',
      configurationVersion: 'number',
      daAccountId: 'string',
      enabled: 'boolean',
      initialized: 'boolean',
      prerequisiteEnabled: 'boolean',
      targetProject: 'string',
      targetRegion: 'string',
      types: { 'type': 'array', 'itemType': GetDataStorageResponseBodyDataDeliverySettingsTypes },
      unavailableReason: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.accounts)) {
      $dara.Model.validateArray(this.accounts);
    }
    if(Array.isArray(this.types)) {
      $dara.Model.validateArray(this.types);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetDataStorageResponseBodyDataNormalizationLogStores extends $dara.Model {
  /**
   * @remarks
   * The status of the automatic index discovery switch for the Logstore. This parameter is queried only when the WithAutoKeyDetect request parameter is set to true. If the value cannot be read, null is returned.
   * 
   * @example
   * true
   */
  autoKeyDetect?: boolean;
  /**
   * @remarks
   * Indicates whether the normalized Logstore exists.
   * 
   * @example
   * true
   */
  logStoreExisted?: boolean;
  /**
   * @remarks
   * The name of the Logstore that stores normalized data.
   * 
   * @example
   * vulnerability-activity
   */
  logStoreName?: string;
  /**
   * @remarks
   * The storage duration of normalized data.
   * 
   * @example
   * 180
   */
  logStoreTtl?: number;
  /**
   * @remarks
   * The used capacity of hot storage.
   * 
   * @example
   * 10.333
   */
  usedCapacity?: number;
  static names(): { [key: string]: string } {
    return {
      autoKeyDetect: 'AutoKeyDetect',
      logStoreExisted: 'LogStoreExisted',
      logStoreName: 'LogStoreName',
      logStoreTtl: 'LogStoreTtl',
      usedCapacity: 'UsedCapacity',
    };
  }

  static types(): { [key: string]: any } {
    return {
      autoKeyDetect: 'boolean',
      logStoreExisted: 'boolean',
      logStoreName: 'string',
      logStoreTtl: 'number',
      usedCapacity: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetDataStorageResponseBodyDataNormalizationLogViews extends $dara.Model {
  /**
   * @remarks
   * The log type of the normalized log.
   * 
   * @example
   * API security risk log
   */
  activityName?: string;
  /**
   * @remarks
   * The category of the normalized log.
   * 
   * @example
   * Security Category
   */
  categoryName?: string;
  /**
   * @remarks
   * The number of times the normalized dataset is referenced in the Threat Analysis integration center.
   * 
   * @example
   * 3
   */
  detectionRuleReferenceCount?: number;
  /**
   * @remarks
   * The list of products that reference the normalized dataset in the Threat Analysis integration center.
   * 
   * @example
   * ["sas"]
   */
  detectionRuleReferenceProductIds?: string[];
  /**
   * @remarks
   * The query statement for querying log types in the normalized dataset.
   * 
   * @example
   * [{\"SCHEMA\":\"AZURE_ACTIVE_DIRECTORY_AUDIT_ACTIVITY\"}]
   */
  logSearchConditions?: string;
  /**
   * @remarks
   * The Logstore in Threat Analysis that stores normalized logs.
   * 
   * @example
   * risk-activity
   */
  logStoreName?: string;
  /**
   * @remarks
   * Indicates whether the normalized dataset exists. Valid values:
   * - true: The dataset exists.
   * - false: The dataset does not exist.
   * 
   * @example
   * true
   */
  logViewExisted?: boolean;
  /**
   * @remarks
   * The name of the normalized dataset.
   * 
   * @example
   * risk_activity
   */
  logViewName?: string;
  static names(): { [key: string]: string } {
    return {
      activityName: 'ActivityName',
      categoryName: 'CategoryName',
      detectionRuleReferenceCount: 'DetectionRuleReferenceCount',
      detectionRuleReferenceProductIds: 'DetectionRuleReferenceProductIds',
      logSearchConditions: 'LogSearchConditions',
      logStoreName: 'LogStoreName',
      logViewExisted: 'LogViewExisted',
      logViewName: 'LogViewName',
    };
  }

  static types(): { [key: string]: any } {
    return {
      activityName: 'string',
      categoryName: 'string',
      detectionRuleReferenceCount: 'number',
      detectionRuleReferenceProductIds: { 'type': 'array', 'itemType': 'string' },
      logSearchConditions: 'string',
      logStoreName: 'string',
      logViewExisted: 'boolean',
      logViewName: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.detectionRuleReferenceProductIds)) {
      $dara.Model.validateArray(this.detectionRuleReferenceProductIds);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetDataStorageResponseBodyDataRecordLogStores extends $dara.Model {
  /**
   * @remarks
   * The name of the Logstore.
   * 
   * @example
   * alert-record
   */
  logStoreName?: string;
  /**
   * @remarks
   * The TTL of the Logstore.
   * 
   * @example
   * 90
   */
  logStoreTtl?: number;
  /**
   * @remarks
   * The used capacity of the Logstore.
   * 
   * @example
   * 11.111
   */
  usedCapacity?: number;
  static names(): { [key: string]: string } {
    return {
      logStoreName: 'LogStoreName',
      logStoreTtl: 'LogStoreTtl',
      usedCapacity: 'UsedCapacity',
    };
  }

  static types(): { [key: string]: any } {
    return {
      logStoreName: 'string',
      logStoreTtl: 'number',
      usedCapacity: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetDataStorageResponseBodyDataSasLogStoresAccountDeliveries extends $dara.Model {
  /**
   * @remarks
   * The UID of the log source account.
   * 
   * @example
   * 1234567890123456
   */
  accountId?: number;
  /**
   * @remarks
   * The name of the member accounts.
   * 
   * @example
   * 1234567890123456
   */
  accountName?: string;
  /**
   * @remarks
   * Indicates whether the account is a delegated administrator (DA) or the primary account.
   * 
   * @example
   * true
   */
  isDaAccount?: boolean;
  /**
   * @remarks
   * The status of the delivery switch: enable or disable.
   * 
   * @example
   * enable
   */
  logDeliveryStatus?: string;
  /**
   * @remarks
   * The time when the account delivery status was last updated. The time is in ISO 8601 format. For example, the Z in 2026-10-19T14:00:00Z indicates UTC.
   * 
   * Use the UTC time format: yyyy-MM-ddTHH:mmZ
   * 
   * @example
   * 2026-10-19T14:00:00Z
   */
  logDeliveryUpdateTime?: string;
  static names(): { [key: string]: string } {
    return {
      accountId: 'AccountId',
      accountName: 'AccountName',
      isDaAccount: 'IsDaAccount',
      logDeliveryStatus: 'LogDeliveryStatus',
      logDeliveryUpdateTime: 'LogDeliveryUpdateTime',
    };
  }

  static types(): { [key: string]: any } {
    return {
      accountId: 'number',
      accountName: 'string',
      isDaAccount: 'boolean',
      logDeliveryStatus: 'string',
      logDeliveryUpdateTime: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetDataStorageResponseBodyDataSasLogStores extends $dara.Model {
  /**
   * @remarks
   * The details of multi-account Security Center log delivery.
   * 
   * @example
   * [{"AccountId":1234567890123456,"AccountName":"1234567890123456","LogDeliveryStatus":"enable","LogDeliveryUpdateTime":"2026-10-19T14:00:00Z","IsDaAccount":true}]
   */
  accountDeliveries?: GetDataStorageResponseBodyDataSasLogStoresAccountDeliveries[];
  /**
   * @remarks
   * The status of the automatic index discovery switch for the Logstore. This parameter is queried only when the WithAutoKeyDetect request parameter is set to true. If the value cannot be read, null is returned.
   * 
   * @example
   * true
   */
  autoKeyDetect?: boolean;
  /**
   * @remarks
   * The log code.
   * 
   * @example
   * sas-net-block
   */
  logCode?: string;
  /**
   * @remarks
   * The group to which the log belongs. Valid values:
   * - host: Host logs.
   * - security: Security logs.
   * 
   * @example
   * host
   */
  logDeliveryGroup?: string;
  /**
   * @remarks
   * Specifies whether you are allowed to operate the log delivery switch. Log delivery is unavailable if the service is not purchased. Valid values:
   * - allow: Allowed.
   * - deny: Not allowed.
   * 
   * @example
   * deny
   */
  logDeliveryPermission?: string;
  /**
   * @remarks
   * The log delivery status. Valid values:
   * - enable: Log delivery is enabled.
   * - disable: Log delivery is disabled.
   * 
   * @example
   * enable
   */
  logDeliveryStatus?: string;
  /**
   * @remarks
   * The time of the last log delivery operation. The format is YYYY-MM-DDTHH:mm:ss.
   * 
   * @example
   * 2025-07-16T15:10:29
   */
  logDeliveryUpdateTime?: string;
  /**
   * @remarks
   * The name of the log.
   * 
   * @example
   * Process Snapshot
   */
  logName?: string;
  /**
   * @remarks
   * The default log query conditions. When multiple logs are stored in the same Logstore, you must use query conditions to perform a single log query.
   * 
   * @example
   * [{\"__topic__\":\"sas-net-block\"}]
   */
  logSearchConditions?: string;
  /**
   * @remarks
   * Indicates whether the Logstore where the log is stored exists. Valid values:
   * - true: Exists.
   * - false: Does not exist.
   * 
   * @example
   * true
   */
  logStoreExisted?: boolean;
  /**
   * @remarks
   * The name of the Logstore where the log is stored.
   * 
   * @example
   * sas-security-log
   */
  logStoreName?: string;
  /**
   * @remarks
   * The storage duration of the Logstore where the log is stored. The minimum storage duration is 30 days.
   * 
   * @example
   * 180
   */
  logStoreTtl?: number;
  /**
   * @remarks
   * The used capacity of hot storage.
   * 
   * @example
   * 10.333
   */
  usedCapacity?: number;
  static names(): { [key: string]: string } {
    return {
      accountDeliveries: 'AccountDeliveries',
      autoKeyDetect: 'AutoKeyDetect',
      logCode: 'LogCode',
      logDeliveryGroup: 'LogDeliveryGroup',
      logDeliveryPermission: 'LogDeliveryPermission',
      logDeliveryStatus: 'LogDeliveryStatus',
      logDeliveryUpdateTime: 'LogDeliveryUpdateTime',
      logName: 'LogName',
      logSearchConditions: 'LogSearchConditions',
      logStoreExisted: 'LogStoreExisted',
      logStoreName: 'LogStoreName',
      logStoreTtl: 'LogStoreTtl',
      usedCapacity: 'UsedCapacity',
    };
  }

  static types(): { [key: string]: any } {
    return {
      accountDeliveries: { 'type': 'array', 'itemType': GetDataStorageResponseBodyDataSasLogStoresAccountDeliveries },
      autoKeyDetect: 'boolean',
      logCode: 'string',
      logDeliveryGroup: 'string',
      logDeliveryPermission: 'string',
      logDeliveryStatus: 'string',
      logDeliveryUpdateTime: 'string',
      logName: 'string',
      logSearchConditions: 'string',
      logStoreExisted: 'boolean',
      logStoreName: 'string',
      logStoreTtl: 'number',
      usedCapacity: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.accountDeliveries)) {
      $dara.Model.validateArray(this.accountDeliveries);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetDataStorageResponseBodyDataUnusedLogStores extends $dara.Model {
  /**
   * @remarks
   * The name of the Logstore.
   * 
   * @example
   * cloud-siem
   */
  logStoreName?: string;
  /**
   * @remarks
   * The data retention period.
   * 
   * @example
   * 180
   */
  logStoreTtl?: number;
  /**
   * @remarks
   * The used capacity of hot storage.
   * 
   * @example
   * 10.333
   */
  usedCapacity?: number;
  static names(): { [key: string]: string } {
    return {
      logStoreName: 'LogStoreName',
      logStoreTtl: 'LogStoreTtl',
      usedCapacity: 'UsedCapacity',
    };
  }

  static types(): { [key: string]: any } {
    return {
      logStoreName: 'string',
      logStoreTtl: 'number',
      usedCapacity: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetDataStorageResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The amount of cold storage used for user logs.
   * 
   * @example
   * 100.0
   */
  coldStorageUsedCapacity?: number;
  /**
   * @remarks
   * The storage region of user-side logs.
   * 
   * @example
   * cn-shanghai
   */
  dataStorageRegionId?: string;
  /**
   * @remarks
   * Specifies whether the storage region can be modified. By default, the region cannot be modified. Contact the product manager to reset the region. The region can be reset only once. Valid values:
   * - allow: The region can be modified.
   * - deny: The region cannot be modified.
   * 
   * @example
   * deny
   */
  dataStorageRegionPermission?: string;
  /**
   * @remarks
   * The purchased storage capacity in subscription scenarios.
   * 
   * @example
   * 100
   */
  dataStorageTotalCapacity?: number;
  /**
   * @remarks
   * The storage capacity used in user log management.
   * 
   * @example
   * 100.0
   */
  dataStorageUsedCapacity?: number;
  /**
   * @remarks
   * The details of storage used by the log management user.
   * 
   * @example
   * {\"purchasedHotStorageCapacity\":1000,\"usedHotStorageCapacity\":4.2,\"usedHotStorageCapacityDetail\":{\"ap-southeast-1\":4.2,\"cn-shenzhen\":0.0,\"cn-shanghai\":0.0}}
   */
  dataStorageUsedCapacityDetail?: string;
  /**
   * @remarks
   * The multi-account delivery settings for Security Center native logs and the delivery status of each source account.
   * 
   * @example
   * {"PrerequisiteEnabled":true,"CanConfigure":true,"Enabled":true,"Initialized":true,"DaAccountId":"1234567890123456","TargetProject":"aliyun-cloudsiem-data-1234567890123456-cn-shanghai","TargetRegion":"cn-shanghai","ConfigurationVersion":1,"Accounts":[{"AccountId":"1234567890123456","AccountName":"1234567890123456","DaAccount":true,"Authorized":true}],"Types":[{"LogCode":"aegis-log-client","SelectedAccountIds":["1234567890123456"],"AutoIncludeNewAccounts":true,"Executions":[]}]}
   */
  deliverySettings?: GetDataStorageResponseBodyDataDeliverySettings;
  /**
   * @remarks
   * The reason why the multi-account delivery settings failed to be read.
   * 
   * @example
   * DELIVERY_SETTINGS_UNAVAILABLE
   */
  deliverySettingsError?: string;
  /**
   * @remarks
   * The name of the Simple Log Service project that stores user logs.
   * 
   * @example
   * aliyun-cloudsiem-data-171835723111****-cn-shanghai
   */
  logProject?: string;
  /**
   * @remarks
   * The status of the log project.
   * 
   * @example
   * ACTIVE
   */
  logProjectState?: string;
  /**
   * @remarks
   * Specifies whether the log project status can be changed.
   * 
   * @example
   * true
   */
  logProjectStateChangeAllowed?: boolean;
  /**
   * @remarks
   * Indicates whether Simple Log Service is disabled.
   * 
   * @example
   * false
   */
  logServiceDisabled?: boolean;
  /**
   * @remarks
   * The Logstore details of normalized data.
   * 
   * @example
   * [{"LogStoreName":"host-activity","LogStoreTtl":180,"UsedCapacity":10.3}]
   */
  normalizationLogStores?: GetDataStorageResponseBodyDataNormalizationLogStores[];
  /**
   * @remarks
   * The details of normalized datasets.
   * 
   * @example
   * [{"CategoryName":"Endpoint security","ActivityName":"Host activity","LogViewName":"host_activity","LogStoreName":"host-activity","DetectionRuleReferenceCount":1,"DetectionRuleReferenceProductIds":["sas"],"LogSearchConditions":"[{\"SCHEMA\":\"host-activity\"}]","LogViewExisted":true}]
   */
  normalizationLogViews?: GetDataStorageResponseBodyDataNormalizationLogViews[];
  /**
   * @remarks
   * The list of record Logstores.
   * 
   * @example
   * [{"LogStoreName":"alert-record","LogStoreTtl":180,"UsedCapacity":10.3}]
   */
  recordLogStores?: GetDataStorageResponseBodyDataRecordLogStores[];
  /**
   * @remarks
   * The storage details of raw logs from Security Center.
   * 
   * @example
   * [{"LogName":"Client events","LogStoreName":"aegis-log-client","LogDeliveryStatus":"enable","LogStoreTtl":180,"LogDeliveryUpdateTime":"2026-10-19T14:00:00","LogDeliveryPermission":"allow","LogDeliveryGroup":"host","LogSearchConditions":"[{\"__topic__\":\"aegis-log-client\"}]","LogCode":"aegis-log-client","LogStoreExisted":true,"UsedCapacity":10.3}]
   */
  sasLogStores?: GetDataStorageResponseBodyDataSasLogStores[];
  /**
   * @remarks
   * The list of legacy SIEM V1 Logstores.
   * 
   * @example
   * [{"LogStoreName":"cloud-siem","LogStoreTtl":180,"UsedCapacity":10.3}]
   */
  unusedLogStores?: GetDataStorageResponseBodyDataUnusedLogStores[];
  static names(): { [key: string]: string } {
    return {
      coldStorageUsedCapacity: 'ColdStorageUsedCapacity',
      dataStorageRegionId: 'DataStorageRegionId',
      dataStorageRegionPermission: 'DataStorageRegionPermission',
      dataStorageTotalCapacity: 'DataStorageTotalCapacity',
      dataStorageUsedCapacity: 'DataStorageUsedCapacity',
      dataStorageUsedCapacityDetail: 'DataStorageUsedCapacityDetail',
      deliverySettings: 'DeliverySettings',
      deliverySettingsError: 'DeliverySettingsError',
      logProject: 'LogProject',
      logProjectState: 'LogProjectState',
      logProjectStateChangeAllowed: 'LogProjectStateChangeAllowed',
      logServiceDisabled: 'LogServiceDisabled',
      normalizationLogStores: 'NormalizationLogStores',
      normalizationLogViews: 'NormalizationLogViews',
      recordLogStores: 'RecordLogStores',
      sasLogStores: 'SasLogStores',
      unusedLogStores: 'UnusedLogStores',
    };
  }

  static types(): { [key: string]: any } {
    return {
      coldStorageUsedCapacity: 'number',
      dataStorageRegionId: 'string',
      dataStorageRegionPermission: 'string',
      dataStorageTotalCapacity: 'number',
      dataStorageUsedCapacity: 'number',
      dataStorageUsedCapacityDetail: 'string',
      deliverySettings: GetDataStorageResponseBodyDataDeliverySettings,
      deliverySettingsError: 'string',
      logProject: 'string',
      logProjectState: 'string',
      logProjectStateChangeAllowed: 'boolean',
      logServiceDisabled: 'boolean',
      normalizationLogStores: { 'type': 'array', 'itemType': GetDataStorageResponseBodyDataNormalizationLogStores },
      normalizationLogViews: { 'type': 'array', 'itemType': GetDataStorageResponseBodyDataNormalizationLogViews },
      recordLogStores: { 'type': 'array', 'itemType': GetDataStorageResponseBodyDataRecordLogStores },
      sasLogStores: { 'type': 'array', 'itemType': GetDataStorageResponseBodyDataSasLogStores },
      unusedLogStores: { 'type': 'array', 'itemType': GetDataStorageResponseBodyDataUnusedLogStores },
    };
  }

  validate() {
    if(this.deliverySettings && typeof (this.deliverySettings as any).validate === 'function') {
      (this.deliverySettings as any).validate();
    }
    if(Array.isArray(this.normalizationLogStores)) {
      $dara.Model.validateArray(this.normalizationLogStores);
    }
    if(Array.isArray(this.normalizationLogViews)) {
      $dara.Model.validateArray(this.normalizationLogViews);
    }
    if(Array.isArray(this.recordLogStores)) {
      $dara.Model.validateArray(this.recordLogStores);
    }
    if(Array.isArray(this.sasLogStores)) {
      $dara.Model.validateArray(this.sasLogStores);
    }
    if(Array.isArray(this.unusedLogStores)) {
      $dara.Model.validateArray(this.unusedLogStores);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetDataStorageResponseBody extends $dara.Model {
  /**
   * @remarks
   * The detailed content of the response.
   * 
   * @example
   * {"DataStorageRegionId":"cn-shanghai","DataStorageTotalCapacity":1000,"DataStorageUsedCapacity":41.2,"LogProject":"aliyun-cloudsiem-data-1234567890123456-cn-shanghai","SasLogStores":[{"LogName":"Client events","LogStoreName":"aegis-log-client","LogDeliveryStatus":"enable","LogStoreTtl":180,"LogDeliveryUpdateTime":"2026-10-19T14:00:00","LogDeliveryPermission":"allow","LogDeliveryGroup":"host","LogSearchConditions":"[{\"__topic__\":\"aegis-log-client\"}]","LogCode":"aegis-log-client","LogStoreExisted":true,"UsedCapacity":10.3}],"NormalizationLogStores":[{"LogStoreName":"host-activity","LogStoreTtl":180,"UsedCapacity":10.3}],"UnusedLogStores":[{"LogStoreName":"cloud-siem","LogStoreTtl":180,"UsedCapacity":10.3}],"RecordLogStores":[{"LogStoreName":"alert-record","LogStoreTtl":180,"UsedCapacity":10.3}],"NormalizationLogViews":[{"CategoryName":"Endpoint security","ActivityName":"Host activity","LogViewName":"host_activity","LogStoreName":"host-activity","DetectionRuleReferenceCount":1,"DetectionRuleReferenceProductIds":["sas"],"LogSearchConditions":"[{\"SCHEMA\":\"host-activity\"}]","LogViewExisted":true}],"ColdStorageUsedCapacity":0,"DataStorageUsedCapacityDetail":"{\"purchasedHotStorageCapacity\":1000,\"usedHotStorageCapacity\":41.2,\"usedColdStorageCapacity\":0.0,\"usedHotStorageCapacityDetail\":{\"cn-shanghai\":41.2},\"usedColdStorageCapacityDetail\":{\"cn-shanghai\":0.0}}","DataStorageRegionPermission":"allow","LogServiceDisabled":false,"LogProjectStateChangeAllowed":true,"LogProjectState":"ACTIVE","DeliverySettings":{"PrerequisiteEnabled":true,"CanConfigure":true,"Enabled":true,"Initialized":true,"DaAccountId":"1234567890123456","TargetProject":"aliyun-cloudsiem-data-1234567890123456-cn-shanghai","TargetRegion":"cn-shanghai","ConfigurationVersion":1,"Accounts":[{"AccountId":"1234567890123456","AccountName":"1234567890123456","DaAccount":true,"Authorized":true}],"Types":[{"LogCode":"aegis-log-client","SelectedAccountIds":["1234567890123456"],"AutoIncludeNewAccounts":true,"Executions":[]}]}}
   */
  data?: GetDataStorageResponseBodyData;
  /**
   * @remarks
   * The ID of the request.
   * 
   * @example
   * 81FB0DEA-52C1-55A0-8631-8E1B9A9D****
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      data: 'Data',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      data: GetDataStorageResponseBodyData,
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

