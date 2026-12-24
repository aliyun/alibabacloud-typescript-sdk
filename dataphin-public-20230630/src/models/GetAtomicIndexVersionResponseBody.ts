// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetAtomicIndexVersionResponseBodyDataAtomicIndexLogics extends $dara.Model {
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
   * The aggregation or derived calculation method. If multiple calculation logics exist, view them by item in AtomicIndexLogics.
   * 
   * @example
   * COUNT(fct_c21c3ac0af.rpc_amount)
   */
  atomIndexLogic?: string;
  /**
   * @remarks
   * The referenced metric represented by the business unit and atomic metric name. This can be used to distinguish references with the same name across business units.
   * 
   * @example
   * LD_odps_vvp_dev.c21c3ac0aa / 10
   */
  atomIndexLogicByBizUnitAndName?: string;
  /**
   * @remarks
   * The referenced atomic metric displayed by name to help understand the derived calculation method.
   * 
   * @example
   * c21c3ac0aa / 10
   */
  atomIndexLogicByName?: string;
  /**
   * @remarks
   * The time column configured for the associated business activity. This may differ from the time column specified for the metric.
   * 
   * @example
   * pay_time
   */
  bizProcessTimeColumnName?: string;
  /**
   * @remarks
   * The ID used to distinguish multiple calculation logics for the same object. This cannot be used as the ID of the object itself.
   * 
   * @example
   * 223530
   */
  id?: number;
  /**
   * @remarks
   * Specifies whether the calculation method supports accumulation. A value of true indicates that accumulation is supported. A value of false indicates that the calculation results cannot be directly accumulated.
   * 
   * @example
   * true
   */
  isAccSum?: boolean;
  /**
   * @remarks
   * The list of atomic metric IDs directly referenced by the calculation logic. You can query each item by using GetAtomicIndex.
   */
  logicSourceIds?: number[];
  /**
   * @remarks
   * The ID of the source logical table. Select GetDimTable or GetFactTable based on ModelType and pass this value as ModelId. Composite logic may not have a single source.
   * 
   * @example
   * 223390
   */
  modelId?: number;
  /**
   * @remarks
   * The name of the source table used by the current calculation logic. For cross-project scenarios, use this in combination with ModelProjectId for positioning.
   * 
   * @example
   * fct_c21c3ac0af
   */
  modelName?: string;
  /**
   * @remarks
   * The project ID used to query the table referenced by this logic. This may differ from the project to which the metric or qualifier belongs.
   * 
   * @example
   * 7308813864180736
   */
  modelProjectId?: number;
  /**
   * @remarks
   * The type of the source logical table. Valid values:
   * - DIM: Dimension table.
   * - DWD: Fact table.
   * This is used to select the source details API operation.
   * 
   * @example
   * DWD
   */
  modelType?: string;
  /**
   * @remarks
   * The list of parent atomic metric IDs referenced by this logic. You can call GetAtomicIndex for each item to view the upstream calculation method.
   */
  parentAtomicIndexIds?: number[];
  /**
   * @remarks
   * The type of the calculation period. Valid values:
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
   * The source path and attribute name referenced by the logic. This parameter can be empty if no path is involved.
   * 
   * @example
   * fct_c21c3ac0af.dim_c21c3ac0an.c21c3ac0aon_id
   */
  sourcePathAttribute?: string;
  /**
   * @remarks
   * The identifier of the time field for the current logic, which corresponds to the attribute ID of the source table.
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
   * The format used to interpret the values of the time field for this logic.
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

export class GetAtomicIndexVersionResponseBodyDataBizEntity extends $dara.Model {
  /**
   * @remarks
   * The flow instance identity associated upon entering the approval process. This parameter can be empty if no approval is initiated.
   * 
   * @example
   * 901
   */
  approvalProcessId?: string;
  /**
   * @remarks
   * The approval status. This parameter is returned when an approval record exists. Valid values:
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
   * The identifier of the user responsible for the business definition.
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
   * The identifier of the business unit to which the entity belongs. This can be used to limit the scope of list queries.
   * 
   * @example
   * 7306990012783552
   */
  bizUnitId?: number;
  /**
   * @remarks
   * The Chinese name of the business entity displayed in the console. For the corresponding English name, see Name.
   * 
   * @example
   * 支付事件
   */
  cn?: string;
  /**
   * @remarks
   * The identifier of the data domain to which the entity belongs. This is used separately from the business unit ID.
   * 
   * @example
   * 214510
   */
  dataDomainId?: number;
  /**
   * @remarks
   * The identifier of the user responsible for data management.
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
   * The identifier of the user who last modified this record.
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
   * The English name that identifies the business entity. To display the Chinese name, use Cn.
   * 
   * @example
   * c21c3ac0aof
   */
  name?: string;
  /**
   * @remarks
   * Valid values:
   * - SUBMITTED: submitted
   * - APPROVING: under approval
   * - PUBLISHED: published
   * - REJECT: rejected
   * 
   * @example
   * PUBLISHED
   */
  onlineStatus?: string;
  /**
   * @remarks
   * The identifier of the user responsible for daily O&M.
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
   * - 0: draft
   * - 1: submitting
   * - 2: submitted
   * - 100: developing
   * - 200: publishing
   * - 201: published
   * For the online status, refer to OnlineStatus.
   * 
   * @example
   * 201
   */
  status?: number;
  /**
   * @remarks
   * For business objects, valid values include NORMAL (normal), ENUM (enumeration), VIRTUAL (virtual), and HIERARCHY (hierarchy). For business activities, valid values include BIZ_EVENT (event), BIZ_SNAPSHOT (snapshot), and BIZ_PROCESS (process).
   * 
   * @example
   * BIZ_EVENT
   */
  subdividedType?: string;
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
   * Valid values:
   * - BIZ_OBJECT: business object
   * - BIZ_PROCESS: business activity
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

export class GetAtomicIndexVersionResponseBodyDataDataDomain extends $dara.Model {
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
   * The identifier of the user responsible for the business definition.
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
   * The identifier of the business unit to which the entity belongs. This can be used to limit the scope of list queries.
   * 
   * @example
   * 7306990012783552
   */
  bizUnitId?: number;
  /**
   * @remarks
   * The Chinese name used to display the data domain in the console. For the corresponding English name, refer to Name.
   * 
   * @example
   * 交易
   */
  cn?: string;
  /**
   * @remarks
   * The identifier of the user responsible for data management.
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
   * 交易/支付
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
   * The identifier of the user who last modified this record.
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
   * The English name of the data domain. To display the Chinese name, read the Cn field.
   * 
   * @example
   * c21c3ac0a
   */
  name?: string;
  /**
   * @remarks
   * The identifier of the user responsible for daily O&M.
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
   * The direct parent data domain used to build the data domain hierarchy. Top-level data domains may not have a parent.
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

export class GetAtomicIndexVersionResponseBodyDataVersionDTO extends $dara.Model {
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
   * Indicates whether this version has a publish record. You must still specify the version number to view the version content.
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
   * The identifier of this version record. Use ModelId and Version when you query version details.
   * 
   * @example
   * 902
   */
  id?: number;
  /**
   * @remarks
   * The identifier of the modeling object corresponding to the current version. Pass this value as Id when you query the details of this version.
   * 
   * @example
   * 223528
   */
  modelId?: number;
  /**
   * @remarks
   * The value is ATOM_INDEX, which indicates that this version belongs to an atomic metric.
   * 
   * @example
   * ATOM_INDEX
   */
  oneDataType?: string;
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
   * After you select this version, pass the field value as a string to the ModelVersion parameter of the corresponding version details API operation.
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

export class GetAtomicIndexVersionResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The flow instance identity associated upon entering the approval process. This parameter can be empty if no approval is initiated.
   * 
   * @example
   * 901
   */
  approvalProcessId?: number;
  /**
   * @remarks
   * The approval status. This parameter is returned when an approval record exists. Valid values:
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
   * The aggregation or derived calculation method. If multiple calculation logics exist, view them by item in AtomicIndexLogics.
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
   * The calculation logic of the atomic metric for each period. Select the corresponding item based on PeriodType. For common metrics, view the source table. For derived atomic metrics, view the referenced parent metrics.
   */
  atomicIndexLogics?: GetAtomicIndexVersionResponseBodyDataAtomicIndexLogics[];
  /**
   * @remarks
   * The information about the associated business entity. Type distinguishes between business objects and business activities, and SubdividedType provides the subdivided type.
   */
  bizEntity?: GetAtomicIndexVersionResponseBodyDataBizEntity;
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
   * The entity category code in legacy records. This field may be empty. To distinguish between business objects and business activities, use BizEntity.Type.
   * 
   * @example
   * 1
   */
  bizEntityType?: number;
  /**
   * @remarks
   * The identifier of the user responsible for the business definition.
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
   * The Chinese name used to display the business unit. Use BizUnitId for queries.
   * 
   * @example
   * 交易
   */
  bizUnitCn?: string;
  /**
   * @remarks
   * The identifier of the business unit to which the entity belongs. This can be used to limit the scope of list queries.
   * 
   * @example
   * 7306990012783552
   */
  bizUnitId?: number;
  /**
   * @remarks
   * The English name that identifies the business unit to which the object belongs. This may differ from the project name.
   * 
   * @example
   * trade
   */
  bizUnitName?: string;
  /**
   * @remarks
   * The Chinese name used to display the atomic metric in the console. For the corresponding English name, refer to Name.
   * 
   * @example
   * 支付笔数
   */
  cn?: string;
  /**
   * @remarks
   * The information about the data domain to which the entity belongs, including the current level identifier, name, and parent data domain identifier. This can be used to locate business ownership.
   */
  dataDomain?: GetAtomicIndexVersionResponseBodyDataDataDomain;
  /**
   * @remarks
   * The identifier of the user responsible for data management.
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
   * The business meaning or usage instructions of the atomic metric. This field can be empty if not specified.
   * 
   * @example
   * Description of the number of payments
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
   * Specifies whether the calculation method supports accumulation. A value of true indicates that accumulation is supported. A value of false indicates that the calculation results cannot be directly accumulated.
   * 
   * @example
   * true
   */
  isAccSum?: boolean;
  /**
   * @remarks
   * The identifier of the user who last modified this record.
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
   * Specifies whether compute logic is configured. If the value is true, view the itemized logic by period. If the value is false, queries from the same source may not have available groups.
   * 
   * @example
   * true
   */
  logicSwitch?: boolean;
  /**
   * @remarks
   * The ID of the source logical table. Select GetDimTable or GetFactTable based on ModelType and pass this value as ModelId. Composite logic may not have a single source.
   * 
   * @example
   * 223390
   */
  modelId?: number;
  /**
   * @remarks
   * The type of the source logical table. Valid values:
   * - DIM: Dimension table.
   * - DWD: Fact table.
   * This is used to select the source details API operation.
   * 
   * @example
   * DWD
   */
  modelType?: string;
  /**
   * @remarks
   * The English name of the atomic metric. To display the Chinese name, read the Cn field.
   * 
   * @example
   * c21c3ac0aa
   */
  name?: string;
  /**
   * @remarks
   * The identifier of the user responsible for daily O&M.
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
   * The list of parent atomic metric IDs associated with the derived atomic metric. This field can be empty for common metrics. For period-based dependencies, refer to AtomicIndexLogics.
   */
  parentIds?: number[];
  /**
   * @remarks
   * The list of available calculation period types for the metric, such as 1 day, 2 hours, or 3 minutes. The specific logic is distinguished by the PeriodType in AtomicIndexLogics.
   */
  periodTypes?: number[];
  /**
   * @remarks
   * The display name of the project to which the object belongs.
   * 
   * @example
   * 交易开发项目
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
   * The name of the project to which the object belongs. Use the corresponding project ID when you call the details API operation.
   * 
   * @example
   * odps_project
   */
  projectName?: string;
  /**
   * @remarks
   * The project to which the source logical table belongs. Use this parameter together with ModelId when you query the source table.
   * 
   * @example
   * 7308813864180736
   */
  sourceModelProjectId?: number;
  /**
   * @remarks
   * The source path and attribute name referenced by the logic. This parameter can be empty if no path is involved.
   * 
   * @example
   * fct_c21c3ac0af.dim_c21c3ac0an.c21c3ac0aon_id
   */
  sourcePathAttribute?: string;
  /**
   * @remarks
   * The development status. Valid values: 0 (draft), 1 (submitting), 2 (submitted), and 100 (developing). Objects submitted in the development environment must be separately published to the production environment.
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
   * The ID of the attribute used as the business time in the source logical table. This corresponds to the Id field in AttributeList.
   * 
   * @example
   * 302
   */
  timeColAttributeId?: number;
  /**
   * @remarks
   * The date and time format used when the business time field is read.
   * 
   * @example
   * yyyyMMdd
   */
  timeColFormat?: string;
  /**
   * @remarks
   * The identifier of the unit of measurement configured for the metric. This field may be empty if no unit is configured.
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
   * The current modeling creation process uses 0 by default. For specific units, refer to UnitId and UnitName.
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
  /**
   * @remarks
   * The version record selected for this query. Version is the submitted version number, and ModelId is the ID of the modeling object.
   */
  versionDTO?: GetAtomicIndexVersionResponseBodyDataVersionDTO;
  static names(): { [key: string]: string } {
    return {
      approvalProcessId: 'ApprovalProcessId',
      approvalStatus: 'ApprovalStatus',
      atomIndexLogic: 'AtomIndexLogic',
      atomIndexType: 'AtomIndexType',
      atomicIndexLogics: 'AtomicIndexLogics',
      bizEntity: 'BizEntity',
      bizEntityId: 'BizEntityId',
      bizEntityType: 'BizEntityType',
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
      versionDTO: 'VersionDTO',
    };
  }

  static types(): { [key: string]: any } {
    return {
      approvalProcessId: 'number',
      approvalStatus: 'string',
      atomIndexLogic: 'string',
      atomIndexType: 'string',
      atomicIndexLogics: { 'type': 'array', 'itemType': GetAtomicIndexVersionResponseBodyDataAtomicIndexLogics },
      bizEntity: GetAtomicIndexVersionResponseBodyDataBizEntity,
      bizEntityId: 'number',
      bizEntityType: 'number',
      bizOwner: 'string',
      bizOwnerName: 'string',
      bizUnitCn: 'string',
      bizUnitId: 'number',
      bizUnitName: 'string',
      cn: 'string',
      dataDomain: GetAtomicIndexVersionResponseBodyDataDataDomain,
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
      versionDTO: GetAtomicIndexVersionResponseBodyDataVersionDTO,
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
    if(this.versionDTO && typeof (this.versionDTO as any).validate === 'function') {
      (this.versionDTO as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetAtomicIndexVersionResponseBody extends $dara.Model {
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
   * The snapshot and version information of the atomic metric for the specified version. For the version number, see VersionDTO.Version.
   */
  data?: GetAtomicIndexVersionResponseBodyData;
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
      data: GetAtomicIndexVersionResponseBodyData,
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

