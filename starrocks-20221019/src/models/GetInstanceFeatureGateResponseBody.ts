// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetInstanceFeatureGateResponseBodyDataManagedKvVolumeSets extends $dara.Model {
  /**
   * @remarks
   * The name of the data storage volume in the volume set.
   * 
   * @example
   * example_data_volume
   */
  dataVolume?: string;
  /**
   * @remarks
   * The ID of the reserved volume set.
   * 
   * @example
   * example-volume-set
   */
  setId?: string;
  /**
   * @remarks
   * The name of the write-ahead log storage volume in the volume set.
   * 
   * @example
   * example_wal_volume
   */
  walVolume?: string;
  /**
   * @remarks
   * The name of the compute group associated with the volume set.
   * 
   * @example
   * analytics
   */
  warehouseName?: string;
  static names(): { [key: string]: string } {
    return {
      dataVolume: 'dataVolume',
      setId: 'setId',
      walVolume: 'walVolume',
      warehouseName: 'warehouseName',
    };
  }

  static types(): { [key: string]: any } {
    return {
      dataVolume: 'string',
      setId: 'string',
      walVolume: 'string',
      warehouseName: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetInstanceFeatureGateResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * Specifies whether controlling the restart process from the console is supported.
   * 
   * @example
   * true
   */
  consoleControlRestart?: boolean;
  /**
   * @remarks
   * Specifies whether managing materialized views is supported.
   * 
   * @example
   * true
   */
  enableManageMv?: boolean;
  /**
   * @remarks
   * Specifies whether fully managed security groups are supported.
   * 
   * @example
   * true
   */
  fullManagedSecurityGroup?: boolean;
  /**
   * @remarks
   * Specifies whether mounting DLF meta tokens is supported.
   * 
   * @example
   * true
   */
  mountDlfMetaToken?: boolean;
  /**
   * @remarks
   * The list of added configuration types.
   */
  supportAddConfigTypes?: string[];
  /**
   * @remarks
   * Specifies whether data backup is supported. Valid values:
   * 
   * - **1**: Data backup is supported.
   * - **2**: Data backup is not supported.
   * 
   * @example
   * true
   */
  supportBackup?: boolean;
  /**
   * @remarks
   * Specifies whether instances with free compute resources can be converted to pay-as-you-go instances. A value of true indicates that the conversion is supported. A value of false indicates that the conversion is not supported.
   */
  supportConvertComputeFreeToPostPaid?: boolean;
  /**
   * @remarks
   * Specifies whether creating agents is supported.
   * 
   * @example
   * true
   */
  supportCreateAgent?: boolean;
  /**
   * @remarks
   * Specifies whether creating compute groups of instance types other than standard is supported.
   * 
   * @example
   * true
   */
  supportCreateNonStandardNodeGroup?: boolean;
  /**
   * @remarks
   * Specifies whether elastic ephemeral disks are supported.
   * 
   * @example
   * true
   */
  supportEed?: boolean;
  /**
   * @remarks
   * Specifies whether AI functions are supported.
   * 
   * @example
   * true
   */
  supportEnableAi?: boolean;
  /**
   * @remarks
   * Specifies whether enabling SSL is supported.
   * 
   * @example
   * true
   */
  supportEnableSSL?: boolean;
  /**
   * @remarks
   * Specifies whether fast restart is supported during configuration changes.
   * 
   * @example
   * true
   */
  supportFastModeModifyConfig?: boolean;
  /**
   * @remarks
   * Specifies whether modifying resources by using fast restart is supported.
   * 
   * @example
   * true
   */
  supportFastModeModifyResource?: boolean;
  /**
   * @remarks
   * Specifies whether fast restart is supported.
   * 
   * @example
   * true
   */
  supportFastRestart?: boolean;
  /**
   * @remarks
   * Specifies whether FE gateways are supported.
   * 
   * @example
   * true
   */
  supportFeGateway?: boolean;
  /**
   * @remarks
   * Specifies whether custom domain names are supported.
   * 
   * @example
   * true
   */
  supportHostAlias?: boolean;
  /**
   * @remarks
   * Specifies whether modifying the time zone is supported.
   * 
   * @example
   * true
   */
  supportModifyTimezone?: boolean;
  /**
   * @remarks
   * Specifies whether deploying Observers across multiple zones is supported.
   * 
   * @example
   * true
   */
  supportMultiAZ?: boolean;
  /**
   * @remarks
   * Specifies whether using compute nodes is supported.
   * 
   * @example
   * true
   */
  useComputeNode?: boolean;
  /**
   * @remarks
   * The reason code for why KV compute groups cannot be created. This parameter is empty if KV compute groups are supported.
   * 
   * @example
   * UNSUPPORTED_VERSION
   */
  kvComputeGroupUnavailableReason?: string;
  /**
   * @remarks
   * The list of reserved managed KV volume sets. This list is not returned in the current version.
   */
  managedKvVolumeSets?: GetInstanceFeatureGateResponseBodyDataManagedKvVolumeSets[];
  /**
   * @remarks
   * The reason code for why multimodal compute groups cannot be created. This parameter is empty if multimodal compute groups are supported.
   * 
   * @example
   * UNSUPPORTED_VERSION
   */
  multimodalComputeGroupUnavailableReason?: string;
  /**
   * @remarks
   * Specifies whether Compaction Service is supported.
   */
  supportCompactionService?: boolean;
  /**
   * @remarks
   * Specifies whether the Compaction Service whitelist feature is supported.
   * 
   * @example
   * true
   */
  supportCompactionServiceWhiteList?: boolean;
  /**
   * @remarks
   * Specifies whether the current instance supports creating KV compute groups.
   * 
   * @example
   * false
   */
  supportKvComputeGroup?: boolean;
  /**
   * @remarks
   * Specifies whether load-based auto scaling rules are supported.
   */
  supportLoadBasedAutoScaling?: boolean;
  /**
   * @remarks
   * Specifies whether the current instance supports creating multimodal compute groups.
   * 
   * @example
   * false
   */
  supportMultimodalComputeGroup?: boolean;
  /**
   * @remarks
   * Specifies whether the software version of the current instance supports configuring separate data disks and write-ahead log disks for KV compute groups.
   * 
   * @example
   * true
   */
  supportSplitKvDisks?: boolean;
  /**
   * @remarks
   * The types of compute groups that can be created in the current DPI engine version.
   */
  supportedWarehouseTypes?: string[];
  static names(): { [key: string]: string } {
    return {
      consoleControlRestart: 'ConsoleControlRestart',
      enableManageMv: 'EnableManageMv',
      fullManagedSecurityGroup: 'FullManagedSecurityGroup',
      mountDlfMetaToken: 'MountDlfMetaToken',
      supportAddConfigTypes: 'SupportAddConfigTypes',
      supportBackup: 'SupportBackup',
      supportConvertComputeFreeToPostPaid: 'SupportConvertComputeFreeToPostPaid',
      supportCreateAgent: 'SupportCreateAgent',
      supportCreateNonStandardNodeGroup: 'SupportCreateNonStandardNodeGroup',
      supportEed: 'SupportEed',
      supportEnableAi: 'SupportEnableAi',
      supportEnableSSL: 'SupportEnableSSL',
      supportFastModeModifyConfig: 'SupportFastModeModifyConfig',
      supportFastModeModifyResource: 'SupportFastModeModifyResource',
      supportFastRestart: 'SupportFastRestart',
      supportFeGateway: 'SupportFeGateway',
      supportHostAlias: 'SupportHostAlias',
      supportModifyTimezone: 'SupportModifyTimezone',
      supportMultiAZ: 'SupportMultiAZ',
      useComputeNode: 'UseComputeNode',
      kvComputeGroupUnavailableReason: 'kvComputeGroupUnavailableReason',
      managedKvVolumeSets: 'managedKvVolumeSets',
      multimodalComputeGroupUnavailableReason: 'multimodalComputeGroupUnavailableReason',
      supportCompactionService: 'supportCompactionService',
      supportCompactionServiceWhiteList: 'supportCompactionServiceWhiteList',
      supportKvComputeGroup: 'supportKvComputeGroup',
      supportLoadBasedAutoScaling: 'supportLoadBasedAutoScaling',
      supportMultimodalComputeGroup: 'supportMultimodalComputeGroup',
      supportSplitKvDisks: 'supportSplitKvDisks',
      supportedWarehouseTypes: 'supportedWarehouseTypes',
    };
  }

  static types(): { [key: string]: any } {
    return {
      consoleControlRestart: 'boolean',
      enableManageMv: 'boolean',
      fullManagedSecurityGroup: 'boolean',
      mountDlfMetaToken: 'boolean',
      supportAddConfigTypes: { 'type': 'array', 'itemType': 'string' },
      supportBackup: 'boolean',
      supportConvertComputeFreeToPostPaid: 'boolean',
      supportCreateAgent: 'boolean',
      supportCreateNonStandardNodeGroup: 'boolean',
      supportEed: 'boolean',
      supportEnableAi: 'boolean',
      supportEnableSSL: 'boolean',
      supportFastModeModifyConfig: 'boolean',
      supportFastModeModifyResource: 'boolean',
      supportFastRestart: 'boolean',
      supportFeGateway: 'boolean',
      supportHostAlias: 'boolean',
      supportModifyTimezone: 'boolean',
      supportMultiAZ: 'boolean',
      useComputeNode: 'boolean',
      kvComputeGroupUnavailableReason: 'string',
      managedKvVolumeSets: { 'type': 'array', 'itemType': GetInstanceFeatureGateResponseBodyDataManagedKvVolumeSets },
      multimodalComputeGroupUnavailableReason: 'string',
      supportCompactionService: 'boolean',
      supportCompactionServiceWhiteList: 'boolean',
      supportKvComputeGroup: 'boolean',
      supportLoadBasedAutoScaling: 'boolean',
      supportMultimodalComputeGroup: 'boolean',
      supportSplitKvDisks: 'boolean',
      supportedWarehouseTypes: { 'type': 'array', 'itemType': 'string' },
    };
  }

  validate() {
    if(Array.isArray(this.supportAddConfigTypes)) {
      $dara.Model.validateArray(this.supportAddConfigTypes);
    }
    if(Array.isArray(this.managedKvVolumeSets)) {
      $dara.Model.validateArray(this.managedKvVolumeSets);
    }
    if(Array.isArray(this.supportedWarehouseTypes)) {
      $dara.Model.validateArray(this.supportedWarehouseTypes);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetInstanceFeatureGateResponseBody extends $dara.Model {
  /**
   * @remarks
   * AccessDeniedDetail
   * 
   * @example
   * {     "PolicyType": "AccountLevelIdentityBasedPolicy",     "AuthPrincipalOwnerId": "xxx",     "EncodedDiagnosticMessage": "xxx",     "AuthPrincipalType": "xxx",     "AuthPrincipalDisplayName": "xxx",     "NoPermissionType": "ImplicitDeny",     "AuthAction": "sr:xxx"   }
   */
  accessDeniedDetail?: string;
  /**
   * @remarks
   * The returned data.
   */
  data?: GetInstanceFeatureGateResponseBodyData;
  /**
   * @remarks
   * The error code.
   * 
   * @example
   * InvalidParams
   */
  errCode?: string;
  /**
   * @remarks
   * The error message.
   * 
   * @example
   * Invalid params: [instance not exists].
   */
  errMessage?: string;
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
   * The request ID.
   * 
   * @example
   * B67D142D-D54E-184F-A306-22BDC01B2XXX
   */
  requestId?: string;
  /**
   * @remarks
   * Indicates whether the request is successful.
   * 
   * @example
   * false
   */
  success?: boolean;
  /**
   * @remarks
   * The total number of instances.
   * 
   * @example
   * 100
   */
  total?: number;
  static names(): { [key: string]: string } {
    return {
      accessDeniedDetail: 'AccessDeniedDetail',
      data: 'Data',
      errCode: 'ErrCode',
      errMessage: 'ErrMessage',
      httpStatusCode: 'HttpStatusCode',
      requestId: 'RequestId',
      success: 'Success',
      total: 'Total',
    };
  }

  static types(): { [key: string]: any } {
    return {
      accessDeniedDetail: 'string',
      data: GetInstanceFeatureGateResponseBodyData,
      errCode: 'string',
      errMessage: 'string',
      httpStatusCode: 'number',
      requestId: 'string',
      success: 'boolean',
      total: 'number',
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

