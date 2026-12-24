// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetDerivedIndexResponseBodyDataCatalogDTOS extends $dara.Model {
  /**
   * @remarks
   * The user ID of the business owner who is responsible for the business definition.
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
   * Sample User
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
   * The Chinese name of the metric catalog displayed in the console. For the English name, refer to Name.
   * 
   * @example
   * 支付
   */
  cn?: string;
  /**
   * @remarks
   * The user ID of the data owner who is responsible for data management.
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
   * Sample User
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
   * Sample User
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
   * The user ID of the O&M owner who is responsible for daily operations and maintenance.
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
   * Sample User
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
   * Sample User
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

export class GetDerivedIndexResponseBodyDataDataDomain extends $dara.Model {
  /**
   * @remarks
   * The English abbreviation of the data domain configuration. You can use this abbreviation to identify the data domain part in the naming.
   * 
   * @example
   * trd
   */
  abbreviation?: string;
  /**
   * @remarks
   * The user ID of the business owner who is responsible for the business definition.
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
   * Sample User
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
   * The Chinese name of the data domain displayed in the console. For the English name, see Name.
   * 
   * @example
   * Transaction
   */
  cn?: string;
  /**
   * @remarks
   * The user ID of the data owner who is responsible for data management.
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
   * Sample User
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
   * The Chinese path that includes the parent data domain names.
   * 
   * @example
   * Transaction/Payment
   */
  fullCn?: string;
  /**
   * @remarks
   * The English path that includes the parent data domain names.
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
   * Sample User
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
   * The user ID of the O&M owner who is responsible for daily operations and maintenance.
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
   * Sample User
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
   * Sample User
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

export class GetDerivedIndexResponseBodyDataParentAtomicIndexDimPaths extends $dara.Model {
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
   * The identifier of the dimension table associated with the path. This is used as the ModelId when querying GetDimTable.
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
   * The role used to differentiate multiple references to the same dimension within the same granularity. This must be specified when the same dimension is referenced repeatedly. Leave it empty in other scenarios.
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

export class GetDerivedIndexResponseBodyDataParentAtomicIndex extends $dara.Model {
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
   * The business filter associated with the current logic. Pass this value as the Id parameter when querying GetBizCondition for filter conditions.
   * 
   * @example
   * 223535
   */
  bizConditionId?: number;
  /**
   * @remarks
   * The statistical paths from the current parent metric to each dimension. Roles are required for differentiation only when the same dimension appears multiple times in the granularity.
   */
  dimPaths?: GetDerivedIndexResponseBodyDataParentAtomicIndexDimPaths[];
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
      dimPaths: { 'type': 'array', 'itemType': GetDerivedIndexResponseBodyDataParentAtomicIndexDimPaths },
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

export class GetDerivedIndexResponseBodyDataParentAtomicIndexesDimPaths extends $dara.Model {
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
   * The identifier of the dimension table associated with the path. This is used as the ModelId when querying GetDimTable.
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
   * The role used to differentiate multiple references to the same dimension within the same granularity. This must be specified when the same dimension is referenced repeatedly. Leave it empty in other scenarios.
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

export class GetDerivedIndexResponseBodyDataParentAtomicIndexes extends $dara.Model {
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
   * The business filter associated with the current logic. Pass this value as the Id parameter when querying GetBizCondition for filter conditions.
   * 
   * @example
   * 223535
   */
  bizConditionId?: number;
  /**
   * @remarks
   * The statistical paths from the current parent metric to each dimension. Roles are required for differentiation only when the same dimension appears multiple times in the granularity.
   */
  dimPaths?: GetDerivedIndexResponseBodyDataParentAtomicIndexesDimPaths[];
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
      dimPaths: { 'type': 'array', 'itemType': GetDerivedIndexResponseBodyDataParentAtomicIndexesDimPaths },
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

export class GetDerivedIndexResponseBodyDataPartitions extends $dara.Model {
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
   * The meaning of the logical partition field used for display purposes.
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
   * The time partition type. This applies only to time partitions. Valid values:
   * - 1: daily partition
   * - 2: hourly partition
   * - 3: minute partition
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

export class GetDerivedIndexResponseBodyDataPathList extends $dara.Model {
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
   * Customer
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
   * The user ID of the business owner who is responsible for the business definition.
   * 
   * @example
   * 10002
   */
  bizOwner?: string;
  /**
   * @remarks
   * The name used to display the statistical path in the user interface. For the corresponding English name, see Name.
   * 
   * @example
   * Payment to customer
   */
  cn?: string;
  /**
   * @remarks
   * The user ID of the data owner who is responsible for data management.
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
   * The user ID of the O&M owner who is responsible for daily operations and maintenance.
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
   * The name used to display the business role played by the dimension in the path.
   * 
   * @example
   * Buyer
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
   * Valid values:
   * - 0: Draft.
   * - 1: Submitting.
   * - 2: Submitted.
   * - 100: In development.
   * After submission in the development environment, the path must still be separately published to the production environment.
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

export class GetDerivedIndexResponseBodyDataProject extends $dara.Model {
  /**
   * @remarks
   * The user ID of the business owner who is responsible for the business definition.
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
   * Sample User
   */
  bizOwnerName?: string;
  /**
   * @remarks
   * The Chinese name of the business unit used for display. Use BizUnitId for queries.
   * 
   * @example
   * Transaction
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
   * The Chinese name of the project used for UI display. For the English name, see Name.
   * 
   * @example
   * 开发项目
   */
  cn?: string;
  /**
   * @remarks
   * The user ID of the data owner who is responsible for data management.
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
   * Sample User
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
   * The business meaning or usage instructions of the project. This field can be empty if left blank.
   * 
   * @example
   * Development project description
   */
  des?: string;
  /**
   * @remarks
   * The environment of the project. A value of DEV indicates a development environment, and a value of PROD indicates a production environment or a basic project.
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
   * Sample User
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
   * The English name of the project. To display the Chinese name, use the Cn field.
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
   * The user ID of the O&M owner who is responsible for daily operations and maintenance.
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
   * Sample User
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
   * Sample User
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

export class GetDerivedIndexResponseBodyDataStatPeriod extends $dara.Model {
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
   * The user ID of the business owner who is responsible for the business definition.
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
   * Sample User
   */
  bizOwnerName?: string;
  /**
   * @remarks
   * The Chinese name of the statistical period used for UI display. For the English name, see Name.
   * 
   * @example
   * 最近1天
   */
  cn?: string;
  /**
   * @remarks
   * The user ID of the data owner who is responsible for data management.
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
   * Sample User
   */
  dataOwnerName?: string;
  /**
   * @remarks
   * The business meaning or usage instructions of the statistical period. This field can be empty if left blank.
   * 
   * @example
   * Last 1 day description
   */
  des?: string;
  /**
   * @remarks
   * The end point of the specified time range, in the format of yyyy-MM-dd HH:mm:ss. To use an expression, see PeriodEnd.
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
   * The identifier of the statistical period. When filtering by statistical period, convert it to a string and place it in the StatPeriod array.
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
   * Sample User
   */
  lastModifierName?: string;
  /**
   * @remarks
   * Specifies whether a period expression is configured. If the value is true, you can view the calculation expression of the time window by using PeriodStart and PeriodEnd.
   * 
   * @example
   * true
   */
  logicSwitch?: boolean;
  /**
   * @remarks
   * The English name that identifies the statistical period. To display the Chinese name, refer to Cn.
   * 
   * @example
   * 1d
   */
  name?: string;
  /**
   * @remarks
   * The user ID of the O&M owner who is responsible for daily operations and maintenance.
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
   * Sample User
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
   * Sample User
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
   * Valid values:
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
   * The start point of the specified time range, in the format of yyyy-MM-dd HH:mm:ss. To use an expression, see PeriodStart.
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

export class GetDerivedIndexResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The user ID of the business owner who is responsible for the business definition.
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
   * Sample User
   */
  bizOwnerName?: string;
  /**
   * @remarks
   * The catalog information of the metric. When filtering by catalog, convert Id to a string and populate the DerivedIndexFilterCriteria.IndexCatalog array.
   */
  catalogDTOS?: GetDerivedIndexResponseBodyDataCatalogDTOS[];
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
   * The calculation method. Valid values: 1: automatic encoding, 2: expert encoding, 3: external table registration, 4: dedicated for derived metrics. The registration type may be returned when you query history records.
   * 
   * @example
   * 1
   */
  computeType?: number;
  /**
   * @remarks
   * Indicates whether the metric is materialized as a field. A value of true indicates that the metric is materialized. To check whether a corresponding version exists in the production environment, refer to HasProd.
   * 
   * @example
   * true
   */
  constructionFlag?: boolean;
  /**
   * @remarks
   * The information about the data domain to which the metric belongs, including the ID and name of the current level and the ID of the parent data domain. You can use this information to locate the business ownership.
   */
  dataDomain?: GetDerivedIndexResponseBodyDataDataDomain;
  /**
   * @remarks
   * The ID of the data domain to which the object belongs. This ID is used separately from the business unit ID.
   * 
   * @example
   * 214510
   */
  dataDomainId?: number;
  /**
   * @remarks
   * The user ID of the data owner who is responsible for data management.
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
   * Sample User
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
   * Sample User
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
   * The business granularity represented by each aggregated result.
   * 
   * @example
   * Buyer
   */
  granularityCn?: string;
  /**
   * @remarks
   * The dimensions by which the metric is aggregated. When filtering by granularity, convert this value to a string and pass it to the DerivedIndexFilterCriteria.GranularityId array.
   * 
   * @example
   * 223551
   */
  granularityId?: number;
  /**
   * @remarks
   * Indicates whether a corresponding record exists in the production environment. A value of true does not mean that the latest modification has been published.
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
   * Sample User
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
   * The calculation definition of the metric. During automatic coding, it is interpreted in combination with the parent atomic metric, business filter, granularity, and statistical period.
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
   * The English name of the derived metric. To display the Chinese name, read the Cn field.
   * 
   * @example
   * c21c3ac0ad
   */
  name?: string;
  /**
   * @remarks
   * The naming method. Valid values:
   * - 0: generated based on naming conventions
   * - 1: custom name
   * 
   * @example
   * 0
   */
  namingMethod?: number;
  /**
   * @remarks
   * Indicates whether the current changes require publishing. A value of true indicates that publishing is required. For dual-environment projects, production publishing must be completed separately after a successful submission.
   * 
   * @example
   * true
   */
  needPublish?: boolean;
  /**
   * @remarks
   * The user ID of the O&M owner who is responsible for daily operations and maintenance.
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
   * Sample User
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
   * Sample User
   */
  ownerName?: string;
  /**
   * @remarks
   * The parent atomic metric and its associated business filters and dimension paths. If multiple parent items exist, also check ParentAtomicIndexes.
   */
  parentAtomicIndex?: GetDerivedIndexResponseBodyDataParentAtomicIndex;
  /**
   * @remarks
   * Multiple parent atomic metrics and their respective associated business filters and dimension paths. Read them separately by parent item to avoid mixing filters from different sources.
   */
  parentAtomicIndexes?: GetDerivedIndexResponseBodyDataParentAtomicIndexes[];
  /**
   * @remarks
   * The logical partitions and their physical column mapping information. You can use this to verify the partition format and the existence of the corresponding columns.
   */
  partitions?: GetDerivedIndexResponseBodyDataPartitions[];
  /**
   * @remarks
   * The configured statistical paths and dimension roles used to view how metrics are associated with statistical granularities. Call GetDerivedIndexOptions to obtain available paths before creation.
   */
  pathList?: GetDerivedIndexResponseBodyDataPathList[];
  /**
   * @remarks
   * Valid values:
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
   * This field may be returned for externally registered metrics. Indicates whether the associated physical table exists. This does not indicate whether the table contains data.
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
   * This field may be returned for externally registered metrics. The name of the physical table to which the metric result is written or mapped.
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
   * Sample User
   */
  physicalTableOwnerName?: string;
  /**
   * @remarks
   * This field may be returned for externally registered metrics. Indicates the update cycle of the associated physical table.
   * 
   * @example
   * DAY
   */
  physicalTableUpdateFrequency?: string;
  /**
   * @remarks
   * The project to which the derived metric belongs. When querying details, use the Id here as the ProjectId and ensure the query environment remains consistent.
   */
  project?: GetDerivedIndexResponseBodyDataProject;
  /**
   * @remarks
   * The servitization status. Valid values: 0: Not servitized. 1: Servitization successful. 2: Servitization failed. This status is independent of the development submission status.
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
   * The statistical period used by the metric, including the period identifier, window boundaries, and period type.
   */
  statPeriod?: GetDerivedIndexResponseBodyDataStatPeriod;
  /**
   * @remarks
   * Valid values:
   * - 0: Draft.
   * - 1: Submitting.
   * - 2: Submitted.
   * - 100: In development.
   * After submission in the development environment, the path must still be separately published to the production environment.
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
   * The identifier of the measurement unit configured for the metric. This value may be empty if no measurement unit is configured.
   * 
   * @example
   * 8010
   */
  unitId?: number;
  /**
   * @remarks
   * The display unit used for the result value. This value may be empty if no display unit is configured.
   * 
   * @example
   * CNY
   */
  unitName?: string;
  /**
   * @remarks
   * The identifier of the aggregate table for the business unit to which the metric belongs. You can verify it against the table IDs in the aggregate table list of the same business unit.
   * 
   * @example
   * 223553
   */
  unitSummaryId?: number;
  /**
   * @remarks
   * The name of the aggregate logical table for the business unit where the metric resides. You can use it to identify the associated aggregate table.
   * 
   * @example
   * dws_c21c3ac0aon
   */
  unitSummaryName?: string;
  /**
   * @remarks
   * The current modeling creation process uses 0 by default. For specific units, refer to UnitId and UnitName.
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
      catalogDTOS: { 'type': 'array', 'itemType': GetDerivedIndexResponseBodyDataCatalogDTOS },
      cn: 'string',
      code: 'string',
      computeType: 'number',
      constructionFlag: 'boolean',
      dataDomain: GetDerivedIndexResponseBodyDataDataDomain,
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
      parentAtomicIndex: GetDerivedIndexResponseBodyDataParentAtomicIndex,
      parentAtomicIndexes: { 'type': 'array', 'itemType': GetDerivedIndexResponseBodyDataParentAtomicIndexes },
      partitions: { 'type': 'array', 'itemType': GetDerivedIndexResponseBodyDataPartitions },
      pathList: { 'type': 'array', 'itemType': GetDerivedIndexResponseBodyDataPathList },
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
      project: GetDerivedIndexResponseBodyDataProject,
      servitizationStatus: 'number',
      sourceMetrics: { 'type': 'map', 'keyType': 'string', 'valueType': 'any' },
      statPeriod: GetDerivedIndexResponseBodyDataStatPeriod,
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

export class GetDerivedIndexResponseBody extends $dara.Model {
  /**
   * @remarks
   * The error code. A value of OK indicates that the request is normal.
   * 
   * @example
   * OK
   */
  code?: string;
  /**
   * @remarks
   * The details of the derived metric queried in this request. The content is determined by both Env and QueryDraft.
   */
  data?: GetDerivedIndexResponseBodyData;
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
      data: GetDerivedIndexResponseBodyData,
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

