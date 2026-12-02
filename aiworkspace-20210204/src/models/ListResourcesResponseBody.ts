// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListResourcesResponseBodyResourcesEncryption extends $dara.Model {
  /**
   * @remarks
   * The encryption algorithm.
   * 
   * @example
   * AESCTR
   */
  algorithm?: string;
  /**
   * @remarks
   * Indicates whether encryption is enabled.
   * 
   * @example
   * false
   */
  enabled?: boolean;
  /**
   * @remarks
   * The encryption master key.
   * 
   * @example
   * DEFAULT
   */
  key?: string;
  static names(): { [key: string]: string } {
    return {
      algorithm: 'Algorithm',
      enabled: 'Enabled',
      key: 'Key',
    };
  }

  static types(): { [key: string]: any } {
    return {
      algorithm: 'string',
      enabled: 'boolean',
      key: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListResourcesResponseBodyResourcesExecutor extends $dara.Model {
  /**
   * @remarks
   * **[Deprecated]** This field is invalid and has been deprecated.
   * 
   * @example
   * 110973******7793
   */
  ownerId?: string;
  static names(): { [key: string]: string } {
    return {
      ownerId: 'OwnerId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      ownerId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListResourcesResponseBodyResourcesLabels extends $dara.Model {
  /**
   * @remarks
   * The key of the label.
   * 
   * @example
   * system.supported.dsw
   */
  key?: string;
  /**
   * @remarks
   * The value of the label.
   * 
   * @example
   * true
   */
  value?: string;
  static names(): { [key: string]: string } {
    return {
      key: 'Key',
      value: 'Value',
    };
  }

  static types(): { [key: string]: any } {
    return {
      key: 'string',
      value: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListResourcesResponseBodyResourcesQuotasSpecs extends $dara.Model {
  /**
   * @remarks
   * The specification name.
   * 
   * @example
   * cu
   */
  name?: string;
  /**
   * @remarks
   * The specification description.
   * 
   * @example
   * 11500
   */
  value?: string;
  static names(): { [key: string]: string } {
    return {
      name: 'Name',
      value: 'Value',
    };
  }

  static types(): { [key: string]: any } {
    return {
      name: 'string',
      value: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListResourcesResponseBodyResourcesQuotas extends $dara.Model {
  /**
   * @remarks
   * The card type. Valid values:
   * - CPU
   * - GPU
   * 
   * @example
   * CPU
   */
  cardType?: string;
  /**
   * @remarks
   * The alias of the resource quota.
   * 
   * @example
   * Default pay-as-you-go quota
   */
  displayName?: string;
  /**
   * @remarks
   * The resource quota ID.
   * 
   * @example
   * 123
   */
  id?: string;
  /**
   * @remarks
   * The billing mode. Valid values:
   * - isolate: subscription
   * - share: pay-as-you-go
   * 
   * @example
   * isolate
   */
  mode?: string;
  /**
   * @remarks
   * The quota name.
   * 
   * @example
   * QuotaName
   */
  name?: string;
  /**
   * @remarks
   * The product name. Valid values:
   * - PAI_isolate: subscription resource group for PAI (PAI CPU)
   * - PAI_share: pay-as-you-go resource group for PAI (PAI GPU)
   * - MaxCompute_share: pay-as-you-go resource group for MaxCompute
   * - MaxCompute_isolate: subscription resource group for MaxCompute
   * - DataWorks_isolate: subscription resource group for DataWorks
   * - DataWorks_share: pay-as-you-go resource group for DataWorks
   * - DLC_share: pay-as-you-go resource group for DLC
   * 
   * @example
   * MaxCompute_isolate
   */
  productCode?: string;
  /**
   * @remarks
   * The resource quota type. Valid values:
   * - PAI
   * - MaxCompute
   * - DLC
   * 
   * @example
   * MaxCompute
   */
  quotaType?: string;
  /**
   * @remarks
   * The list of specification descriptions.
   * 
   * @example
   * {\"cu\":\"11500\",\"minCu\":\"2300\",\"parentId\":\"0\"}
   */
  specs?: ListResourcesResponseBodyResourcesQuotasSpecs[];
  static names(): { [key: string]: string } {
    return {
      cardType: 'CardType',
      displayName: 'DisplayName',
      id: 'Id',
      mode: 'Mode',
      name: 'Name',
      productCode: 'ProductCode',
      quotaType: 'QuotaType',
      specs: 'Specs',
    };
  }

  static types(): { [key: string]: any } {
    return {
      cardType: 'string',
      displayName: 'string',
      id: 'string',
      mode: 'string',
      name: 'string',
      productCode: 'string',
      quotaType: 'string',
      specs: { 'type': 'array', 'itemType': ListResourcesResponseBodyResourcesQuotasSpecs },
    };
  }

  validate() {
    if(Array.isArray(this.specs)) {
      $dara.Model.validateArray(this.specs);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListResourcesResponseBodyResources extends $dara.Model {
  /**
   * @remarks
   * The encryption information. This field is valid only for MaxCompute resources.
   */
  encryption?: ListResourcesResponseBodyResourcesEncryption;
  /**
   * @remarks
   * The environment type. Valid values:
   * - dev: development environment
   * - prod: production environment
   * 
   * @example
   * prod
   */
  envType?: string;
  /**
   * @remarks
   * **[Deprecated]** This field is invalid and has been deprecated.
   */
  executor?: ListResourcesResponseBodyResourcesExecutor;
  /**
   * @remarks
   * The creation time in UTC. The time format is ISO 8601.
   * 
   * @example
   * 2021-01-21T17:12:35.232Z
   */
  gmtCreateTime?: string;
  /**
   * @remarks
   * The resource group name, which is unique within the Alibaba Cloud account.
   * 
   * @example
   * groupName
   */
  groupName?: string;
  /**
   * @remarks
   * The resource ID.
   * 
   * @example
   * 123
   */
  id?: string;
  /**
   * @remarks
   * Indicates whether the resource is the default resource. Each resource type has a default resource. Valid values:
   * - true: The resource is the default resource.
   * - false: The resource is not the default resource.
   * 
   * @example
   * true
   */
  isDefault?: boolean;
  /**
   * @remarks
   * The set of labels.
   */
  labels?: ListResourcesResponseBodyResourcesLabels[];
  /**
   * @remarks
   * The resource name.
   * 
   * @example
   * ResourceName
   */
  name?: string;
  /**
   * @remarks
   * **[Deprecated]** This field is deprecated and will be removed. Use the ResourceType field instead.
   * 
   * @example
   * MaxCompute
   */
  productType?: string;
  /**
   * @remarks
   * The quotas.
   */
  quotas?: ListResourcesResponseBodyResourcesQuotas[];
  /**
   * @remarks
   * The resource type. Valid values:
   * - MaxCompute: big data computing EPS resource
   * - ECS: general-purpose compute resource
   * - Lingjun: Lingjun AI computing resource
   * - ACS: ACS compute resource
   * - FLINK: Flink resource
   * - SelfManagedAckPro: ACK Pro unified management cluster resource
   * - SelfManagedAckLingjun: ACK Lingjun unified management cluster resource
   * - SelfManagedASI: ASI unified management cluster resource (third-party cloud)
   * 
   * @example
   * MaxCompute
   */
  resourceType?: string;
  /**
   * @remarks
   * The specification description.
   * 
   * This example applies to MaxCompute.
   * 
   * @example
   * {"Endpoint":"odps.alibaba-inc.com","Project":"mignshi"}
   */
  spec?: { [key: string]: any };
  /**
   * @remarks
   * The ID of the workspace.
   * 
   * @example
   * 123
   */
  workspaceId?: string;
  static names(): { [key: string]: string } {
    return {
      encryption: 'Encryption',
      envType: 'EnvType',
      executor: 'Executor',
      gmtCreateTime: 'GmtCreateTime',
      groupName: 'GroupName',
      id: 'Id',
      isDefault: 'IsDefault',
      labels: 'Labels',
      name: 'Name',
      productType: 'ProductType',
      quotas: 'Quotas',
      resourceType: 'ResourceType',
      spec: 'Spec',
      workspaceId: 'WorkspaceId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      encryption: ListResourcesResponseBodyResourcesEncryption,
      envType: 'string',
      executor: ListResourcesResponseBodyResourcesExecutor,
      gmtCreateTime: 'string',
      groupName: 'string',
      id: 'string',
      isDefault: 'boolean',
      labels: { 'type': 'array', 'itemType': ListResourcesResponseBodyResourcesLabels },
      name: 'string',
      productType: 'string',
      quotas: { 'type': 'array', 'itemType': ListResourcesResponseBodyResourcesQuotas },
      resourceType: 'string',
      spec: { 'type': 'map', 'keyType': 'string', 'valueType': 'any' },
      workspaceId: 'string',
    };
  }

  validate() {
    if(this.encryption && typeof (this.encryption as any).validate === 'function') {
      (this.encryption as any).validate();
    }
    if(this.executor && typeof (this.executor as any).validate === 'function') {
      (this.executor as any).validate();
    }
    if(Array.isArray(this.labels)) {
      $dara.Model.validateArray(this.labels);
    }
    if(Array.isArray(this.quotas)) {
      $dara.Model.validateArray(this.quotas);
    }
    if(this.spec) {
      $dara.Model.validateMap(this.spec);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListResourcesResponseBody extends $dara.Model {
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * 1e195c5116124202371861018d5bde
   */
  requestId?: string;
  /**
   * @remarks
   * The resources.
   */
  resources?: ListResourcesResponseBodyResources[];
  /**
   * @remarks
   * The number of resources that meet the filter conditions.
   * 
   * @example
   * 2
   */
  totalCount?: number;
  static names(): { [key: string]: string } {
    return {
      requestId: 'RequestId',
      resources: 'Resources',
      totalCount: 'TotalCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      requestId: 'string',
      resources: { 'type': 'array', 'itemType': ListResourcesResponseBodyResources },
      totalCount: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.resources)) {
      $dara.Model.validateArray(this.resources);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

