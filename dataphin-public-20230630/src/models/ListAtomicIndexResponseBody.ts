// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListAtomicIndexResponseBodyDataDataAtomicIndexLogics extends $dara.Model {
  /**
   * @remarks
   * The ID of the associated atomic metric. You can pass this value to the Id parameter of GetAtomicIndex.
   * 
   * @example
   * 223528
   */
  atomIndexId?: number;
  /**
   * @remarks
   * Describes the aggregation or derivation calculation method. If multiple calculation logics exist, refer to the items in AtomicIndexLogics.
   * 
   * @example
   * COUNT(fct_c21c3ac0af.rpc_amount)
   */
  atomIndexLogic?: string;
  /**
   * @remarks
   * Represents the referenced metric by using the business unit and atomic metric names. This can be used to distinguish references with the same name across different business units.
   * 
   * @example
   * LD_odps_vvp_dev.c21c3ac0aa / 10
   */
  atomIndexLogicByBizUnitAndName?: string;
  /**
   * @remarks
   * Displays the referenced atomic metrics by name to facilitate the understanding of the derivation calculation logic.
   * 
   * @example
   * c21c3ac0aa / 10
   */
  atomIndexLogicByName?: string;
  /**
   * @remarks
   * The time column configured for the associated business process. This may differ from the time column specified for the metric.
   * 
   * @example
   * pay_time
   */
  bizProcessTimeColumnName?: string;
  /**
   * @remarks
   * Distinguishes multiple calculation logics for the same object. This cannot be used as the ID of the object itself.
   * 
   * @example
   * 223530
   */
  id?: number;
  /**
   * @remarks
   * Specifies whether this calculation logic supports accumulation. A value of true indicates that accumulation is supported. A value of false indicates that the calculation results cannot be directly accumulated.
   * 
   * @example
   * true
   */
  isAccSum?: boolean;
  /**
   * @remarks
   * The list of atomic metric IDs directly referenced by the calculation logic. You can use GetAtomicIndex to query each item.
   */
  logicSourceIds?: number[];
  /**
   * @remarks
   * Select GetDimTable or GetFactTable based on ModelType, and pass this value as ModelId. Composite logics may not have a single source.
   * 
   * @example
   * 223390
   */
  modelId?: number;
  /**
   * @remarks
   * The name of the source table used by the current calculation logic. When crossing projects, use this in combination with ModelProjectId for positioning.
   * 
   * @example
   * fct_c21c3ac0af
   */
  modelName?: string;
  /**
   * @remarks
   * The project ID used when querying the table referenced by this logic. This may differ from the project to which the metric or restriction belongs.
   * 
   * @example
   * 7308813864180736
   */
  modelProjectId?: number;
  /**
   * @remarks
   * The type of the source logical table. Used to select the source details API operation. Valid values:
   * - DIM: Dimension table.
   * - DWD: Fact table.
   * 
   * @example
   * DWD
   */
  modelType?: string;
  /**
   * @remarks
   * The list of parent atomic metric IDs referenced by this logic. You can call GetAtomicIndex for each item to view the upstream calculation logic.
   */
  parentAtomicIndexIds?: number[];
  /**
   * @remarks
   * The calculation period type. Select the corresponding calculation logic based on the period. Valid values:
   * - 1: Day.
   * - 2: Hour.
   * - 3: Minute.
   * 
   * @example
   * 1
   */
  periodType?: number;
  /**
   * @remarks
   * Identifies the source path and attribute name referenced by the logic. This can be empty if no path is involved.
   * 
   * @example
   * fct_c21c3ac0af.dim_c21c3ac0an.c21c3ac0aon_id
   */
  sourcePathAttribute?: string;
  /**
   * @remarks
   * The time field identifier for the current logic, which corresponds to the attribute ID of the source table.
   * 
   * @example
   * 302
   */
  timeColumn?: number;
  /**
   * @remarks
   * The English name of the source field used by the current logic to divide the statistical time.
   * 
   * @example
   * pay_time
   */
  timeColumnName?: string;
  /**
   * @remarks
   * The format used when interpreting the values of the time field for this logic.
   * 
   * @example
   * yyyyMMdd
   */
  timeFormat?: string;
  /**
   * @remarks
   * The list of attributes referenced by the calculation expression. This is used to verify the logical attribute dependencies.
   */
  usedAttributes?: string[];
  /**
   * @remarks
   * The list of field names referenced by the calculation expression. The field names may include the source table prefix, such as fct_c21c3ac0af.rpc_amount.
   */
  usedFields?: string[];
  static names(): { [key: string]: string } {
    return {
      atomIndexId: 'AtomIndexId',
      atomIndexLogic: 'AtomIndexLogic',
      atomIndexLogicByBizUnitAndName: 'AtomIndexLogicByBizUnitAndName',
      atomIndexLogicByName: 'AtomIndexLogicByName',
      bizProcessTimeColumnName: 'BizProcessTimeColumnName',
      id: 'Id',
      isAccSum: 'IsAccSum',
      logicSourceIds: 'LogicSourceIds',
      modelId: 'ModelId',
      modelName: 'ModelName',
      modelProjectId: 'ModelProjectId',
      modelType: 'ModelType',
      parentAtomicIndexIds: 'ParentAtomicIndexIds',
      periodType: 'PeriodType',
      sourcePathAttribute: 'SourcePathAttribute',
      timeColumn: 'TimeColumn',
      timeColumnName: 'TimeColumnName',
      timeFormat: 'TimeFormat',
      usedAttributes: 'UsedAttributes',
      usedFields: 'UsedFields',
    };
  }

  static types(): { [key: string]: any } {
    return {
      atomIndexId: 'number',
      atomIndexLogic: 'string',
      atomIndexLogicByBizUnitAndName: 'string',
      atomIndexLogicByName: 'string',
      bizProcessTimeColumnName: 'string',
      id: 'number',
      isAccSum: 'boolean',
      logicSourceIds: { 'type': 'array', 'itemType': 'number' },
      modelId: 'number',
      modelName: 'string',
      modelProjectId: 'number',
      modelType: 'string',
      parentAtomicIndexIds: { 'type': 'array', 'itemType': 'number' },
      periodType: 'number',
      sourcePathAttribute: 'string',
      timeColumn: 'number',
      timeColumnName: 'string',
      timeFormat: 'string',
      usedAttributes: { 'type': 'array', 'itemType': 'string' },
      usedFields: { 'type': 'array', 'itemType': 'string' },
    };
  }

  validate() {
    if(Array.isArray(this.logicSourceIds)) {
      $dara.Model.validateArray(this.logicSourceIds);
    }
    if(Array.isArray(this.parentAtomicIndexIds)) {
      $dara.Model.validateArray(this.parentAtomicIndexIds);
    }
    if(Array.isArray(this.usedAttributes)) {
      $dara.Model.validateArray(this.usedAttributes);
    }
    if(Array.isArray(this.usedFields)) {
      $dara.Model.validateArray(this.usedFields);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListAtomicIndexResponseBodyDataDataBizEntity extends $dara.Model {
  /**
   * @remarks
   * The flow instance identity associated after entering the approval flow. This parameter can be empty if no approval is initiated.
   * 
   * @example
   * 901
   */
  approvalProcessId?: string;
  /**
   * @remarks
   * Returned when an approval record exists. Valid values:
   * - INIT: Initial.
   * - APPROVING: Approving.
   * - AGREE: Approved.
   * - REJECT: Rejected.
   * - FAILED: Failed.
   * - REVOKE: Revoked.
   * 
   * @example
   * INIT
   */
  approvalStatus?: string;
  /**
   * @remarks
   * The user ID of the business owner responsible for the business logic.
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
   * The ID of the business unit to which the entity belongs. This can be used to restrict the list query scope.
   * 
   * @example
   * 7306990012783552
   */
  bizUnitId?: number;
  /**
   * @remarks
   * The Chinese name of the business entity displayed in the console. For the English name, see Name.
   * 
   * @example
   * 支付事件
   */
  cn?: string;
  /**
   * @remarks
   * The ID of the data domain to which the entity belongs. This field is used separately from the business unit ID.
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
   * The business meaning or usage instructions of the business entity. This field can be empty if not specified.
   * 
   * @example
   * Payment event description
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
   * The unique identifier of the business entity within its scope.
   * 
   * @example
   * 223386
   */
  id?: number;
  /**
   * @remarks
   * The ID of the user who last modified this record.
   * 
   * @example
   * 10001
   */
  lastModifier?: string;
  /**
   * @remarks
   * The display name of the user who last modified this record. Use LastModifier to identify the user.
   * 
   * @example
   * Sample user
   */
  lastModifierName?: string;
  /**
   * @remarks
   * The English name of the business entity. To display the Chinese name, read the Cn field.
   * 
   * @example
   * c21c3ac0aof
   */
  name?: string;
  /**
   * @remarks
   * Valid values:
   * - SUBMITTED: Submitted.
   * - APPROVING: Under approval.
   * - PUBLISHED: Published.
   * - REJECT: Rejected.
   * 
   * @example
   * PUBLISHED
   */
  onlineStatus?: string;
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
   * Valid values:
   * - 0: Draft.
   * - 1: Submitting.
   * - 2: Submitted.
   * - 100: Developing.
   * - 200: Publishing.
   * - 201: Published.
   * For the online status, refer to OnlineStatus.
   * 
   * @example
   * 201
   */
  status?: number;
  /**
   * @remarks
   * Valid values for business objects:
   * - NORMAL: Normal.
   * - ENUM: Enumeration.
   * - VIRTUAL: Virtual.
   * - HIERARCHY: Hierarchy.
   * Valid values for business activities:
   * - BIZ_EVENT: Event.
   * - BIZ_SNAPSHOT: Snapshot.
   * - BIZ_PROCESS: Process.
   * 
   * @example
   * BIZ_EVENT
   */
  subdividedType?: string;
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
   * Valid values:
   * - BIZ_OBJECT: Business object.
   * - BIZ_PROCESS: Business activity.
   * For specific subtypes, refer to SubdividedType.
   * 
   * @example
   * BIZ_PROCESS
   */
  type?: string;
  static names(): { [key: string]: string } {
    return {
      approvalProcessId: 'ApprovalProcessId',
      approvalStatus: 'ApprovalStatus',
      bizOwner: 'BizOwner',
      bizOwnerName: 'BizOwnerName',
      bizUnitId: 'BizUnitId',
      cn: 'Cn',
      dataDomainId: 'DataDomainId',
      dataOwner: 'DataOwner',
      dataOwnerName: 'DataOwnerName',
      des: 'Des',
      gmtCreate: 'GmtCreate',
      gmtModified: 'GmtModified',
      id: 'Id',
      lastModifier: 'LastModifier',
      lastModifierName: 'LastModifierName',
      name: 'Name',
      onlineStatus: 'OnlineStatus',
      opsOwner: 'OpsOwner',
      opsOwnerName: 'OpsOwnerName',
      owner: 'Owner',
      ownerName: 'OwnerName',
      status: 'Status',
      subdividedType: 'SubdividedType',
      tenantId: 'TenantId',
      type: 'Type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      approvalProcessId: 'string',
      approvalStatus: 'string',
      bizOwner: 'string',
      bizOwnerName: 'string',
      bizUnitId: 'number',
      cn: 'string',
      dataDomainId: 'number',
      dataOwner: 'string',
      dataOwnerName: 'string',
      des: 'string',
      gmtCreate: 'string',
      gmtModified: 'string',
      id: 'number',
      lastModifier: 'string',
      lastModifierName: 'string',
      name: 'string',
      onlineStatus: 'string',
      opsOwner: 'string',
      opsOwnerName: 'string',
      owner: 'string',
      ownerName: 'string',
      status: 'number',
      subdividedType: 'string',
      tenantId: 'number',
      type: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListAtomicIndexResponseBodyDataDataDataDomain extends $dara.Model {
  /**
   * @remarks
   * The English abbreviation configured for the data domain. This can be used to identify the data domain part in naming.
   * 
   * @example
   * trd
   */
  abbreviation?: string;
  /**
   * @remarks
   * The user ID of the business owner responsible for the business logic.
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
   * The ID of the business unit to which the entity belongs. This can be used to restrict the list query scope.
   * 
   * @example
   * 7306990012783552
   */
  bizUnitId?: number;
  /**
   * @remarks
   * The Chinese name of the data domain used for UI display. For the corresponding English name, refer to Name.
   * 
   * @example
   * Transaction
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
   * The Chinese path that includes the names of parent data domains.
   * 
   * @example
   * Transaction/Payment
   */
  fullCn?: string;
  /**
   * @remarks
   * The English path that includes the names of parent data domains.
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
   * The ID of the user who last modified this record.
   * 
   * @example
   * 10001
   */
  lastModifier?: string;
  /**
   * @remarks
   * The display name of the user who last modified this record. Use LastModifier to identify the user.
   * 
   * @example
   * Sample user
   */
  lastModifierName?: string;
  /**
   * @remarks
   * The English name that identifies the data domain. To display the Chinese name, read the Cn field.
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
   * The ID of the direct parent used to build the data domain hierarchy. Top-level domains may not have a parent.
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

export class ListAtomicIndexResponseBodyDataData extends $dara.Model {
  /**
   * @remarks
   * The flow instance identity associated after entering the approval flow. This parameter can be empty if no approval is initiated.
   * 
   * @example
   * 901
   */
  approvalProcessId?: number;
  /**
   * @remarks
   * Returned when an approval record exists. Valid values:
   * - INIT: Initial.
   * - APPROVING: Approving.
   * - AGREE: Approved.
   * - REJECT: Rejected.
   * - FAILED: Failed.
   * - REVOKE: Revoked.
   * 
   * @example
   * INIT
   */
  approvalStatus?: string;
  /**
   * @remarks
   * Describes the aggregation or derivation calculation method. If multiple calculation logics exist, refer to the items in AtomicIndexLogics.
   * 
   * @example
   * COUNT(fct_c21c3ac0af.rpc_amount)
   */
  atomIndexLogic?: string;
  /**
   * @remarks
   * The type of the atomic metric. Valid values:
   * - PROTO: Common atomic metric.
   * - DERIVED: Derived atomic metric.
   * 
   * @example
   * PROTO
   */
  atomIndexType?: string;
  /**
   * @remarks
   * The calculation logics of the atomic metric for each period. Select the corresponding item based on PeriodType. For common metrics, view the source table. For derived atomic metrics, view the referenced parent metrics.
   */
  atomicIndexLogics?: ListAtomicIndexResponseBodyDataDataAtomicIndexLogics[];
  /**
   * @remarks
   * The information about the associated business entity. Type distinguishes between business objects and business processes, and SubdividedType provides the subdivided type.
   */
  bizEntity?: ListAtomicIndexResponseBodyDataDataBizEntity;
  /**
   * @remarks
   * The identifier of the associated business object or business activity. For entity categories, refer to BizEntity.Type.
   * 
   * @example
   * 223386
   */
  bizEntityId?: number;
  /**
   * @remarks
   * The user ID of the business owner responsible for the business logic.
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
   * Transaction
   */
  bizUnitCn?: string;
  /**
   * @remarks
   * The ID of the business unit to which the entity belongs. This can be used to restrict the list query scope.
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
   * The Chinese name of the atomic metric used for UI display. For the corresponding English name, refer to Name.
   * 
   * @example
   * Number of payments
   */
  cn?: string;
  /**
   * @remarks
   * The information about the data domain to which the entity belongs, including the ID and name of the current level and the ID of the parent data domain. This can be used to determine business ownership.
   */
  dataDomain?: ListAtomicIndexResponseBodyDataDataDataDomain;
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
   * The data type of the calculation result, such as BIGINT, DOUBLE, or STRING. The specific type is determined by the metric definition and the computing engine.
   * 
   * @example
   * BIGINT
   */
  dataType?: string;
  /**
   * @remarks
   * The business meaning or usage instructions of the atomic metric. This field can be empty if not specified.
   * 
   * @example
   * Description of payment count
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
   * The object ID used to query the details of the atomic metric. Pass this value to the Id parameter of GetAtomicIndex.
   * 
   * @example
   * 223528
   */
  id?: number;
  /**
   * @remarks
   * Specifies whether this calculation logic supports accumulation. A value of true indicates that accumulation is supported. A value of false indicates that the calculation results cannot be directly accumulated.
   * 
   * @example
   * true
   */
  isAccSum?: boolean;
  /**
   * @remarks
   * The ID of the user who last modified this record.
   * 
   * @example
   * 10001
   */
  lastModifier?: string;
  /**
   * @remarks
   * The display name of the user who last modified this record. Use LastModifier to identify the user.
   * 
   * @example
   * Sample user
   */
  lastModifierName?: string;
  /**
   * @remarks
   * Specifies whether calculation logic is configured. If the value is true, view the itemized logic by period. If the value is false, queries from the same source may not have available groups.
   * 
   * @example
   * true
   */
  logicSwitch?: boolean;
  /**
   * @remarks
   * Select GetDimTable or GetFactTable based on ModelType, and pass this value as ModelId. Composite logics may not have a single source.
   * 
   * @example
   * 223390
   */
  modelId?: number;
  /**
   * @remarks
   * The type of the source logical table. Used to select the source details API operation. Valid values:
   * - DIM: Dimension table.
   * - DWD: Fact table.
   * 
   * @example
   * DWD
   */
  modelType?: string;
  /**
   * @remarks
   * The English name that identifies the atomic metric. To display the Chinese name, read the Cn field.
   * 
   * @example
   * c21c3ac0aa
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
   * The list of parent atomic metric IDs associated with a derived atomic metric. This field can be empty for regular metrics. For period-based dependencies, refer to AtomicIndexLogics.
   */
  parentIds?: number[];
  /**
   * @remarks
   * The list of available calculation period types for the metric, such as 1 day, 2 hours, or 3 minutes. The specific logic is distinguished by PeriodType in AtomicIndexLogics.
   */
  periodTypes?: number[];
  /**
   * @remarks
   * The display name of the project to which the object belongs.
   * 
   * @example
   * Transaction development project
   */
  projectCn?: string;
  /**
   * @remarks
   * The identifier of the project to which the object belongs. Pass this value together with Env when querying the object.
   * 
   * @example
   * 7308813864180736
   */
  projectId?: number;
  /**
   * @remarks
   * The name of the project to which the object belongs. Use the corresponding project ID when calling the details API operation.
   * 
   * @example
   * odps_project
   */
  projectName?: string;
  /**
   * @remarks
   * The project to which the source logical table belongs. It is used together with ModelId when querying source tables.
   * 
   * @example
   * 7308813864180736
   */
  sourceModelProjectId?: number;
  /**
   * @remarks
   * Identifies the source path and attribute name referenced by the logic. This can be empty if no path is involved.
   * 
   * @example
   * fct_c21c3ac0af.dim_c21c3ac0an.c21c3ac0aon_id
   */
  sourcePathAttribute?: string;
  /**
   * @remarks
   * The development status. Valid values: 0: Draft. 1: Submitting. 2: Submitted. 100: In development. After a task is submitted in the development environment, it must be separately published to the production environment.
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
   * The ID of the attribute used as the business time in the source logical table. It corresponds to Id in AttributeList.
   * 
   * @example
   * 302
   */
  timeColAttributeId?: number;
  /**
   * @remarks
   * The date and time format used when reading the business time field.
   * 
   * @example
   * yyyyMMdd
   */
  timeColFormat?: string;
  /**
   * @remarks
   * The identifier of the measurement unit configured for the metric. It may be empty if no unit is configured.
   * 
   * @example
   * 8010
   */
  unitId?: number;
  /**
   * @remarks
   * The display unit used for result values. It may be empty if no unit is configured.
   * 
   * @example
   * Yuan
   */
  unitName?: string;
  /**
   * @remarks
   * The default value in the current modeling creation process is 0. For the specific unit, refer to UnitId and UnitName.
   * 
   * @example
   * 0
   */
  unitType?: number;
  /**
   * @remarks
   * The list of attributes referenced by the calculation expression. This is used to verify the logical attribute dependencies.
   */
  usedAttributes?: string[];
  /**
   * @remarks
   * The list of field names referenced by the calculation expression. The field names may include the source table prefix, such as fct_c21c3ac0af.rpc_amount.
   */
  usedFields?: string[];
  static names(): { [key: string]: string } {
    return {
      approvalProcessId: 'ApprovalProcessId',
      approvalStatus: 'ApprovalStatus',
      atomIndexLogic: 'AtomIndexLogic',
      atomIndexType: 'AtomIndexType',
      atomicIndexLogics: 'AtomicIndexLogics',
      bizEntity: 'BizEntity',
      bizEntityId: 'BizEntityId',
      bizOwner: 'BizOwner',
      bizOwnerName: 'BizOwnerName',
      bizUnitCn: 'BizUnitCn',
      bizUnitId: 'BizUnitId',
      bizUnitName: 'BizUnitName',
      cn: 'Cn',
      dataDomain: 'DataDomain',
      dataOwner: 'DataOwner',
      dataOwnerName: 'DataOwnerName',
      dataType: 'DataType',
      des: 'Des',
      gmtCreate: 'GmtCreate',
      gmtModified: 'GmtModified',
      id: 'Id',
      isAccSum: 'IsAccSum',
      lastModifier: 'LastModifier',
      lastModifierName: 'LastModifierName',
      logicSwitch: 'LogicSwitch',
      modelId: 'ModelId',
      modelType: 'ModelType',
      name: 'Name',
      opsOwner: 'OpsOwner',
      opsOwnerName: 'OpsOwnerName',
      owner: 'Owner',
      ownerName: 'OwnerName',
      parentIds: 'ParentIds',
      periodTypes: 'PeriodTypes',
      projectCn: 'ProjectCn',
      projectId: 'ProjectId',
      projectName: 'ProjectName',
      sourceModelProjectId: 'SourceModelProjectId',
      sourcePathAttribute: 'SourcePathAttribute',
      status: 'Status',
      tenantId: 'TenantId',
      timeColAttributeId: 'TimeColAttributeId',
      timeColFormat: 'TimeColFormat',
      unitId: 'UnitId',
      unitName: 'UnitName',
      unitType: 'UnitType',
      usedAttributes: 'UsedAttributes',
      usedFields: 'UsedFields',
    };
  }

  static types(): { [key: string]: any } {
    return {
      approvalProcessId: 'number',
      approvalStatus: 'string',
      atomIndexLogic: 'string',
      atomIndexType: 'string',
      atomicIndexLogics: { 'type': 'array', 'itemType': ListAtomicIndexResponseBodyDataDataAtomicIndexLogics },
      bizEntity: ListAtomicIndexResponseBodyDataDataBizEntity,
      bizEntityId: 'number',
      bizOwner: 'string',
      bizOwnerName: 'string',
      bizUnitCn: 'string',
      bizUnitId: 'number',
      bizUnitName: 'string',
      cn: 'string',
      dataDomain: ListAtomicIndexResponseBodyDataDataDataDomain,
      dataOwner: 'string',
      dataOwnerName: 'string',
      dataType: 'string',
      des: 'string',
      gmtCreate: 'string',
      gmtModified: 'string',
      id: 'number',
      isAccSum: 'boolean',
      lastModifier: 'string',
      lastModifierName: 'string',
      logicSwitch: 'boolean',
      modelId: 'number',
      modelType: 'string',
      name: 'string',
      opsOwner: 'string',
      opsOwnerName: 'string',
      owner: 'string',
      ownerName: 'string',
      parentIds: { 'type': 'array', 'itemType': 'number' },
      periodTypes: { 'type': 'array', 'itemType': 'number' },
      projectCn: 'string',
      projectId: 'number',
      projectName: 'string',
      sourceModelProjectId: 'number',
      sourcePathAttribute: 'string',
      status: 'number',
      tenantId: 'number',
      timeColAttributeId: 'number',
      timeColFormat: 'string',
      unitId: 'number',
      unitName: 'string',
      unitType: 'number',
      usedAttributes: { 'type': 'array', 'itemType': 'string' },
      usedFields: { 'type': 'array', 'itemType': 'string' },
    };
  }

  validate() {
    if(Array.isArray(this.atomicIndexLogics)) {
      $dara.Model.validateArray(this.atomicIndexLogics);
    }
    if(this.bizEntity && typeof (this.bizEntity as any).validate === 'function') {
      (this.bizEntity as any).validate();
    }
    if(this.dataDomain && typeof (this.dataDomain as any).validate === 'function') {
      (this.dataDomain as any).validate();
    }
    if(Array.isArray(this.parentIds)) {
      $dara.Model.validateArray(this.parentIds);
    }
    if(Array.isArray(this.periodTypes)) {
      $dara.Model.validateArray(this.periodTypes);
    }
    if(Array.isArray(this.usedAttributes)) {
      $dara.Model.validateArray(this.usedAttributes);
    }
    if(Array.isArray(this.usedFields)) {
      $dara.Model.validateArray(this.usedFields);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListAtomicIndexResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The atomic metric records on the current page. The Id of each item can be used to query details. The last page may contain fewer records than the PageSize value.
   */
  data?: ListAtomicIndexResponseBodyDataData[];
  /**
   * @remarks
   * The total number of records that meet the conditions. If DoNotCount is set to true, this value is not used to determine the last page.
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
      data: { 'type': 'array', 'itemType': ListAtomicIndexResponseBodyDataData },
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

export class ListAtomicIndexResponseBody extends $dara.Model {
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
   * The paginated results of atomic metrics. The record list is in Data.Data, and the total count is in Data.TotalCount.
   */
  data?: ListAtomicIndexResponseBodyData;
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
      data: ListAtomicIndexResponseBodyData,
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

