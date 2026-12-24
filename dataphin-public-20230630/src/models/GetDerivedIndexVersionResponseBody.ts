// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetDerivedIndexVersionResponseBodyDataCatalogDTOS extends $dara.Model {
  /**
   * @remarks
   * The user ID of the business owner responsible for the business definition.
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
   * The ID of the business unit to which the record belongs. You can use this ID to limit the scope of list queries.
   * 
   * @example
   * 7306990012783552
   */
  bizUnitId?: number;
  /**
   * @remarks
   * The Chinese name of the metric catalog displayed in the console. For the English name, see Name.
   * 
   * @example
   * 支付
   */
  cn?: string;
  /**
   * @remarks
   * The user ID of the data owner responsible for data management.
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
   * The user ID of the user who last modified this record.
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
   * The user ID of the O&M owner responsible for daily operations and maintenance.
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
   * The user ID of the current owner. This may differ from the creator after personnel changes.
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
   * The ID of the tenant to which this record belongs.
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

export class GetDerivedIndexVersionResponseBodyDataDataDomain extends $dara.Model {
  /**
   * @remarks
   * The English abbreviation configured for the data domain. You can use it to identify the data domain part in the naming.
   * 
   * @example
   * trd
   */
  abbreviation?: string;
  /**
   * @remarks
   * The user ID of the business owner responsible for the business definition.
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
   * The ID of the business unit to which the record belongs. You can use this ID to limit the scope of list queries.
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
   * The user ID of the data owner responsible for data management.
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
   * The business meaning or usage instructions of the data domain. This field can be empty if not specified.
   * 
   * @example
   * Transaction description
   */
  des?: string;
  /**
   * @remarks
   * The Chinese path containing the names of parent data domains.
   * 
   * @example
   * 交易/支付
   */
  fullCn?: string;
  /**
   * @remarks
   * The English path containing the names of parent data domains.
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
   * The user ID of the user who last modified this record.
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
   * The English name of the data domain. To display the Chinese name, read the Cn field.
   * 
   * @example
   * c21c3ac0a
   */
  name?: string;
  /**
   * @remarks
   * The user ID of the O&M owner responsible for daily operations and maintenance.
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
   * The user ID of the current owner. This may differ from the creator after personnel changes.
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
   * The ID of the direct parent data domain used to build the data domain hierarchy. Top-level data domains may not have a parent.
   * 
   * @example
   * 102
   */
  parentDataDomainId?: number;
  /**
   * @remarks
   * The ID of the tenant to which this record belongs.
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

export class GetDerivedIndexVersionResponseBodyDataParentAtomicIndexDimPaths extends $dara.Model {
  /**
   * @remarks
   * The display name of the destination dimension for the current statistical path.
   * 
   * @example
   * 买家维度
   */
  dimCn?: string;
  /**
   * @remarks
   * The identifier of the dimension table associated with the path. Use this value as the ModelId parameter when calling GetDimTable.
   * 
   * @example
   * 223396
   */
  dimId?: number;
  /**
   * @remarks
   * The name of the dimension to which the current statistical path points.
   * 
   * @example
   * dim_c21c3ac0an
   */
  dimName?: string;
  /**
   * @remarks
   * The path from the source table to the destination dimension. When creating a metric, use the actual available paths returned by GetDerivedIndexOptions.
   * 
   * @example
   * fct_c21c3ac0af.dim_c21c3ac0an
   */
  path?: string;
  /**
   * @remarks
   * The role used to distinguish multiple references to the same dimension within the same granularity. This parameter is required when the same dimension is referenced multiple times. Leave it empty in other scenarios.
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

export class GetDerivedIndexVersionResponseBodyDataParentAtomicIndex extends $dara.Model {
  /**
   * @remarks
   * The atomic metric that serves as the calculation basis for the derived metric. Use this value to call GetAtomicIndex.
   * 
   * @example
   * 223528
   */
  atomicIndexId?: number;
  /**
   * @remarks
   * The business filter associated with the current logic. Pass this value to the Id parameter of GetBizCondition when querying business filters.
   * 
   * @example
   * 223535
   */
  bizConditionId?: number;
  /**
   * @remarks
   * The statistical paths from the current parent metric to each dimension. Roles are required to distinguish references only when the same dimension appears multiple times in the granularity.
   */
  dimPaths?: GetDerivedIndexVersionResponseBodyDataParentAtomicIndexDimPaths[];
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
      dimPaths: { 'type': 'array', 'itemType': GetDerivedIndexVersionResponseBodyDataParentAtomicIndexDimPaths },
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

export class GetDerivedIndexVersionResponseBodyDataParentAtomicIndexesDimPaths extends $dara.Model {
  /**
   * @remarks
   * The display name of the destination dimension for the current statistical path.
   * 
   * @example
   * 买家维度
   */
  dimCn?: string;
  /**
   * @remarks
   * The identifier of the dimension table associated with the path. Use this value as the ModelId parameter when calling GetDimTable.
   * 
   * @example
   * 223396
   */
  dimId?: number;
  /**
   * @remarks
   * The name of the dimension to which the current statistical path points.
   * 
   * @example
   * dim_c21c3ac0an
   */
  dimName?: string;
  /**
   * @remarks
   * The path from the source table to the destination dimension. When creating a metric, use the actual available paths returned by GetDerivedIndexOptions.
   * 
   * @example
   * fct_c21c3ac0af.dim_c21c3ac0an
   */
  path?: string;
  /**
   * @remarks
   * The role used to distinguish multiple references to the same dimension within the same granularity. This parameter is required when the same dimension is referenced multiple times. Leave it empty in other scenarios.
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

export class GetDerivedIndexVersionResponseBodyDataParentAtomicIndexes extends $dara.Model {
  /**
   * @remarks
   * The atomic metric that serves as the calculation basis for the derived metric. Use this value to call GetAtomicIndex.
   * 
   * @example
   * 223528
   */
  atomicIndexId?: number;
  /**
   * @remarks
   * The business filter associated with the current logic. Pass this value to the Id parameter of GetBizCondition when querying business filters.
   * 
   * @example
   * 223535
   */
  bizConditionId?: number;
  /**
   * @remarks
   * The statistical paths from the current parent metric to each dimension. Roles are required to distinguish references only when the same dimension appears multiple times in the granularity.
   */
  dimPaths?: GetDerivedIndexVersionResponseBodyDataParentAtomicIndexesDimPaths[];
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
      dimPaths: { 'type': 'array', 'itemType': GetDerivedIndexVersionResponseBodyDataParentAtomicIndexesDimPaths },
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

export class GetDerivedIndexVersionResponseBodyDataPartitions extends $dara.Model {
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
   * The display name that describes the meaning of the logical partition field.
   * 
   * @example
   * 业务日期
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
   * The description of the partition column recorded in the physical table.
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
   * Applies only to time partitions. Valid values: 1: Daily partition. 2: Hourly partition. 3: Minute partition.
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

export class GetDerivedIndexVersionResponseBodyDataPathList extends $dara.Model {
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
   * The user ID of the business owner responsible for the business definition.
   * 
   * @example
   * 10002
   */
  bizOwner?: string;
  /**
   * @remarks
   * The Chinese name used to display the statistical path in the user interface. For the corresponding English name, see Name.
   * 
   * @example
   * 支付到客户
   */
  cn?: string;
  /**
   * @remarks
   * The user ID of the data owner responsible for data management.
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
   * The user ID of the user who last modified this record.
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
   * The user ID of the O&M owner responsible for daily operations and maintenance.
   * 
   * @example
   * 10004
   */
  opsOwner?: string;
  /**
   * @remarks
   * The user ID of the current owner. This may differ from the creator after personnel changes.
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
   * The development status. Valid values: 0: Draft. 1: Submitting. 2: Submitted. 100: In development. A submitted item in the development environment must still be published separately to the production environment.
   * 
   * @example
   * 2
   */
  status?: number;
  /**
   * @remarks
   * The ID of the tenant to which this record belongs.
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

export class GetDerivedIndexVersionResponseBodyDataProject extends $dara.Model {
  /**
   * @remarks
   * The user ID of the business owner responsible for the business definition.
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
   * The Chinese name of the business unit used for display purposes. Use BizUnitId for queries.
   * 
   * @example
   * 交易
   */
  bizUnitCn?: string;
  /**
   * @remarks
   * The ID of the business unit to which the record belongs. You can use this ID to limit the scope of list queries.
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
   * The Chinese name of the project used for display in the console. For the corresponding English name, refer to Name.
   * 
   * @example
   * 开发项目
   */
  cn?: string;
  /**
   * @remarks
   * The user ID of the data owner responsible for data management.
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
   * The identifier of the data source used by the project.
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
   * The business meaning or usage instructions of the project. This field can be empty if not specified.
   * 
   * @example
   * Development project description
   */
  des?: string;
  /**
   * @remarks
   * The project environment. Valid values: DEV: Development environment. PROD: Production environment or basic project.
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
   * The ID of the project to which the derived metric belongs. Pass this value to ProjectId when calling GetDerivedIndex.
   * 
   * @example
   * 7308813864180736
   */
  id?: number;
  /**
   * @remarks
   * Specifies whether the project is a shared computing project. A value of true indicates that the current project uses the shared computing project configuration.
   * 
   * @example
   * false
   */
  isShareComputerProject?: boolean;
  /**
   * @remarks
   * The user ID of the user who last modified this record.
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
   * The project mode. A value of BASIC indicates a basic project. A value of DEV_PROD indicates a project with isolated development and production environments.
   * 
   * @example
   * DEV_PROD
   */
  modeEnum?: string;
  /**
   * @remarks
   * The English name of the project. To display the Chinese name, refer to Cn.
   * 
   * @example
   * odps_project_dev
   */
  name?: string;
  /**
   * @remarks
   * The tag used to identify the namespace of the project.
   * 
   * @example
   * dev
   */
  nameSpaceTag?: string;
  /**
   * @remarks
   * The user ID of the O&M owner responsible for daily operations and maintenance.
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
   * The user ID of the current owner. This may differ from the creator after personnel changes.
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
   * The ID of the tenant to which this record belongs.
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

export class GetDerivedIndexVersionResponseBodyDataStatPeriod extends $dara.Model {
  /**
   * @remarks
   * The abbreviation used to identify the statistical window, such as 1d for the last day. Use the period Id for filtering.
   * 
   * @example
   * 1d
   */
  abbreviation?: string;
  /**
   * @remarks
   * The user ID of the business owner responsible for the business definition.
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
   * The Chinese name of the statistical period used for display in the console. For the corresponding English name, refer to Name.
   * 
   * @example
   * 最近1天
   */
  cn?: string;
  /**
   * @remarks
   * The user ID of the data owner responsible for data management.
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
   * The end time of the specified time range, in the yyyy-MM-dd HH:mm:ss format. If an expression is used, refer to PeriodEnd.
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
   * The identifier of the statistical period. When filtering by statistical period, convert this value to a string and place it in the StatPeriod array.
   * 
   * @example
   * 120023
   */
  id?: number;
  /**
   * @remarks
   * The user ID of the user who last modified this record.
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
   * Specifies whether a period expression is configured. If the value is true, view the calculation expression of the time window through PeriodStart and PeriodEnd.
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
   * The user ID of the O&M owner responsible for daily operations and maintenance.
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
   * The user ID of the current owner. This may differ from the creator after personnel changes.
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
   * The end configuration of the statistical window relative to the baseline period. Read this value based on the original period definition.
   * 
   * @example
   * \"${bizdate}\"
   */
  periodEnd?: string;
  /**
   * @remarks
   * The start configuration of the statistical window relative to the baseline period. Read this value based on the original period definition.
   * 
   * @example
   * \"${bizdate}\"
   */
  periodStart?: string;
  /**
   * @remarks
   * The calculation period type. Valid values: 1: Day. 2: Hour. 3: Minute. Select the corresponding calculation logic based on the period.
   * 
   * @example
   * 1
   */
  periodType?: number;
  /**
   * @remarks
   * The start time of the specified time range, in the yyyy-MM-dd HH:mm:ss format. If an expression is used, refer to PeriodStart.
   * 
   * @example
   * 2026-12-18 00:00:00
   */
  startTime?: string;
  /**
   * @remarks
   * The ID of the tenant to which this record belongs.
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

export class GetDerivedIndexVersionResponseBodyDataVersionDTO extends $dara.Model {
  /**
   * @remarks
   * The change description provided when this version was submitted.
   * 
   * @example
   * Supplement payment definition
   */
  comment?: string;
  /**
   * @remarks
   * Indicates whether this version has a publish record. You still need to specify the version number to view the version content.
   * 
   * @example
   * true
   */
  existPublished?: boolean;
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
   * The identifier of the version record. Use ModelId and Version when querying version details.
   * 
   * @example
   * 902
   */
  id?: number;
  /**
   * @remarks
   * The identifier of the modeling object corresponding to the current version. Pass this value as Id when querying the details of this version.
   * 
   * @example
   * 223556
   */
  modelId?: number;
  /**
   * @remarks
   * The value is DERIVED_INDEX, which indicates that this version belongs to a derived metric.
   * 
   * @example
   * DERIVED_INDEX
   */
  oneDataType?: string;
  /**
   * @remarks
   * The ID of the tenant to which this record belongs.
   * 
   * @example
   * 10001
   */
  tenantId?: number;
  /**
   * @remarks
   * The identifier of the user who generated this version.
   * 
   * @example
   * 10001
   */
  userId?: string;
  /**
   * @remarks
   * The display name of the user who generated this version.
   * 
   * @example
   * Sample user
   */
  userName?: string;
  /**
   * @remarks
   * After selecting this version, pass the field value as a string to the ModelVersion parameter of the corresponding version details API operation.
   * 
   * @example
   * 1
   */
  version?: string;
  static names(): { [key: string]: string } {
    return {
      comment: 'Comment',
      existPublished: 'ExistPublished',
      gmtCreate: 'GmtCreate',
      gmtModified: 'GmtModified',
      id: 'Id',
      modelId: 'ModelId',
      oneDataType: 'OneDataType',
      tenantId: 'TenantId',
      userId: 'UserId',
      userName: 'UserName',
      version: 'Version',
    };
  }

  static types(): { [key: string]: any } {
    return {
      comment: 'string',
      existPublished: 'boolean',
      gmtCreate: 'string',
      gmtModified: 'string',
      id: 'number',
      modelId: 'number',
      oneDataType: 'string',
      tenantId: 'number',
      userId: 'string',
      userName: 'string',
      version: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetDerivedIndexVersionResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The user ID of the business owner responsible for the business definition.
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
  catalogDTOS?: GetDerivedIndexVersionResponseBodyDataCatalogDTOS[];
  /**
   * @remarks
   * The Chinese name of the derived metric displayed in the console. For the English name, see Name.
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
   * Valid values:
   * - 1: Automatic coding.
   * - 2: Expert coding.
   * - 3: External table registration.
   * - 4: Dedicated for derived metrics.
   * The registration type may be returned when querying history records.
   * 
   * @example
   * 1
   */
  computeType?: number;
  /**
   * @remarks
   * Indicates whether the metric is materialized. A value of true indicates that the metric is materialized as a field. To check whether a corresponding version exists in the production environment, see HasProd.
   * 
   * @example
   * true
   */
  constructionFlag?: boolean;
  /**
   * @remarks
   * The information about the data domain to which the metric belongs, including the current level ID, name, and parent data domain ID. You can use this information to locate the business ownership.
   */
  dataDomain?: GetDerivedIndexVersionResponseBodyDataDataDomain;
  /**
   * @remarks
   * The ID of the data domain to which the resource belongs. This ID is used separately from the business segment ID.
   * 
   * @example
   * 214510
   */
  dataDomainId?: number;
  /**
   * @remarks
   * The user ID of the data owner responsible for data management.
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
   * The data type of the calculation result, such as BIGINT, DOUBLE, or STRING. The specific data type is determined by the metric definition and the computing engine.
   * 
   * @example
   * BIGINT
   */
  dataType?: string;
  /**
   * @remarks
   * The business meaning or usage instructions of the derived metric. This field can be empty if not specified.
   * 
   * @example
   * Description of the number of payments in the last day
   */
  des?: string;
  /**
   * @remarks
   * The list of dimension IDs included in the statistical granularity. If a dimension appears multiple times, it must be distinguished by its role in the path.
   */
  dimIds?: number[];
  /**
   * @remarks
   * The scheduling frequency. Valid values: 1 (monthly), 2 (weekly), 3 (daily), 4 (hourly), and 5 (minutely). The frequency and statistical period are configured separately.
   * 
   * @example
   * 3
   */
  dispatchFrequency?: number;
  /**
   * @remarks
   * The identifier of the data unit summary table to which the metric belongs. For the segment-level summary table, see UnitSummaryId.
   * 
   * @example
   * 800
   */
  domainSummaryId?: number;
  /**
   * @remarks
   * The name of the data unit summary logical table associated with the metric.
   * 
   * @example
   * dws_all
   */
  domainSummaryName?: string;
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
   * The Chinese name of the statistical granularity, which describes the business granularity represented by each aggregation result.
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
   * Indicates whether a production version is available. A value of true indicates that a corresponding record exists in the production environment. This does not mean that the latest modification has been published.
   * 
   * @example
   * true
   */
  hasProd?: boolean;
  /**
   * @remarks
   * The object ID used to query the details of a derived metric. Pass this value to the Id parameter of GetDerivedIndex.
   * 
   * @example
   * 223556
   */
  id?: number;
  /**
   * @remarks
   * The user ID of the user who last modified this record.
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
   * The data retention period in days.
   * 
   * @example
   * 365
   */
  lifeCycle?: number;
  /**
   * @remarks
   * The calculation definition of the metric. For auto-coded metrics, this is interpreted in combination with the parent atomic metric, business filter, granularity, and statistical period.
   * 
   * @example
   * SELECT COUNT(rpc_amount) FROM fct_c21c3ac0af
   */
  logic?: string;
  /**
   * @remarks
   * Indicates whether a calculation expression is configured. For auto-coded metrics, view the statistical criteria in combination with the parent atomic metric and path.
   * 
   * @example
   * false
   */
  logicSwitch?: boolean;
  /**
   * @remarks
   * The English name of the derived metric. To display the Chinese name, read the Cn field.
   * 
   * @example
   * c21c3ac0ad
   */
  name?: string;
  /**
   * @remarks
   * The naming method. Valid values: 0: Generated based on naming conventions. 1: Custom name.
   * 
   * @example
   * 0
   */
  namingMethod?: number;
  /**
   * @remarks
   * Indicates whether the current changes need to be published. A value of true indicates that the changes still require publishing. For dual-environment projects, you must separately complete production publishing after a successful submission.
   * 
   * @example
   * true
   */
  needPublish?: boolean;
  /**
   * @remarks
   * The user ID of the O&M owner responsible for daily operations and maintenance.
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
   * The user ID of the current owner. This may differ from the creator after personnel changes.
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
   * The parent atomic metric and its associated business filters and dimension paths. If multiple parent items exist, also check ParentAtomicIndexes.
   */
  parentAtomicIndex?: GetDerivedIndexVersionResponseBodyDataParentAtomicIndex;
  /**
   * @remarks
   * Multiple parent atomic metrics and their respective associated business filters and dimension paths. Read them separately by parent item to avoid mixing business filters from different sources.
   */
  parentAtomicIndexes?: GetDerivedIndexVersionResponseBodyDataParentAtomicIndexes[];
  /**
   * @remarks
   * The logical partitions and their physical column mapping information. You can use this to verify the partition format and the existence of the corresponding columns.
   */
  partitions?: GetDerivedIndexVersionResponseBodyDataPartitions[];
  /**
   * @remarks
   * The configured statistical paths and dimension roles used to view how metrics are associated with statistical granularities. Call GetDerivedIndexOptions to retrieve available paths before creation.
   */
  pathList?: GetDerivedIndexVersionResponseBodyDataPathList[];
  /**
   * @remarks
   * The calculation period type. Valid values: 1: Day. 2: Hour. 3: Minute. Select the corresponding calculation logic based on the period.
   * 
   * @example
   * 1
   */
  periodType?: number;
  /**
   * @remarks
   * This field may be returned for externally registered metrics. The name of the physical table in the catalog. For the specific table identifier, see PhysicalTableGuid.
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
   * This field may be returned for externally registered metrics. The metadata remark of the corresponding physical column.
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
   * This field may be returned for externally registered metrics. The metadata remark of the associated physical table.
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
   * The update frequency of the associated physical table. This field may be returned for externally registered metrics.
   * 
   * @example
   * DAY
   */
  physicalTableUpdateFrequency?: string;
  /**
   * @remarks
   * The project to which the derived metric belongs. When querying details, use the Id value as ProjectId and ensure the query environment remains consistent.
   */
  project?: GetDerivedIndexVersionResponseBodyDataProject;
  /**
   * @remarks
   * The servitization status. Valid values: 0: Not servitized. 1: Servitization succeeded. 2: Servitization failed. This status is independent of the submit status.
   * 
   * @example
   * 0
   */
  servitizationStatus?: number;
  /**
   * @remarks
   * The mapping of source metrics referenced for calculation. Read the associated string value by key. This field may be empty if no mapping is recorded.
   * 
   * @example
   * {}
   */
  sourceMetrics?: { [key: string]: any };
  /**
   * @remarks
   * The statistical period used by the metric, including the period identifier, window boundary, and period type.
   */
  statPeriod?: GetDerivedIndexVersionResponseBodyDataStatPeriod;
  /**
   * @remarks
   * The development status. Valid values: 0: Draft. 1: Submitting. 2: Submitted. 100: In development. A submitted item in the development environment must still be published separately to the production environment.
   * 
   * @example
   * 2
   */
  status?: number;
  /**
   * @remarks
   * The ID of the tenant to which this record belongs.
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
   * The display unit used for the result value. This field may be empty if no unit is configured.
   * 
   * @example
   * CNY
   */
  unitName?: string;
  /**
   * @remarks
   * The identifier of the summary table for the business unit to which the metric belongs. You can verify this value against the table IDs in the summary table list of the same business unit.
   * 
   * @example
   * 223553
   */
  unitSummaryId?: number;
  /**
   * @remarks
   * The name of the summary logical table for the business unit where the metric resides. This name can be used to identify the associated summary table.
   * 
   * @example
   * dws_c21c3ac0aon
   */
  unitSummaryName?: string;
  /**
   * @remarks
   * The current modeling creation process uses 0 by default. For the specific unit, refer to UnitId and UnitName.
   * 
   * @example
   * 0
   */
  unitType?: number;
  /**
   * @remarks
   * The version record selected for this query. Version is the submitted version number, and ModelId is the ID of the modeling object.
   */
  versionDTO?: GetDerivedIndexVersionResponseBodyDataVersionDTO;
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
      domainSummaryId: 'DomainSummaryId',
      domainSummaryName: 'DomainSummaryName',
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
      versionDTO: 'VersionDTO',
    };
  }

  static types(): { [key: string]: any } {
    return {
      bizOwner: 'string',
      bizOwnerName: 'string',
      catalogDTOS: { 'type': 'array', 'itemType': GetDerivedIndexVersionResponseBodyDataCatalogDTOS },
      cn: 'string',
      code: 'string',
      computeType: 'number',
      constructionFlag: 'boolean',
      dataDomain: GetDerivedIndexVersionResponseBodyDataDataDomain,
      dataDomainId: 'number',
      dataOwner: 'string',
      dataOwnerName: 'string',
      dataType: 'string',
      des: 'string',
      dimIds: { 'type': 'array', 'itemType': 'number' },
      dispatchFrequency: 'number',
      domainSummaryId: 'number',
      domainSummaryName: 'string',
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
      parentAtomicIndex: GetDerivedIndexVersionResponseBodyDataParentAtomicIndex,
      parentAtomicIndexes: { 'type': 'array', 'itemType': GetDerivedIndexVersionResponseBodyDataParentAtomicIndexes },
      partitions: { 'type': 'array', 'itemType': GetDerivedIndexVersionResponseBodyDataPartitions },
      pathList: { 'type': 'array', 'itemType': GetDerivedIndexVersionResponseBodyDataPathList },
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
      project: GetDerivedIndexVersionResponseBodyDataProject,
      servitizationStatus: 'number',
      sourceMetrics: { 'type': 'map', 'keyType': 'string', 'valueType': 'any' },
      statPeriod: GetDerivedIndexVersionResponseBodyDataStatPeriod,
      status: 'number',
      tenantId: 'number',
      unitId: 'number',
      unitName: 'string',
      unitSummaryId: 'number',
      unitSummaryName: 'string',
      unitType: 'number',
      versionDTO: GetDerivedIndexVersionResponseBodyDataVersionDTO,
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
    if(this.versionDTO && typeof (this.versionDTO as any).validate === 'function') {
      (this.versionDTO as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetDerivedIndexVersionResponseBody extends $dara.Model {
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
   * The snapshot and version information of the derived metric for a specified version. For the version number, see VersionDTO.Version.
   */
  data?: GetDerivedIndexVersionResponseBodyData;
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
      data: GetDerivedIndexVersionResponseBodyData,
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

