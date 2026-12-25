// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeDifyAttributeResponseBodyRoot extends $dara.Model {
  /**
   * @example
   * DIFY
   */
  appType?: string;
  /**
   * @example
   * 92748163-af62-4ca4-ad85-1****
   */
  appUuid?: string;
  /**
   * @example
   * vsw-abcdefg123
   */
  backupVSwitchId?: string;
  /**
   * @example
   * ABCD
   */
  billingInstanceId?: string;
  /**
   * @example
   * PREPAY
   */
  chargeType?: string;
  /**
   * @example
   * Host
   */
  dbManageType?: string;
  /**
   * @example
   * 3212
   */
  dbResourceId?: number;
  /**
   * @example
   * dbAlias
   */
  dbResourceName?: string;
  /**
   * @example
   * PostgreSQL
   */
  dbResourceSpec?: string;
  /**
   * @example
   * abc1-def2-ghi3-jkl4
   */
  difyInstanceId?: string;
  /**
   * @example
   * This is dify instance
   */
  difyInstanceName?: string;
  /**
   * @example
   * Community
   */
  edition?: string;
  /**
   * @example
   * 20251201
   */
  expireTime?: number;
  /**
   * @example
   * 3213
   */
  kvStoreResourceId?: number;
  /**
   * @example
   * kvAlias
   */
  kvStoreResourceName?: string;
  /**
   * @example
   * REDIS
   */
  kvStoreResourceSpec?: string;
  /**
   * @example
   * 1.13.x
   */
  majorVersion?: string;
  /**
   * @example
   * cn-chengdu
   */
  regionId?: string;
  /**
   * @example
   * 1
   */
  replicas?: string;
  /**
   * @example
   * 12CU
   */
  resourceQuota?: string;
  /**
   * @example
   * sg-abcdefg123
   */
  securityGroupId?: string;
  /**
   * @example
   * DEPLOYED
   */
  status?: string;
  /**
   * @example
   * ESSD
   */
  storageType?: string;
  /**
   * @example
   * vsw-abcdefg123
   */
  vSwitchId?: string;
  /**
   * @example
   * 3214
   */
  vectordbResourceId?: number;
  /**
   * @example
   * vectorAlias
   */
  vectordbResourceName?: string;
  /**
   * @example
   * ADB-PG
   */
  vectordbResourceSpec?: string;
  /**
   * @example
   * vpc-abcdefg123
   */
  vpcId?: string;
  /**
   * @example
   * 123456789
   */
  workspaceId?: string;
  /**
   * @example
   * cn-beijing-h
   */
  zoneId?: string;
  static names(): { [key: string]: string } {
    return {
      appType: 'AppType',
      appUuid: 'AppUuid',
      backupVSwitchId: 'BackupVSwitchId',
      billingInstanceId: 'BillingInstanceId',
      chargeType: 'ChargeType',
      dbManageType: 'DbManageType',
      dbResourceId: 'DbResourceId',
      dbResourceName: 'DbResourceName',
      dbResourceSpec: 'DbResourceSpec',
      difyInstanceId: 'DifyInstanceId',
      difyInstanceName: 'DifyInstanceName',
      edition: 'Edition',
      expireTime: 'ExpireTime',
      kvStoreResourceId: 'KvStoreResourceId',
      kvStoreResourceName: 'KvStoreResourceName',
      kvStoreResourceSpec: 'KvStoreResourceSpec',
      majorVersion: 'MajorVersion',
      regionId: 'RegionId',
      replicas: 'Replicas',
      resourceQuota: 'ResourceQuota',
      securityGroupId: 'SecurityGroupId',
      status: 'Status',
      storageType: 'StorageType',
      vSwitchId: 'VSwitchId',
      vectordbResourceId: 'VectordbResourceId',
      vectordbResourceName: 'VectordbResourceName',
      vectordbResourceSpec: 'VectordbResourceSpec',
      vpcId: 'VpcId',
      workspaceId: 'WorkspaceId',
      zoneId: 'ZoneId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      appType: 'string',
      appUuid: 'string',
      backupVSwitchId: 'string',
      billingInstanceId: 'string',
      chargeType: 'string',
      dbManageType: 'string',
      dbResourceId: 'number',
      dbResourceName: 'string',
      dbResourceSpec: 'string',
      difyInstanceId: 'string',
      difyInstanceName: 'string',
      edition: 'string',
      expireTime: 'number',
      kvStoreResourceId: 'number',
      kvStoreResourceName: 'string',
      kvStoreResourceSpec: 'string',
      majorVersion: 'string',
      regionId: 'string',
      replicas: 'string',
      resourceQuota: 'string',
      securityGroupId: 'string',
      status: 'string',
      storageType: 'string',
      vSwitchId: 'string',
      vectordbResourceId: 'number',
      vectordbResourceName: 'string',
      vectordbResourceSpec: 'string',
      vpcId: 'string',
      workspaceId: 'string',
      zoneId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeDifyAttributeResponseBodyTags extends $dara.Model {
  /**
   * @example
   * Key
   */
  tagKey?: string;
  /**
   * @example
   * Value
   */
  tagValue?: string;
  static names(): { [key: string]: string } {
    return {
      tagKey: 'TagKey',
      tagValue: 'TagValue',
    };
  }

  static types(): { [key: string]: any } {
    return {
      tagKey: 'string',
      tagValue: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeDifyAttributeResponseBody extends $dara.Model {
  /**
   * @example
   * 200
   */
  code?: string;
  /**
   * @example
   * UnknownError
   */
  errorCode?: string;
  /**
   * @example
   * 200
   */
  httpStatusCode?: number;
  /**
   * @example
   * UnknownError
   */
  message?: string;
  /**
   * @example
   * 427688B8-ADFB-4C4E-9D45-EF5C1FD6E23D
   */
  requestId?: string;
  root?: DescribeDifyAttributeResponseBodyRoot;
  /**
   * @example
   * true
   */
  success?: boolean;
  tags?: DescribeDifyAttributeResponseBodyTags[];
  static names(): { [key: string]: string } {
    return {
      code: 'Code',
      errorCode: 'ErrorCode',
      httpStatusCode: 'HttpStatusCode',
      message: 'Message',
      requestId: 'RequestId',
      root: 'Root',
      success: 'Success',
      tags: 'Tags',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'string',
      errorCode: 'string',
      httpStatusCode: 'number',
      message: 'string',
      requestId: 'string',
      root: DescribeDifyAttributeResponseBodyRoot,
      success: 'boolean',
      tags: { 'type': 'array', 'itemType': DescribeDifyAttributeResponseBodyTags },
    };
  }

  validate() {
    if(this.root && typeof (this.root as any).validate === 'function') {
      (this.root as any).validate();
    }
    if(Array.isArray(this.tags)) {
      $dara.Model.validateArray(this.tags);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

