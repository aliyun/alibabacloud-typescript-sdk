// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListDerivedIndexResponseBodyDataDataCatalogDTOS extends $dara.Model {
  /**
   * @remarks
   * The user identifier of the business owner responsible for the business definition.
   * 
   * @example
   * 10002
   */
  bizOwner?: string;
  /**
   * @remarks
   * The display name of the business owner for this record. Use BizOwner to identify the user.
   * 
   * @example
   * Sample user
   */
  bizOwnerName?: string;
  /**
   * @remarks
   * The identifier of the business unit to which the record belongs. It can be used to limit the scope of list queries.
   * 
   * @example
   * 7306990012783552
   */
  bizUnitId?: number;
  /**
   * @remarks
   * The Chinese name of the metric catalog displayed in the console. For the English name, refer to Name.
   * 
   * @example
   * 支付
   */
  cn?: string;
  /**
   * @remarks
   * The user identifier of the data owner responsible for data management.
   * 
   * @example
   * 10003
   */
  dataOwner?: string;
  /**
   * @remarks
   * The display name of the data owner for this record. Use DataOwner to identify the user.
   * 
   * @example
   * Sample user
   */
  dataOwnerName?: string;
  /**
   * @remarks
   * The business meaning or usage instructions of the metric catalog. This field can be empty if not specified.
   * 
   * @example
   * Payment instructions
   */
  des?: string;
  /**
   * @remarks
   * The time when the record was first created. The format is yyyy-MM-dd HH:mm:ss.
   * 
   * @example
   * 2026-12-18 10:00:00
   */
  gmtCreate?: string;
  /**
   * @remarks
   * The time when the record was last updated. The format is yyyy-MM-dd HH:mm:ss.
   * 
   * @example
   * 2026-12-18 10:15:00
   */
  gmtModified?: string;
  /**
   * @remarks
   * The unique identifier of the metric catalog within its scope.
   * 
   * @example
   * 620
   */
  id?: number;
  /**
   * @remarks
   * The user identifier of the user who last modified this record.
   * 
   * @example
   * 10001
   */
  lastModifier?: string;
  /**
   * @remarks
   * The display name of the last modifier for this record. Use LastModifier to identify the user.
   * 
   * @example
   * Sample user
   */
  lastModifierName?: string;
  /**
   * @remarks
   * The English name of the metric catalog. To display the Chinese name, read Cn.
   * 
   * @example
   * payment
   */
  name?: string;
  /**
   * @remarks
   * The user identifier of the O&M owner responsible for daily operations and maintenance.
   * 
   * @example
   * 10004
   */
  opsOwner?: string;
  /**
   * @remarks
   * The display name of the O&M owner for this record. Use OpsOwner to identify the user.
   * 
   * @example
   * Sample user
   */
  opsOwnerName?: string;
  /**
   * @remarks
   * The user identifier of the current owner. This may differ from the creator after personnel changes.
   * 
   * @example
   * 10001
   */
  owner?: string;
  /**
   * @remarks
   * The display name of the owner for this record. Use Owner to identify the user.
   * 
   * @example
   * Sample user
   */
  ownerName?: string;
  /**
   * @remarks
   * The identifier of the tenant to which this record belongs.
   * 
   * @example
   * 10001
   */
  tenantId?: number;
  static names(): { [key: string]: string } {
    return {
      bizOwner: 'BizOwner',
      bizOwnerName: 'BizOwnerName',
      bizUnitId: 'BizUnitId',
      cn: 'Cn',
      dataOwner: 'DataOwner',
      dataOwnerName: 'DataOwnerName',
      des: 'Des',
      gmtCreate: 'GmtCreate',
      gmtModified: 'GmtModified',
      id: 'Id',
      lastModifier: 'LastModifier',
      lastModifierName: 'LastModifierName',
      name: 'Name',
      opsOwner: 'OpsOwner',
      opsOwnerName: 'OpsOwnerName',
      owner: 'Owner',
      ownerName: 'OwnerName',
      tenantId: 'TenantId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      bizOwner: 'string',
      bizOwnerName: 'string',
      bizUnitId: 'number',
      cn: 'string',
      dataOwner: 'string',
      dataOwnerName: 'string',
      des: 'string',
      gmtCreate: 'string',
      gmtModified: 'string',
      id: 'number',
      lastModifier: 'string',
      lastModifierName: 'string',
      name: 'string',
      opsOwner: 'string',
      opsOwnerName: 'string',
      owner: 'string',
      ownerName: 'string',
      tenantId: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListDerivedIndexResponseBodyDataDataDataDomain extends $dara.Model {
  /**
   * @remarks
   * The English abbreviation of the data domain configuration. It can be used to identify the data domain part in the naming.
   * 
   * @example
   * trd
   */
  abbreviation?: string;
  /**
   * @remarks
   * The user identifier of the business owner responsible for the business definition.
   * 
   * @example
   * 10002
   */
  bizOwner?: string;
  /**
   * @remarks
   * The display name of the business owner for this record. Use BizOwner to identify the user.
   * 
   * @example
   * Sample user
   */
  bizOwnerName?: string;
  /**
   * @remarks
   * The identifier of the business unit to which the record belongs. It can be used to limit the scope of list queries.
   * 
   * @example
   * 7306990012783552
   */
  bizUnitId?: number;
  /**
   * @remarks
   * The Chinese name of the data domain displayed in the user interface. For the corresponding English name, see Name.
   * 
   * @example
   * 交易
   */
  cn?: string;
  /**
   * @remarks
   * The user identifier of the data owner responsible for data management.
   * 
   * @example
   * 10003
   */
  dataOwner?: string;
  /**
   * @remarks
   * The display name of the data owner for this record. Use DataOwner to identify the user.
   * 
   * @example
   * Sample user
   */
  dataOwnerName?: string;
  /**
   * @remarks
   * The description of the data domain, which records its business meaning or usage instructions. This field can be left empty.
   * 
   * @example
   * Transaction description
   */
  des?: string;
  /**
   * @remarks
   * The full Chinese path of the data domain, including the names of its parent data domains.
   * 
   * @example
   * 交易/支付
   */
  fullCn?: string;
  /**
   * @remarks
   * The full English path of the data domain, including the names of its parent data domains.
   * 
   * @example
   * trade/payment
   */
  fullName?: string;
  /**
   * @remarks
   * The time when the record was first created. The format is yyyy-MM-dd HH:mm:ss.
   * 
   * @example
   * 2026-12-18 10:00:00
   */
  gmtCreate?: string;
  /**
   * @remarks
   * The time when the record was last updated. The format is yyyy-MM-dd HH:mm:ss.
   * 
   * @example
   * 2026-12-18 10:15:00
   */
  gmtModified?: string;
  /**
   * @remarks
   * The unique identifier of the data domain within its scope.
   * 
   * @example
   * 214510
   */
  id?: number;
  /**
   * @remarks
   * The user identifier of the user who last modified this record.
   * 
   * @example
   * 10001
   */
  lastModifier?: string;
  /**
   * @remarks
   * The display name of the last modifier for this record. Use LastModifier to identify the user.
   * 
   * @example
   * Sample user
   */
  lastModifierName?: string;
  /**
   * @remarks
   * The English name of the data domain. To display the Chinese name, use the Cn field.
   * 
   * @example
   * c21c3ac0a
   */
  name?: string;
  /**
   * @remarks
   * The user identifier of the O&M owner responsible for daily operations and maintenance.
   * 
   * @example
   * 10004
   */
  opsOwner?: string;
  /**
   * @remarks
   * The display name of the O&M owner for this record. Use OpsOwner to identify the user.
   * 
   * @example
   * Sample user
   */
  opsOwnerName?: string;
  /**
   * @remarks
   * The user identifier of the current owner. This may differ from the creator after personnel changes.
   * 
   * @example
   * 10001
   */
  owner?: string;
  /**
   * @remarks
   * The display name of the owner for this record. Use Owner to identify the user.
   * 
   * @example
   * Sample user
   */
  ownerName?: string;
  /**
   * @remarks
   * The ID of the direct parent data domain when building the data domain hierarchy. Top-level data domains may not have a parent.
   * 
   * @example
   * 102
   */
  parentDataDomainId?: number;
  /**
   * @remarks
   * The identifier of the tenant to which this record belongs.
   * 
   * @example
   * 10001
   */
  tenantId?: number;
  static names(): { [key: string]: string } {
    return {
      abbreviation: 'Abbreviation',
      bizOwner: 'BizOwner',
      bizOwnerName: 'BizOwnerName',
      bizUnitId: 'BizUnitId',
      cn: 'Cn',
      dataOwner: 'DataOwner',
      dataOwnerName: 'DataOwnerName',
      des: 'Des',
      fullCn: 'FullCn',
      fullName: 'FullName',
      gmtCreate: 'GmtCreate',
      gmtModified: 'GmtModified',
      id: 'Id',
      lastModifier: 'LastModifier',
      lastModifierName: 'LastModifierName',
      name: 'Name',
      opsOwner: 'OpsOwner',
      opsOwnerName: 'OpsOwnerName',
      owner: 'Owner',
      ownerName: 'OwnerName',
      parentDataDomainId: 'ParentDataDomainId',
      tenantId: 'TenantId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      abbreviation: 'string',
      bizOwner: 'string',
      bizOwnerName: 'string',
      bizUnitId: 'number',
      cn: 'string',
      dataOwner: 'string',
      dataOwnerName: 'string',
      des: 'string',
      fullCn: 'string',
      fullName: 'string',
      gmtCreate: 'string',
      gmtModified: 'string',
      id: 'number',
      lastModifier: 'string',
      lastModifierName: 'string',
      name: 'string',
      opsOwner: 'string',
      opsOwnerName: 'string',
      owner: 'string',
      ownerName: 'string',
      parentDataDomainId: 'number',
      tenantId: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListDerivedIndexResponseBodyDataDataParentAtomicIndexDimPaths extends $dara.Model {
  /**
   * @remarks
   * The display name of the destination dimension for the current statistical path.
   * 
   * @example
   * Buyer dimension
   */
  dimCn?: string;
  /**
   * @remarks
   * The identifier of the dimension table associated with the path. It is used as the ModelId when querying GetDimTable.
   * 
   * @example
   * 223396
   */
  dimId?: number;
  /**
   * @remarks
   * The name of the dimension pointed to by the current statistical path.
   * 
   * @example
   * dim_c21c3ac0an
   */
  dimName?: string;
  /**
   * @remarks
   * The path from the source table to the destination dimension. When creating, use the actual available paths returned by GetDerivedIndexOptions.
   * 
   * @example
   * fct_c21c3ac0af.dim_c21c3ac0an
   */
  path?: string;
  /**
   * @remarks
   * Differentiates each reference when the same dimension is repeatedly referenced within the same granularity. It must be specified in this case. It is usually left empty in other scenarios.
   * 
   * @example
   * buyer
   */
  roleForIndex?: string;
  static names(): { [key: string]: string } {
    return {
      dimCn: 'DimCn',
      dimId: 'DimId',
      dimName: 'DimName',
      path: 'Path',
      roleForIndex: 'RoleForIndex',
    };
  }

  static types(): { [key: string]: any } {
    return {
      dimCn: 'string',
      dimId: 'number',
      dimName: 'string',
      path: 'string',
      roleForIndex: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListDerivedIndexResponseBodyDataDataParentAtomicIndex extends $dara.Model {
  /**
   * @remarks
   * The atomic metric that serves as the calculation basis for the derived metric. You can use this value to query GetAtomicIndex.
   * 
   * @example
   * 223528
   */
  atomicIndexId?: number;
  /**
   * @remarks
   * The business condition associated with the current logic. It is passed as the Id to GetBizCondition when querying business conditions.
   * 
   * @example
   * 223535
   */
  bizConditionId?: number;
  /**
   * @remarks
   * The statistical paths from the current parent metric to each dimension. Roles are required for differentiation only when the same dimension appears multiple times in the granularity.
   */
  dimPaths?: ListDerivedIndexResponseBodyDataDataParentAtomicIndexDimPaths[];
  static names(): { [key: string]: string } {
    return {
      atomicIndexId: 'AtomicIndexId',
      bizConditionId: 'BizConditionId',
      dimPaths: 'DimPaths',
    };
  }

  static types(): { [key: string]: any } {
    return {
      atomicIndexId: 'number',
      bizConditionId: 'number',
      dimPaths: { 'type': 'array', 'itemType': ListDerivedIndexResponseBodyDataDataParentAtomicIndexDimPaths },
    };
  }

  validate() {
    if(Array.isArray(this.dimPaths)) {
      $dara.Model.validateArray(this.dimPaths);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListDerivedIndexResponseBodyDataDataParentAtomicIndexesDimPaths extends $dara.Model {
  /**
   * @remarks
   * The display name of the destination dimension for the current statistical path.
   * 
   * @example
   * Buyer dimension
   */
  dimCn?: string;
  /**
   * @remarks
   * The identifier of the dimension table associated with the path. It is used as the ModelId when querying GetDimTable.
   * 
   * @example
   * 223396
   */
  dimId?: number;
  /**
   * @remarks
   * The name of the dimension pointed to by the current statistical path.
   * 
   * @example
   * dim_c21c3ac0an
   */
  dimName?: string;
  /**
   * @remarks
   * The path from the source table to the destination dimension. When creating, use the actual available paths returned by GetDerivedIndexOptions.
   * 
   * @example
   * fct_c21c3ac0af.dim_c21c3ac0an
   */
  path?: string;
  /**
   * @remarks
   * Differentiates each reference when the same dimension is repeatedly referenced within the same granularity. It must be specified in this case. It is usually left empty in other scenarios.
   * 
   * @example
   * buyer
   */
  roleForIndex?: string;
  static names(): { [key: string]: string } {
    return {
      dimCn: 'DimCn',
      dimId: 'DimId',
      dimName: 'DimName',
      path: 'Path',
      roleForIndex: 'RoleForIndex',
    };
  }

  static types(): { [key: string]: any } {
    return {
      dimCn: 'string',
      dimId: 'number',
      dimName: 'string',
      path: 'string',
      roleForIndex: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListDerivedIndexResponseBodyDataDataParentAtomicIndexes extends $dara.Model {
  /**
   * @remarks
   * The atomic metric that serves as the calculation basis for the derived metric. You can use this value to query GetAtomicIndex.
   * 
   * @example
   * 223528
   */
  atomicIndexId?: number;
  /**
   * @remarks
   * The business condition associated with the current logic. It is passed as the Id to GetBizCondition when querying business conditions.
   * 
   * @example
   * 223535
   */
  bizConditionId?: number;
  /**
   * @remarks
   * The statistical paths from the current parent metric to each dimension. Roles are required for differentiation only when the same dimension appears multiple times in the granularity.
   */
  dimPaths?: ListDerivedIndexResponseBodyDataDataParentAtomicIndexesDimPaths[];
  static names(): { [key: string]: string } {
    return {
      atomicIndexId: 'AtomicIndexId',
      bizConditionId: 'BizConditionId',
      dimPaths: 'DimPaths',
    };
  }

  static types(): { [key: string]: any } {
    return {
      atomicIndexId: 'number',
      bizConditionId: 'number',
      dimPaths: { 'type': 'array', 'itemType': ListDerivedIndexResponseBodyDataDataParentAtomicIndexesDimPaths },
    };
  }

  validate() {
    if(Array.isArray(this.dimPaths)) {
      $dara.Model.validateArray(this.dimPaths);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListDerivedIndexResponseBodyDataDataPartitions extends $dara.Model {
  /**
   * @remarks
   * The identifier of the partition field in the corresponding materialized field or aggregate table attribute.
   * 
   * @example
   * 223398
   */
  attributeId?: number;
  /**
   * @remarks
   * The meaning of the logical partition field for display purposes.
   * 
   * @example
   * Business date
   */
  partitionCn?: string;
  /**
   * @remarks
   * The data type of the partition column in the corresponding physical table.
   * 
   * @example
   * STRING
   */
  partitionColumnDataType?: string;
  /**
   * @remarks
   * The remark of the partition column recorded in the physical table.
   * 
   * @example
   * Statistical date
   */
  partitionColumnDesc?: string;
  /**
   * @remarks
   * The column name used when the logical partition is mapped to the physical table.
   * 
   * @example
   * ds
   */
  partitionColumnName?: string;
  /**
   * @remarks
   * The data type of the logical partition field.
   * 
   * @example
   * STRING
   */
  partitionDataType?: string;
  /**
   * @remarks
   * The format used to generate or parse partition values, such as yyyyMMdd for daily partitions.
   * 
   * @example
   * yyyyMMdd
   */
  partitionFormat?: string;
  /**
   * @remarks
   * The name that identifies the partition in the logical model.
   * 
   * @example
   * ds
   */
  partitionName?: string;
  /**
   * @remarks
   * Applicable only to time partitions. Valid values:
   * - 1: Daily partition.
   * - 2: Hourly partition.
   * - 3: Minute partition.
   * 
   * @example
   * 1
   */
  partitionType?: number;
  /**
   * @remarks
   * This field may be returned for externally registered metrics. Indicates whether the mapped column exists in the corresponding physical table.
   * 
   * @example
   * true
   */
  physicalColumnExist?: boolean;
  static names(): { [key: string]: string } {
    return {
      attributeId: 'AttributeId',
      partitionCn: 'PartitionCn',
      partitionColumnDataType: 'PartitionColumnDataType',
      partitionColumnDesc: 'PartitionColumnDesc',
      partitionColumnName: 'PartitionColumnName',
      partitionDataType: 'PartitionDataType',
      partitionFormat: 'PartitionFormat',
      partitionName: 'PartitionName',
      partitionType: 'PartitionType',
      physicalColumnExist: 'PhysicalColumnExist',
    };
  }

  static types(): { [key: string]: any } {
    return {
      attributeId: 'number',
      partitionCn: 'string',
      partitionColumnDataType: 'string',
      partitionColumnDesc: 'string',
      partitionColumnName: 'string',
      partitionDataType: 'string',
      partitionFormat: 'string',
      partitionName: 'string',
      partitionType: 'number',
      physicalColumnExist: 'boolean',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListDerivedIndexResponseBodyDataDataPathList extends $dara.Model {
  /**
   * @remarks
   * The identifier of the associated atomic metric, which can be passed to the Id parameter of GetAtomicIndex.
   * 
   * @example
   * 223528
   */
  atomIndexId?: number;
  /**
   * @remarks
   * The display name of the business object associated with the path.
   * 
   * @example
   * 客户
   */
  bizObjectCn?: string;
  /**
   * @remarks
   * The English name of the business object associated with the path.
   * 
   * @example
   * customer
   */
  bizObjectName?: string;
  /**
   * @remarks
   * The user identifier of the business owner responsible for the business definition.
   * 
   * @example
   * 10002
   */
  bizOwner?: string;
  /**
   * @remarks
   * The Chinese name used to display the statistical path in the user interface. For the corresponding English name, refer to Name.
   * 
   * @example
   * 支付到客户
   */
  cn?: string;
  /**
   * @remarks
   * The user identifier of the data owner responsible for data management.
   * 
   * @example
   * 10003
   */
  dataOwner?: string;
  /**
   * @remarks
   * The identifier of the derived metric to which the path belongs, which can be used as the Id parameter for GetDerivedIndex.
   * 
   * @example
   * 223556
   */
  derivedIndexId?: number;
  /**
   * @remarks
   * Records the business meaning or usage instructions of the statistical path. This field can be empty if not specified.
   * 
   * @example
   * Payment to customer description
   */
  des?: string;
  /**
   * @remarks
   * The identifier of the associated dimension, which can be used to locate the corresponding dimension table.
   * 
   * @example
   * 223396
   */
  dimensionId?: number;
  /**
   * @remarks
   * The time when the record was first created. The format is yyyy-MM-dd HH:mm:ss.
   * 
   * @example
   * 2026-12-18 10:00:00
   */
  gmtCreate?: string;
  /**
   * @remarks
   * The time when the record was last updated. The format is yyyy-MM-dd HH:mm:ss.
   * 
   * @example
   * 2026-12-18 10:15:00
   */
  gmtModified?: string;
  /**
   * @remarks
   * The unique identifier of the statistical path within its scope.
   * 
   * @example
   * 621
   */
  id?: number;
  /**
   * @remarks
   * The user identifier of the user who last modified this record.
   * 
   * @example
   * 10001
   */
  lastModifier?: string;
  /**
   * @remarks
   * The name of the current statistical path, including the source and the traversed dimensions.
   * 
   * @example
   * fct_c21c3ac0af.dim_c21c3ac0an
   */
  name?: string;
  /**
   * @remarks
   * The user identifier of the O&M owner responsible for daily operations and maintenance.
   * 
   * @example
   * 10004
   */
  opsOwner?: string;
  /**
   * @remarks
   * The user identifier of the current owner. This may differ from the creator after personnel changes.
   * 
   * @example
   * 10001
   */
  owner?: string;
  /**
   * @remarks
   * The Chinese name used to display the business role played by the dimension in the path.
   * 
   * @example
   * 买家
   */
  roleCn?: string;
  /**
   * @remarks
   * Identifies the purpose of the dimension in this relationship, such as buyer or seller.
   * 
   * @example
   * buyer
   */
  roleName?: string;
  /**
   * @remarks
   * The development status. Valid values:
   * - 0: Draft.
   * - 1: Submitting.
   * - 2: Submitted.
   * - 100: Developing.
   * A metric submitted in the development environment must still be published separately to the production environment.
   * 
   * @example
   * 2
   */
  status?: number;
  /**
   * @remarks
   * The identifier of the tenant to which this record belongs.
   * 
   * @example
   * 10001
   */
  tenantId?: number;
  static names(): { [key: string]: string } {
    return {
      atomIndexId: 'AtomIndexId',
      bizObjectCn: 'BizObjectCn',
      bizObjectName: 'BizObjectName',
      bizOwner: 'BizOwner',
      cn: 'Cn',
      dataOwner: 'DataOwner',
      derivedIndexId: 'DerivedIndexId',
      des: 'Des',
      dimensionId: 'DimensionId',
      gmtCreate: 'GmtCreate',
      gmtModified: 'GmtModified',
      id: 'Id',
      lastModifier: 'LastModifier',
      name: 'Name',
      opsOwner: 'OpsOwner',
      owner: 'Owner',
      roleCn: 'RoleCn',
      roleName: 'RoleName',
      status: 'Status',
      tenantId: 'TenantId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      atomIndexId: 'number',
      bizObjectCn: 'string',
      bizObjectName: 'string',
      bizOwner: 'string',
      cn: 'string',
      dataOwner: 'string',
      derivedIndexId: 'number',
      des: 'string',
      dimensionId: 'number',
      gmtCreate: 'string',
      gmtModified: 'string',
      id: 'number',
      lastModifier: 'string',
      name: 'string',
      opsOwner: 'string',
      owner: 'string',
      roleCn: 'string',
      roleName: 'string',
      status: 'number',
      tenantId: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListDerivedIndexResponseBodyDataDataProject extends $dara.Model {
  /**
   * @remarks
   * The user identifier of the business owner responsible for the business definition.
   * 
   * @example
   * 10002
   */
  bizOwner?: string;
  /**
   * @remarks
   * The display name of the business owner for this record. Use BizOwner to identify the user.
   * 
   * @example
   * Sample user
   */
  bizOwnerName?: string;
  /**
   * @remarks
   * The Chinese name of the business unit, which is used for display purposes. Use BizUnitId for queries.
   * 
   * @example
   * 交易
   */
  bizUnitCn?: string;
  /**
   * @remarks
   * The identifier of the business unit to which the record belongs. It can be used to limit the scope of list queries.
   * 
   * @example
   * 7306990012783552
   */
  bizUnitId?: number;
  /**
   * @remarks
   * The English name of the business unit to which the object belongs. This may differ from the project name.
   * 
   * @example
   * trade
   */
  bizUnitName?: string;
  /**
   * @remarks
   * The Chinese name of the project, which is used for display in the console. For the English name, see Name.
   * 
   * @example
   * 开发项目
   */
  cn?: string;
  /**
   * @remarks
   * The user identifier of the data owner responsible for data management.
   * 
   * @example
   * 10003
   */
  dataOwner?: string;
  /**
   * @remarks
   * The display name of the data owner for this record. Use DataOwner to identify the user.
   * 
   * @example
   * Sample user
   */
  dataOwnerName?: string;
  /**
   * @remarks
   * The ID of the data source used by the project.
   * 
   * @example
   * 3010
   */
  dataSourceId?: number;
  /**
   * @remarks
   * The name of the data source associated with the project.
   * 
   * @example
   * odps_dev
   */
  dataSourceName?: string;
  /**
   * @remarks
   * The description of the project, which records the business meaning or usage instructions. This field can be empty if not specified.
   * 
   * @example
   * Development project description
   */
  des?: string;
  /**
   * @remarks
   * The project environment. A value of DEV indicates a development environment, and a value of PROD indicates a production environment or a basic project.
   * 
   * @example
   * DEV
   */
  env?: string;
  /**
   * @remarks
   * The time when the record was first created. The format is yyyy-MM-dd HH:mm:ss.
   * 
   * @example
   * 2026-12-18 10:00:00
   */
  gmtCreate?: string;
  /**
   * @remarks
   * The time when the record was last updated. The format is yyyy-MM-dd HH:mm:ss.
   * 
   * @example
   * 2026-12-18 10:15:00
   */
  gmtModified?: string;
  /**
   * @remarks
   * The ID of the project to which the derived metric belongs. Pass this value to ProjectId when you call GetDerivedIndex.
   * 
   * @example
   * 7308813864180736
   */
  id?: number;
  /**
   * @remarks
   * Specifies whether the current project uses the shared computing project configuration.
   * 
   * @example
   * false
   */
  isShareComputerProject?: boolean;
  /**
   * @remarks
   * The user identifier of the user who last modified this record.
   * 
   * @example
   * 10001
   */
  lastModifier?: string;
  /**
   * @remarks
   * The display name of the last modifier for this record. Use LastModifier to identify the user.
   * 
   * @example
   * Sample user
   */
  lastModifierName?: string;
  /**
   * @remarks
   * The project mode. A value of BASIC indicates a basic project, and a value of DEV_PROD indicates a project with isolated development and production environments.
   * 
   * @example
   * DEV_PROD
   */
  modeEnum?: string;
  /**
   * @remarks
   * The English name of the project. To display the Chinese name, read the Cn field.
   * 
   * @example
   * odps_project_dev
   */
  name?: string;
  /**
   * @remarks
   * The namespace tag used to distinguish the namespace used by the project.
   * 
   * @example
   * dev
   */
  nameSpaceTag?: string;
  /**
   * @remarks
   * The user identifier of the O&M owner responsible for daily operations and maintenance.
   * 
   * @example
   * 10004
   */
  opsOwner?: string;
  /**
   * @remarks
   * The display name of the O&M owner for this record. Use OpsOwner to identify the user.
   * 
   * @example
   * Sample user
   */
  opsOwnerName?: string;
  /**
   * @remarks
   * The user identifier of the current owner. This may differ from the creator after personnel changes.
   * 
   * @example
   * 10001
   */
  owner?: string;
  /**
   * @remarks
   * The display name of the owner for this record. Use Owner to identify the user.
   * 
   * @example
   * Sample user
   */
  ownerName?: string;
  /**
   * @remarks
   * The identifier of the tenant to which this record belongs.
   * 
   * @example
   * 10001
   */
  tenantId?: number;
  static names(): { [key: string]: string } {
    return {
      bizOwner: 'BizOwner',
      bizOwnerName: 'BizOwnerName',
      bizUnitCn: 'BizUnitCn',
      bizUnitId: 'BizUnitId',
      bizUnitName: 'BizUnitName',
      cn: 'Cn',
      dataOwner: 'DataOwner',
      dataOwnerName: 'DataOwnerName',
      dataSourceId: 'DataSourceId',
      dataSourceName: 'DataSourceName',
      des: 'Des',
      env: 'Env',
      gmtCreate: 'GmtCreate',
      gmtModified: 'GmtModified',
      id: 'Id',
      isShareComputerProject: 'IsShareComputerProject',
      lastModifier: 'LastModifier',
      lastModifierName: 'LastModifierName',
      modeEnum: 'ModeEnum',
      name: 'Name',
      nameSpaceTag: 'NameSpaceTag',
      opsOwner: 'OpsOwner',
      opsOwnerName: 'OpsOwnerName',
      owner: 'Owner',
      ownerName: 'OwnerName',
      tenantId: 'TenantId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      bizOwner: 'string',
      bizOwnerName: 'string',
      bizUnitCn: 'string',
      bizUnitId: 'number',
      bizUnitName: 'string',
      cn: 'string',
      dataOwner: 'string',
      dataOwnerName: 'string',
      dataSourceId: 'number',
      dataSourceName: 'string',
      des: 'string',
      env: 'string',
      gmtCreate: 'string',
      gmtModified: 'string',
      id: 'number',
      isShareComputerProject: 'boolean',
      lastModifier: 'string',
      lastModifierName: 'string',
      modeEnum: 'string',
      name: 'string',
      nameSpaceTag: 'string',
      opsOwner: 'string',
      opsOwnerName: 'string',
      owner: 'string',
      ownerName: 'string',
      tenantId: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListDerivedIndexResponseBodyDataDataStatPeriod extends $dara.Model {
  /**
   * @remarks
   * The abbreviation used to identify the statistical window, such as 1d for the last day. Use the period ID for filtering.
   * 
   * @example
   * 1d
   */
  abbreviation?: string;
  /**
   * @remarks
   * The user identifier of the business owner responsible for the business definition.
   * 
   * @example
   * 10002
   */
  bizOwner?: string;
  /**
   * @remarks
   * The display name of the business owner for this record. Use BizOwner to identify the user.
   * 
   * @example
   * Sample user
   */
  bizOwnerName?: string;
  /**
   * @remarks
   * The Chinese name of the statistical period, which is used for display in the console. For the English name, see Name.
   * 
   * @example
   * 最近1天
   */
  cn?: string;
  /**
   * @remarks
   * The user identifier of the data owner responsible for data management.
   * 
   * @example
   * 10003
   */
  dataOwner?: string;
  /**
   * @remarks
   * The display name of the data owner for this record. Use DataOwner to identify the user.
   * 
   * @example
   * Sample user
   */
  dataOwnerName?: string;
  /**
   * @remarks
   * The business meaning or usage instructions of the statistical period. This field can be empty if not specified.
   * 
   * @example
   * Description of the last 1 day
   */
  des?: string;
  /**
   * @remarks
   * The end time of the specified time range, in the yyyy-MM-dd HH:mm:ss format. To use an expression, see PeriodEnd.
   * 
   * @example
   * 2026-12-18 23:59:59
   */
  endTime?: string;
  /**
   * @remarks
   * The time when the record was first created. The format is yyyy-MM-dd HH:mm:ss.
   * 
   * @example
   * 2026-12-18 10:00:00
   */
  gmtCreate?: string;
  /**
   * @remarks
   * The time when the record was last updated. The format is yyyy-MM-dd HH:mm:ss.
   * 
   * @example
   * 2026-12-18 10:15:00
   */
  gmtModified?: string;
  /**
   * @remarks
   * The identifier of the statistical period. When you filter by statistical period, convert this value to a string and add it to the StatPeriod array.
   * 
   * @example
   * 120023
   */
  id?: number;
  /**
   * @remarks
   * The user identifier of the user who last modified this record.
   * 
   * @example
   * 10001
   */
  lastModifier?: string;
  /**
   * @remarks
   * The display name of the last modifier for this record. Use LastModifier to identify the user.
   * 
   * @example
   * Sample user
   */
  lastModifierName?: string;
  /**
   * @remarks
   * Specifies whether a period expression is configured. If the value is true, view the calculation expression of the time window by using PeriodStart and PeriodEnd.
   * 
   * @example
   * true
   */
  logicSwitch?: boolean;
  /**
   * @remarks
   * The English name of the statistical period. To display the Chinese name, read the Cn field.
   * 
   * @example
   * 1d
   */
  name?: string;
  /**
   * @remarks
   * The user identifier of the O&M owner responsible for daily operations and maintenance.
   * 
   * @example
   * 10004
   */
  opsOwner?: string;
  /**
   * @remarks
   * The display name of the O&M owner for this record. Use OpsOwner to identify the user.
   * 
   * @example
   * Sample user
   */
  opsOwnerName?: string;
  /**
   * @remarks
   * The user identifier of the current owner. This may differ from the creator after personnel changes.
   * 
   * @example
   * 10001
   */
  owner?: string;
  /**
   * @remarks
   * The display name of the owner for this record. Use Owner to identify the user.
   * 
   * @example
   * Sample user
   */
  ownerName?: string;
  /**
   * @remarks
   * The end configuration of the statistical window relative to the baseline period. This value is read based on the original period definition.
   * 
   * @example
   * \"${bizdate}\"
   */
  periodEnd?: string;
  /**
   * @remarks
   * The start configuration of the statistical window relative to the baseline period. This value is read based on the original period definition.
   * 
   * @example
   * \"${bizdate}\"
   */
  periodStart?: string;
  /**
   * @remarks
   * The calculation period type. Valid values:
   * - 1: Day.
   * - 2: Hour.
   * - 3: Minute.
   * Select the corresponding calculation logic based on the period.
   * 
   * @example
   * 1
   */
  periodType?: number;
  /**
   * @remarks
   * The start time of the specified time range, in the yyyy-MM-dd HH:mm:ss format. To use an expression, see PeriodStart.
   * 
   * @example
   * 2026-12-18 00:00:00
   */
  startTime?: string;
  /**
   * @remarks
   * The identifier of the tenant to which this record belongs.
   * 
   * @example
   * 10001
   */
  tenantId?: number;
  static names(): { [key: string]: string } {
    return {
      abbreviation: 'Abbreviation',
      bizOwner: 'BizOwner',
      bizOwnerName: 'BizOwnerName',
      cn: 'Cn',
      dataOwner: 'DataOwner',
      dataOwnerName: 'DataOwnerName',
      des: 'Des',
      endTime: 'EndTime',
      gmtCreate: 'GmtCreate',
      gmtModified: 'GmtModified',
      id: 'Id',
      lastModifier: 'LastModifier',
      lastModifierName: 'LastModifierName',
      logicSwitch: 'LogicSwitch',
      name: 'Name',
      opsOwner: 'OpsOwner',
      opsOwnerName: 'OpsOwnerName',
      owner: 'Owner',
      ownerName: 'OwnerName',
      periodEnd: 'PeriodEnd',
      periodStart: 'PeriodStart',
      periodType: 'PeriodType',
      startTime: 'StartTime',
      tenantId: 'TenantId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      abbreviation: 'string',
      bizOwner: 'string',
      bizOwnerName: 'string',
      cn: 'string',
      dataOwner: 'string',
      dataOwnerName: 'string',
      des: 'string',
      endTime: 'string',
      gmtCreate: 'string',
      gmtModified: 'string',
      id: 'number',
      lastModifier: 'string',
      lastModifierName: 'string',
      logicSwitch: 'boolean',
      name: 'string',
      opsOwner: 'string',
      opsOwnerName: 'string',
      owner: 'string',
      ownerName: 'string',
      periodEnd: 'string',
      periodStart: 'string',
      periodType: 'number',
      startTime: 'string',
      tenantId: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListDerivedIndexResponseBodyDataData extends $dara.Model {
  /**
   * @remarks
   * The user identifier of the business owner responsible for the business definition.
   * 
   * @example
   * 10002
   */
  bizOwner?: string;
  /**
   * @remarks
   * The display name of the business owner for this record. Use BizOwner to identify the user.
   * 
   * @example
   * Sample user
   */
  bizOwnerName?: string;
  /**
   * @remarks
   * The catalog information of the metric. When filtering by catalog, convert the Id to a string and populate the DerivedIndexFilterCriteria.IndexCatalog array.
   */
  catalogDTOS?: ListDerivedIndexResponseBodyDataDataCatalogDTOS[];
  /**
   * @remarks
   * The Chinese name of the derived metric displayed in the console. For the English name, refer to Name.
   * 
   * @example
   * 近一天支付笔数
   */
  cn?: string;
  /**
   * @remarks
   * The metric code saved in the business model. This is different from the outer request status code in the response.
   * 
   * @example
   * DPBHKCL04C
   */
  code?: string;
  /**
   * @remarks
   * The compute type. Valid values: 1: Automatic encoding. 2: Expert encoding. 3: External table registration. 4: Dedicated for derived metrics. The registration type may be returned when querying history records.
   * 
   * @example
   * 1
   */
  computeType?: number;
  /**
   * @remarks
   * Indicates whether the metric is materialized. If the value is true, the metric is materialized as a field. To check whether a corresponding version exists in the production environment, refer to HasProd.
   * 
   * @example
   * true
   */
  constructionFlag?: boolean;
  /**
   * @remarks
   * The data domain information, including the current level identifier, name, and parent data domain identifier. It can be used to locate the business ownership.
   */
  dataDomain?: ListDerivedIndexResponseBodyDataDataDataDomain;
  /**
   * @remarks
   * The ID of the data domain to which the item belongs. This is used separately from the business segment ID.
   * 
   * @example
   * 214510
   */
  dataDomainId?: number;
  /**
   * @remarks
   * The user identifier of the data owner responsible for data management.
   * 
   * @example
   * 10003
   */
  dataOwner?: string;
  /**
   * @remarks
   * The display name of the data owner for this record. Use DataOwner to identify the user.
   * 
   * @example
   * Sample user
   */
  dataOwnerName?: string;
  /**
   * @remarks
   * The data type of the calculation result, such as BIGINT, DOUBLE, or STRING. The specific type is determined by the metric definition and the computing engine.
   * 
   * @example
   * BIGINT
   */
  dataType?: string;
  /**
   * @remarks
   * The description of the derived metric, which records its business meaning or usage instructions. This field can be left empty.
   * 
   * @example
   * Description of payment count in the last day
   */
  des?: string;
  /**
   * @remarks
   * The list of dimension IDs included in the statistical granularity. If a dimension appears multiple times, it must be distinguished by its role in the path.
   */
  dimIds?: number[];
  /**
   * @remarks
   * The scheduling frequency. Valid values: 1: Monthly. 2: Weekly. 3: Daily. 4: Hourly. 5: Minutely. The frequency and statistical period are configured separately.
   * 
   * @example
   * 3
   */
  dispatchFrequency?: number;
  /**
   * @remarks
   * The identifier of the associated development task when expert coding is used.
   * 
   * @example
   * 910
   */
  fileId?: string;
  /**
   * @remarks
   * The name of the development task associated with the metric when expert coding is used.
   * 
   * @example
   * payment_daily
   */
  fileName?: string;
  /**
   * @remarks
   * The name of the owner of the associated development task when expert coding is used.
   * 
   * @example
   * Sample user
   */
  fileOwnerName?: string;
  /**
   * @remarks
   * The time when the record was first created. The format is yyyy-MM-dd HH:mm:ss.
   * 
   * @example
   * 2026-12-18 10:00:00
   */
  gmtCreate?: string;
  /**
   * @remarks
   * The time when the record was last updated. The format is yyyy-MM-dd HH:mm:ss.
   * 
   * @example
   * 2026-12-18 10:15:00
   */
  gmtModified?: string;
  /**
   * @remarks
   * The Chinese name of the statistical granularity, which describes the business granularity represented by each aggregated result.
   * 
   * @example
   * 买家
   */
  granularityCn?: string;
  /**
   * @remarks
   * The ID of the statistical granularity, which identifies the dimensions by which the metric is aggregated. When filtering by granularity, convert this value to a string and pass it to the DerivedIndexFilterCriteria.GranularityId array.
   * 
   * @example
   * 223551
   */
  granularityId?: number;
  /**
   * @remarks
   * Indicates whether a production version exists. A value of true indicates that a corresponding record exists in the production environment. This does not necessarily mean that the latest modification has been published.
   * 
   * @example
   * true
   */
  hasProd?: boolean;
  /**
   * @remarks
   * The object ID used to query the details of the derived metric. Pass this value to the Id parameter of GetDerivedIndex.
   * 
   * @example
   * 223556
   */
  id?: number;
  /**
   * @remarks
   * The user identifier of the user who last modified this record.
   * 
   * @example
   * 10001
   */
  lastModifier?: string;
  /**
   * @remarks
   * The display name of the last modifier for this record. Use LastModifier to identify the user.
   * 
   * @example
   * Sample user
   */
  lastModifierName?: string;
  /**
   * @remarks
   * The data retention period, in days.
   * 
   * @example
   * 365
   */
  lifeCycle?: number;
  /**
   * @remarks
   * Derived from the calculation definition of the metric. During automatic coding, it is interpreted in combination with the parent atomic metric, business condition, granularity, and statistical period.
   * 
   * @example
   * SELECT COUNT(rpc_amount) FROM fct_c21c3ac0af
   */
  logic?: string;
  /**
   * @remarks
   * Indicates whether a calculation expression is configured. For automatically coded metrics, the statistical scope can be viewed in combination with the parent atomic metric and path.
   * 
   * @example
   * false
   */
  logicSwitch?: boolean;
  /**
   * @remarks
   * The English name of the derived metric. Read the Cn field to display the Chinese name.
   * 
   * @example
   * c21c3ac0ad
   */
  name?: string;
  /**
   * @remarks
   * Valid values:
   * - 0: Generated based on naming conventions.
   * - 1: Custom name.
   * 
   * @example
   * 0
   */
  namingMethod?: number;
  /**
   * @remarks
   * A value of true indicates that the current change still needs to be published. For dual-environment projects, production publishing must be completed separately after a successful submission.
   * 
   * @example
   * true
   */
  needPublish?: boolean;
  /**
   * @remarks
   * The user identifier of the O&M owner responsible for daily operations and maintenance.
   * 
   * @example
   * 10004
   */
  opsOwner?: string;
  /**
   * @remarks
   * The display name of the O&M owner for this record. Use OpsOwner to identify the user.
   * 
   * @example
   * Sample user
   */
  opsOwnerName?: string;
  /**
   * @remarks
   * The user identifier of the current owner. This may differ from the creator after personnel changes.
   * 
   * @example
   * 10001
   */
  owner?: string;
  /**
   * @remarks
   * The display name of the owner for this record. Use Owner to identify the user.
   * 
   * @example
   * Sample user
   */
  ownerName?: string;
  /**
   * @remarks
   * The parent atomic metric and its associated business conditions and dimension paths. If multiple parent items exist, also check ParentAtomicIndexes.
   */
  parentAtomicIndex?: ListDerivedIndexResponseBodyDataDataParentAtomicIndex;
  /**
   * @remarks
   * Multiple parent atomic metrics and their respective associated business conditions and dimension paths. Read them separately by parent item to avoid mixing business conditions from different sources.
   */
  parentAtomicIndexes?: ListDerivedIndexResponseBodyDataDataParentAtomicIndexes[];
  /**
   * @remarks
   * The logical partitions and their physical column mapping information. You can verify the partition format and whether the corresponding columns exist.
   */
  partitions?: ListDerivedIndexResponseBodyDataDataPartitions[];
  /**
   * @remarks
   * The configured statistical paths and dimension roles used to view how metrics are associated with statistical granularities. Call GetDerivedIndexOptions to retrieve available paths before creation.
   */
  pathList?: ListDerivedIndexResponseBodyDataDataPathList[];
  /**
   * @remarks
   * The calculation period type. Valid values:
   * - 1: Day.
   * - 2: Hour.
   * - 3: Minute.
   * Select the corresponding calculation logic based on the period.
   * 
   * @example
   * 1
   */
  periodType?: number;
  /**
   * @remarks
   * This field may be returned for externally registered metrics. The name of the physical table in the catalog. For the specific table identifier, refer to PhysicalTableGuid.
   * 
   * @example
   * dws_all
   */
  physicalCatalogTableName?: string;
  /**
   * @remarks
   * This field may be returned for externally registered metrics. The data type of the corresponding physical column, which can be used to verify the metric result mapping.
   * 
   * @example
   * BIGINT
   */
  physicalColumnDataType?: string;
  /**
   * @remarks
   * This field may be returned for externally registered metrics. The metadata description of the corresponding physical column.
   * 
   * @example
   * Payment amount in the last day
   */
  physicalColumnDesc?: string;
  /**
   * @remarks
   * This field may be returned for externally registered metrics. Indicates whether the mapped column exists in the corresponding physical table.
   * 
   * @example
   * true
   */
  physicalColumnExist?: boolean;
  /**
   * @remarks
   * This field may be returned for externally registered metrics. The name of the column in the physical table that corresponds to the metric result.
   * 
   * @example
   * pay_amount_1d
   */
  physicalColumnName?: string;
  /**
   * @remarks
   * This field may be returned for externally registered metrics. The metadata description of the associated physical table.
   * 
   * @example
   * Payment summary
   */
  physicalTableDesc?: string;
  /**
   * @remarks
   * This field may be returned for externally registered metrics. Indicates whether the associated physical table exists, which does not mean that the table already contains data.
   * 
   * @example
   * true
   */
  physicalTableExist?: boolean;
  /**
   * @remarks
   * This field may be returned for externally registered metrics. Used to identify the associated physical table in the metadata. The actual format depends on the computing engine.
   * 
   * @example
   * odps_project_dev.dws_all
   */
  physicalTableGuid?: string;
  /**
   * @remarks
   * This field may be returned for externally registered metrics. The data retention period in days for the corresponding physical table.
   * 
   * @example
   * 365
   */
  physicalTableLifeCycle?: number;
  /**
   * @remarks
   * This field may be returned for externally registered metrics. The name of the physical table to which the metric results are written or mapped.
   * 
   * @example
   * dws_all
   */
  physicalTableName?: string;
  /**
   * @remarks
   * This field may be returned for externally registered metrics. The identifier of the scheduling node that produces the physical table. This field can be empty if no associated node exists.
   * 
   * @example
   * 911
   */
  physicalTableNodeId?: string;
  /**
   * @remarks
   * This field may be returned for externally registered metrics. The display name of the current owner of the corresponding physical table.
   * 
   * @example
   * Sample user
   */
  physicalTableOwnerName?: string;
  /**
   * @remarks
   * This field may be returned for externally registered metrics. Indicates the update frequency of the associated physical table.
   * 
   * @example
   * DAY
   */
  physicalTableUpdateFrequency?: string;
  /**
   * @remarks
   * The project to which the derived metric belongs. When querying details, use the Id here as ProjectId and ensure the query environment remains consistent.
   */
  project?: ListDerivedIndexResponseBodyDataDataProject;
  /**
   * @remarks
   * The servitization status. Valid values:
   * - 0: Not servitized.
   * - 1: Servitization succeeded.
   * - 2: Servitization failed.
   * This status is independent of the development submit status.
   * 
   * @example
   * 0
   */
  servitizationStatus?: number;
  /**
   * @remarks
   * The mapping of source metrics referenced for calculation. Read the associated string value by key. This field may be empty if no mapping is recorded.
   */
  sourceMetrics?: { [key: string]: string };
  /**
   * @remarks
   * The statistical period used by the metric, including the period ID, window boundaries, and period type.
   */
  statPeriod?: ListDerivedIndexResponseBodyDataDataStatPeriod;
  /**
   * @remarks
   * The development status. Valid values:
   * - 0: Draft.
   * - 1: Submitting.
   * - 2: Submitted.
   * - 100: Developing.
   * A metric submitted in the development environment must still be published separately to the production environment.
   * 
   * @example
   * 2
   */
  status?: number;
  /**
   * @remarks
   * The identifier of the tenant to which this record belongs.
   * 
   * @example
   * 10001
   */
  tenantId?: number;
  /**
   * @remarks
   * The identifier of the measurement unit configured for the metric. This field may be empty if no unit is configured.
   * 
   * @example
   * 8010
   */
  unitId?: number;
  /**
   * @remarks
   * The display unit used for result values. This field may be empty if no unit is configured.
   * 
   * @example
   * CNY
   */
  unitName?: string;
  /**
   * @remarks
   * The identifier of the aggregate table for the business unit to which the metric belongs. You can verify this value against the table IDs in the aggregate table list of the same business unit.
   * 
   * @example
   * 223553
   */
  unitSummaryId?: number;
  /**
   * @remarks
   * The name of the aggregate logical table for the business unit where the metric resides. You can use this name to identify the associated aggregate table.
   * 
   * @example
   * dws_c21c3ac0aon
   */
  unitSummaryName?: string;
  /**
   * @remarks
   * The default value for the current modeling creation process is 0. For the specific unit, see UnitId and UnitName.
   * 
   * @example
   * 0
   */
  unitType?: number;
  static names(): { [key: string]: string } {
    return {
      bizOwner: 'BizOwner',
      bizOwnerName: 'BizOwnerName',
      catalogDTOS: 'CatalogDTOS',
      cn: 'Cn',
      code: 'Code',
      computeType: 'ComputeType',
      constructionFlag: 'ConstructionFlag',
      dataDomain: 'DataDomain',
      dataDomainId: 'DataDomainId',
      dataOwner: 'DataOwner',
      dataOwnerName: 'DataOwnerName',
      dataType: 'DataType',
      des: 'Des',
      dimIds: 'DimIds',
      dispatchFrequency: 'DispatchFrequency',
      fileId: 'FileId',
      fileName: 'FileName',
      fileOwnerName: 'FileOwnerName',
      gmtCreate: 'GmtCreate',
      gmtModified: 'GmtModified',
      granularityCn: 'GranularityCn',
      granularityId: 'GranularityId',
      hasProd: 'HasProd',
      id: 'Id',
      lastModifier: 'LastModifier',
      lastModifierName: 'LastModifierName',
      lifeCycle: 'LifeCycle',
      logic: 'Logic',
      logicSwitch: 'LogicSwitch',
      name: 'Name',
      namingMethod: 'NamingMethod',
      needPublish: 'NeedPublish',
      opsOwner: 'OpsOwner',
      opsOwnerName: 'OpsOwnerName',
      owner: 'Owner',
      ownerName: 'OwnerName',
      parentAtomicIndex: 'ParentAtomicIndex',
      parentAtomicIndexes: 'ParentAtomicIndexes',
      partitions: 'Partitions',
      pathList: 'PathList',
      periodType: 'PeriodType',
      physicalCatalogTableName: 'PhysicalCatalogTableName',
      physicalColumnDataType: 'PhysicalColumnDataType',
      physicalColumnDesc: 'PhysicalColumnDesc',
      physicalColumnExist: 'PhysicalColumnExist',
      physicalColumnName: 'PhysicalColumnName',
      physicalTableDesc: 'PhysicalTableDesc',
      physicalTableExist: 'PhysicalTableExist',
      physicalTableGuid: 'PhysicalTableGuid',
      physicalTableLifeCycle: 'PhysicalTableLifeCycle',
      physicalTableName: 'PhysicalTableName',
      physicalTableNodeId: 'PhysicalTableNodeId',
      physicalTableOwnerName: 'PhysicalTableOwnerName',
      physicalTableUpdateFrequency: 'PhysicalTableUpdateFrequency',
      project: 'Project',
      servitizationStatus: 'ServitizationStatus',
      sourceMetrics: 'SourceMetrics',
      statPeriod: 'StatPeriod',
      status: 'Status',
      tenantId: 'TenantId',
      unitId: 'UnitId',
      unitName: 'UnitName',
      unitSummaryId: 'UnitSummaryId',
      unitSummaryName: 'UnitSummaryName',
      unitType: 'UnitType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      bizOwner: 'string',
      bizOwnerName: 'string',
      catalogDTOS: { 'type': 'array', 'itemType': ListDerivedIndexResponseBodyDataDataCatalogDTOS },
      cn: 'string',
      code: 'string',
      computeType: 'number',
      constructionFlag: 'boolean',
      dataDomain: ListDerivedIndexResponseBodyDataDataDataDomain,
      dataDomainId: 'number',
      dataOwner: 'string',
      dataOwnerName: 'string',
      dataType: 'string',
      des: 'string',
      dimIds: { 'type': 'array', 'itemType': 'number' },
      dispatchFrequency: 'number',
      fileId: 'string',
      fileName: 'string',
      fileOwnerName: 'string',
      gmtCreate: 'string',
      gmtModified: 'string',
      granularityCn: 'string',
      granularityId: 'number',
      hasProd: 'boolean',
      id: 'number',
      lastModifier: 'string',
      lastModifierName: 'string',
      lifeCycle: 'number',
      logic: 'string',
      logicSwitch: 'boolean',
      name: 'string',
      namingMethod: 'number',
      needPublish: 'boolean',
      opsOwner: 'string',
      opsOwnerName: 'string',
      owner: 'string',
      ownerName: 'string',
      parentAtomicIndex: ListDerivedIndexResponseBodyDataDataParentAtomicIndex,
      parentAtomicIndexes: { 'type': 'array', 'itemType': ListDerivedIndexResponseBodyDataDataParentAtomicIndexes },
      partitions: { 'type': 'array', 'itemType': ListDerivedIndexResponseBodyDataDataPartitions },
      pathList: { 'type': 'array', 'itemType': ListDerivedIndexResponseBodyDataDataPathList },
      periodType: 'number',
      physicalCatalogTableName: 'string',
      physicalColumnDataType: 'string',
      physicalColumnDesc: 'string',
      physicalColumnExist: 'boolean',
      physicalColumnName: 'string',
      physicalTableDesc: 'string',
      physicalTableExist: 'boolean',
      physicalTableGuid: 'string',
      physicalTableLifeCycle: 'number',
      physicalTableName: 'string',
      physicalTableNodeId: 'string',
      physicalTableOwnerName: 'string',
      physicalTableUpdateFrequency: 'string',
      project: ListDerivedIndexResponseBodyDataDataProject,
      servitizationStatus: 'number',
      sourceMetrics: { 'type': 'map', 'keyType': 'string', 'valueType': 'string' },
      statPeriod: ListDerivedIndexResponseBodyDataDataStatPeriod,
      status: 'number',
      tenantId: 'number',
      unitId: 'number',
      unitName: 'string',
      unitSummaryId: 'number',
      unitSummaryName: 'string',
      unitType: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.catalogDTOS)) {
      $dara.Model.validateArray(this.catalogDTOS);
    }
    if(this.dataDomain && typeof (this.dataDomain as any).validate === 'function') {
      (this.dataDomain as any).validate();
    }
    if(Array.isArray(this.dimIds)) {
      $dara.Model.validateArray(this.dimIds);
    }
    if(this.parentAtomicIndex && typeof (this.parentAtomicIndex as any).validate === 'function') {
      (this.parentAtomicIndex as any).validate();
    }
    if(Array.isArray(this.parentAtomicIndexes)) {
      $dara.Model.validateArray(this.parentAtomicIndexes);
    }
    if(Array.isArray(this.partitions)) {
      $dara.Model.validateArray(this.partitions);
    }
    if(Array.isArray(this.pathList)) {
      $dara.Model.validateArray(this.pathList);
    }
    if(this.project && typeof (this.project as any).validate === 'function') {
      (this.project as any).validate();
    }
    if(this.sourceMetrics) {
      $dara.Model.validateMap(this.sourceMetrics);
    }
    if(this.statPeriod && typeof (this.statPeriod as any).validate === 'function') {
      (this.statPeriod as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListDerivedIndexResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The derived metric records on the current page. The Id of each item can be used to query details. The last page may contain fewer records than the PageSize.
   */
  data?: ListDerivedIndexResponseBodyDataData[];
  /**
   * @remarks
   * The total number of records that meet the specified conditions. If DoNotCount is set to true, do not use this value to determine the last page.
   * 
   * @example
   * 1
   */
  totalCount?: number;
  static names(): { [key: string]: string } {
    return {
      data: 'Data',
      totalCount: 'TotalCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      data: { 'type': 'array', 'itemType': ListDerivedIndexResponseBodyDataData },
      totalCount: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.data)) {
      $dara.Model.validateArray(this.data);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListDerivedIndexResponseBody extends $dara.Model {
  /**
   * @remarks
   * The error code. A value of OK indicates that the request is successful.
   * 
   * @example
   * OK
   */
  code?: string;
  /**
   * @remarks
   * The paginated results of derived metrics. The record list is in Data.Data, and the total count is in Data.TotalCount.
   */
  data?: ListDerivedIndexResponseBodyData;
  /**
   * @remarks
   * The HTTP status code returned by the backend.
   * 
   * @example
   * 200
   */
  httpStatusCode?: number;
  /**
   * @remarks
   * The error message.
   * 
   * @example
   * successful
   */
  message?: string;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * 75DD06F8-1661-5A6E-B0A6-7E23133BDC60
   */
  requestId?: string;
  /**
   * @remarks
   * Indicates whether the request is successful.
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
      code: 'string',
      data: ListDerivedIndexResponseBodyData,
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

