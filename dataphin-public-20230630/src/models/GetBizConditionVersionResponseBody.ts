// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetBizConditionVersionResponseBodyDataBizConditionLogics extends $dara.Model {
  /**
   * @remarks
   * The filter condition that includes data in statistics when met. For composite filters, you can view the relationships in the itemized logic tree.
   * 
   * @example
   * fct_c21c3ac0af.rpc_amount>0
   */
  adjunctWordLogic?: string;
  /**
   * @remarks
   * A legacy reserved field. This value is not mapped for the current itemized logic. To query referenced business filters, use ParentBizConditionIds or LogicSourceIds.
   * 
   * @example
   * 701
   */
  adjunctWordLogicId?: string;
  /**
   * @remarks
   * The business filter associated with the current logic. Pass this value as the Id parameter when calling GetBizCondition to query the filter condition.
   * 
   * @example
   * 223535
   */
  bizConditionId?: number;
  /**
   * @remarks
   * The nesting relationship of composite conditions, returned as a JSON string. Parse the string first, and then view the referenced filters and logical relationships by branch.
   * 
   * @example
   * {"relation":"OR","subLogics":[{"relation":"EXPRESSION","bizConditionName":"c21c3ac0ax","subLogics":[]},{"relation":"EXPRESSION","bizConditionName":"c21c3ac0ay","subLogics":[]}]}
   */
  bizConditionLogicTreeJson?: string;
  /**
   * @remarks
   * Distinguishes multiple computing logics of the same object. This value cannot be used as the ID of the object itself.
   * 
   * @example
   * 223536
   */
  id?: number;
  /**
   * @remarks
   * The list of business filter IDs directly referenced by the computing logic. You can query each item by using GetBizCondition.
   */
  logicSourceIds?: number[];
  /**
   * @remarks
   * Select GetDimTable or GetFactTable based on ModelType, and pass this value as ModelId. Composite logic may not have a single source.
   * 
   * @example
   * 223390
   */
  modelId?: number;
  /**
   * @remarks
   * The name of the source table used by the current computing logic. Combine this value with ModelProjectId for cross-project positioning.
   * 
   * @example
   * fct_c21c3ac0af
   */
  modelName?: string;
  /**
   * @remarks
   * The ProjectId used when querying the table referenced by this logic. This value may differ from the project to which the metric or filter belongs.
   * 
   * @example
   * 7308813864180736
   */
  modelProjectId?: number;
  /**
   * @remarks
   * The type of the source logical table. Valid values: DIM for dimension table, and DWD for fact table. This parameter is used to select the source details API operation.
   * 
   * @example
   * DWD
   */
  modelType?: string;
  /**
   * @remarks
   * The list of business filter IDs referenced by the composite logic. You can pass each ID as the Id parameter to GetBizCondition to query the condition.
   */
  parentBizConditionIds?: number[];
  /**
   * @remarks
   * The computing period type. Valid values: 1 for day, 2 for hour, and 3 for minute. Select the corresponding computing logic based on the period.
   * 
   * @example
   * 1
   */
  periodType?: number;
  /**
   * @remarks
   * A legacy field. This value is not populated for the current itemized logic. To view overall dependencies, read SourcePathAttribute on the business filter object.
   * 
   * @example
   * fct_c21c3ac0af.dim_c21c3ac0an.c21c3ac0aon_id
   */
  sourcePathAttribute?: string;
  /**
   * @remarks
   * A legacy field. This value is not populated for the current itemized logic. To view overall dependencies, read UsedAttributes on the business filter object.
   */
  usedAttributes?: string[];
  /**
   * @remarks
   * A legacy field. This value is not populated for the current itemized logic. To view overall dependencies, read UsedFields on the business filter object.
   */
  usedFields?: string[];
  static names(): { [key: string]: string } {
    return {
      adjunctWordLogic: 'AdjunctWordLogic',
      adjunctWordLogicId: 'AdjunctWordLogicId',
      bizConditionId: 'BizConditionId',
      bizConditionLogicTreeJson: 'BizConditionLogicTreeJson',
      id: 'Id',
      logicSourceIds: 'LogicSourceIds',
      modelId: 'ModelId',
      modelName: 'ModelName',
      modelProjectId: 'ModelProjectId',
      modelType: 'ModelType',
      parentBizConditionIds: 'ParentBizConditionIds',
      periodType: 'PeriodType',
      sourcePathAttribute: 'SourcePathAttribute',
      usedAttributes: 'UsedAttributes',
      usedFields: 'UsedFields',
    };
  }

  static types(): { [key: string]: any } {
    return {
      adjunctWordLogic: 'string',
      adjunctWordLogicId: 'string',
      bizConditionId: 'number',
      bizConditionLogicTreeJson: 'string',
      id: 'number',
      logicSourceIds: { 'type': 'array', 'itemType': 'number' },
      modelId: 'number',
      modelName: 'string',
      modelProjectId: 'number',
      modelType: 'string',
      parentBizConditionIds: { 'type': 'array', 'itemType': 'number' },
      periodType: 'number',
      sourcePathAttribute: 'string',
      usedAttributes: { 'type': 'array', 'itemType': 'string' },
      usedFields: { 'type': 'array', 'itemType': 'string' },
    };
  }

  validate() {
    if(Array.isArray(this.logicSourceIds)) {
      $dara.Model.validateArray(this.logicSourceIds);
    }
    if(Array.isArray(this.parentBizConditionIds)) {
      $dara.Model.validateArray(this.parentBizConditionIds);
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

export class GetBizConditionVersionResponseBodyDataBizEntity extends $dara.Model {
  /**
   * @remarks
   * The flow instance identity associated after entering the approval flow. This value can be empty if no approval is initiated.
   * 
   * @example
   * 901
   */
  approvalProcessId?: string;
  /**
   * @remarks
   * The approval status, returned when an approval record exists. Valid values: INIT for initial, APPROVING for approving, AGREE for approved, REJECT for rejected, FAILED for failed, and REVOKE for revoked.
   * 
   * @example
   * INIT
   */
  approvalStatus?: string;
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
   * Sample User
   */
  bizOwnerName?: string;
  /**
   * @remarks
   * The identifier of the business division to which the entity belongs. This value can be used to limit the scope of list queries.
   * 
   * @example
   * 7306990012783552
   */
  bizUnitId?: number;
  /**
   * @remarks
   * The Chinese name of the business entity, used for display in the console. For the English name, see Name.
   * 
   * @example
   * 支付事件
   */
  cn?: string;
  /**
   * @remarks
   * The identifier of the data domain to which the entity belongs. This value is used separately from the business division ID.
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
   * Sample User
   */
  dataOwnerName?: string;
  /**
   * @remarks
   * The description of the business meaning or usage instructions for the business entity. This value can be empty if not specified.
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
   * Sample User
   */
  lastModifierName?: string;
  /**
   * @remarks
   * The English name of the business entity. To display the Chinese name, use Cn.
   * 
   * @example
   * c21c3ac0aof
   */
  name?: string;
  /**
   * @remarks
   * Valid values: SUBMITTED: Submitted. APPROVING: Under approval. PUBLISHED: Online. REJECT: Rejected.
   * 
   * @example
   * PUBLISHED
   */
  onlineStatus?: string;
  /**
   * @remarks
   * The user identifier of the person responsible for daily O&M.
   * 
   * @example
   * 10004
   */
  opsOwner?: string;
  /**
   * @remarks
   * The display name of the O&M owner for this record. To identify the user, use OpsOwner.
   * 
   * @example
   * Sample User
   */
  opsOwnerName?: string;
  /**
   * @remarks
   * The user identifier of the current owner. This may differ from the creator after a personnel change.
   * 
   * @example
   * 10001
   */
  owner?: string;
  /**
   * @remarks
   * The display name of the owner for this record. To identify the user, use Owner.
   * 
   * @example
   * Sample User
   */
  ownerName?: string;
  /**
   * @remarks
   * Valid values: 0: Draft. 1: Submitting. 2: Submitted. 100: Developing. 200: Publishing. 201: Published. For the online status, see OnlineStatus.
   * 
   * @example
   * 201
   */
  status?: number;
  /**
   * @remarks
   * For business objects, valid values are NORMAL: Normal, ENUM: Enumeration, VIRTUAL: Virtual, and HIERARCHY: Hierarchy. For business activities, valid values are BIZ_EVENT: Event, BIZ_SNAPSHOT: Snapshot, and BIZ_PROCESS: Process.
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
   * Valid values: BIZ_OBJECT: Business object. BIZ_PROCESS: Business activity. For specific subtypes, see SubdividedType.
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

export class GetBizConditionVersionResponseBodyDataDataDomain extends $dara.Model {
  /**
   * @remarks
   * The English abbreviation configured for the data domain. This abbreviation can be used to identify the data domain part in a name.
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
   * Sample User
   */
  bizOwnerName?: string;
  /**
   * @remarks
   * The identifier of the business division to which the entity belongs. This value can be used to limit the scope of list queries.
   * 
   * @example
   * 7306990012783552
   */
  bizUnitId?: number;
  /**
   * @remarks
   * The Chinese name used to display the data domain in the user interface. For the corresponding English name, see Name.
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
   * The Chinese path that includes the parent data domains.
   * 
   * @example
   * 交易/支付
   */
  fullCn?: string;
  /**
   * @remarks
   * The English path that includes the parent data domains.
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
   * Sample User
   */
  lastModifierName?: string;
  /**
   * @remarks
   * The English name that identifies the data domain. To display the Chinese name, use Cn.
   * 
   * @example
   * c21c3ac0a
   */
  name?: string;
  /**
   * @remarks
   * The user identifier of the person responsible for daily O&M.
   * 
   * @example
   * 10004
   */
  opsOwner?: string;
  /**
   * @remarks
   * The display name of the O&M owner for this record. To identify the user, use OpsOwner.
   * 
   * @example
   * Sample User
   */
  opsOwnerName?: string;
  /**
   * @remarks
   * The user identifier of the current owner. This may differ from the creator after a personnel change.
   * 
   * @example
   * 10001
   */
  owner?: string;
  /**
   * @remarks
   * The display name of the owner for this record. To identify the user, use Owner.
   * 
   * @example
   * Sample User
   */
  ownerName?: string;
  /**
   * @remarks
   * Points to the direct parent when building the data domain hierarchy. The top level may not have a parent.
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

export class GetBizConditionVersionResponseBodyDataVersionDTO extends $dara.Model {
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
   * Indicates whether this version has a publication record. You must still specify the version number to view the version content.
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
   * The ID of the version record. Use ModelId and Version when querying the version details.
   * 
   * @example
   * 902
   */
  id?: number;
  /**
   * @remarks
   * The modeling object ID corresponding to the current version. Pass this value as Id when querying the version details.
   * 
   * @example
   * 223535
   */
  modelId?: number;
  /**
   * @remarks
   * The value is BIZ_CONDITION, which indicates that the version is subject to business constraints.
   * 
   * @example
   * BIZ_CONDITION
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
   * The identifier of the user who generated the version.
   * 
   * @example
   * 10001
   */
  userId?: string;
  /**
   * @remarks
   * The display name of the user who generated the version.
   * 
   * @example
   * Sample User
   */
  userName?: string;
  /**
   * @remarks
   * If this version is selected, pass the field value as a string to the ModelVersion parameter of the corresponding version details API.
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

export class GetBizConditionVersionResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The filter condition that includes data in statistics when met. For composite filters, you can view the relationships in the itemized logic tree.
   * 
   * @example
   * fct_c21c3ac0af.rpc_amount>0
   */
  adjunctWordLogic?: string;
  /**
   * @remarks
   * The filter logic organized by computing period. For basic filters, view the filter expression. For composite filters, view the parent filter ID and the composite logic tree.
   */
  bizConditionLogics?: GetBizConditionVersionResponseBodyDataBizConditionLogics[];
  /**
   * @remarks
   * The business filter type. Valid values: 0 for basic business filter, and 2 for composite business filter. In legacy data, 1 indicates a derived business filter.
   * 
   * @example
   * 0
   */
  bizConditionType?: number;
  /**
   * @remarks
   * The information about the associated business entity. Type distinguishes between business objects and business activities, and SubdividedType provides the subdivided type.
   */
  bizEntity?: GetBizConditionVersionResponseBodyDataBizEntity;
  /**
   * @remarks
   * The identifier of the associated business object or business activity. For the entity category, see BizEntity.Type.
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
   * Sample User
   */
  bizOwnerName?: string;
  /**
   * @remarks
   * The Chinese name used to display the business unit. To query the business unit, use BizUnitId.
   * 
   * @example
   * 交易
   */
  bizUnitCn?: string;
  /**
   * @remarks
   * The identifier of the business division to which the entity belongs. This value can be used to limit the scope of list queries.
   * 
   * @example
   * 7306990012783552
   */
  bizUnitId?: number;
  /**
   * @remarks
   * The Chinese name used to display the business qualifier in the user interface. For the corresponding English name, see Name.
   * 
   * @example
   * 有效支付
   */
  cn?: string;
  /**
   * @remarks
   * The information about the data domain to which the entity belongs, including the identifier and name of the current level and the identifier of the parent data domain. This information can be used to locate the business ownership.
   */
  dataDomain?: GetBizConditionVersionResponseBodyDataDataDomain;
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
   * Sample User
   */
  dataOwnerName?: string;
  /**
   * @remarks
   * Records the business meaning or usage instructions of the business condition. This field can be empty if not specified.
   * 
   * @example
   * Valid payment description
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
   * The object ID used to query the details of the business condition. Pass this value to the Id parameter of GetBizCondition.
   * 
   * @example
   * 223535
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
   * Sample User
   */
  lastModifierName?: string;
  /**
   * @remarks
   * Indicates whether calculation logic is configured. If the value is true, view the itemized logic by period. If the value is false, same-source queries may not have available groups.
   * 
   * @example
   * true
   */
  logicSwitch?: boolean;
  /**
   * @remarks
   * Select GetDimTable or GetFactTable based on ModelType, and pass this value as ModelId. Composite logic may not have a single source.
   * 
   * @example
   * 223390
   */
  modelId?: number;
  /**
   * @remarks
   * The type of the source logical table. Valid values: DIM for dimension table, and DWD for fact table. This parameter is used to select the source details API operation.
   * 
   * @example
   * DWD
   */
  modelType?: string;
  /**
   * @remarks
   * The English name of the business condition. To display the Chinese name, read the Cn field.
   * 
   * @example
   * c21c3ac0ay
   */
  name?: string;
  /**
   * @remarks
   * The user identifier of the person responsible for daily O&M.
   * 
   * @example
   * 10004
   */
  opsOwner?: string;
  /**
   * @remarks
   * The display name of the O&M owner for this record. To identify the user, use OpsOwner.
   * 
   * @example
   * Sample User
   */
  opsOwnerName?: string;
  /**
   * @remarks
   * The user identifier of the current owner. This may differ from the creator after a personnel change.
   * 
   * @example
   * 10001
   */
  owner?: string;
  /**
   * @remarks
   * The display name of the owner for this record. To identify the user, use Owner.
   * 
   * @example
   * Sample User
   */
  ownerName?: string;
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
   * The ID of the project to which the object belongs. Pass this value together with Env when querying the object.
   * 
   * @example
   * 7308813864180736
   */
  projectId?: number;
  /**
   * @remarks
   * The English name of the project to which the object belongs. Use the corresponding project ID when calling the details API operation.
   * 
   * @example
   * odps_project
   */
  projectName?: string;
  /**
   * @remarks
   * The project to which the source logical table belongs. Use this value together with ModelId when querying the source table.
   * 
   * @example
   * 7308813864180736
   */
  sourceModelProjectId?: number;
  /**
   * @remarks
   * The source path and attribute name of the logical reference. This field can be empty if no path is involved.
   * 
   * @example
   * fct_c21c3ac0af.dim_c21c3ac0an.c21c3ac0aon_id
   */
  sourcePathAttribute?: string;
  /**
   * @remarks
   * The development status. Valid values:
   * - 0: Draft.
   * - 1: Submitting.
   * - 2: Submitted.
   * - 100: Developing.
   * Objects submitted in the development environment must be separately published to the production environment.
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
   * The list of attributes referenced in the calculation expression. This list is used to verify logical attribute dependencies.
   */
  usedAttributes?: string[];
  /**
   * @remarks
   * The list of field names referenced in the calculation expression. The field names may contain the source table prefix, such as fct_c21c3ac0af.rpc_amount.
   */
  usedFields?: string[];
  /**
   * @remarks
   * The version record selected for the current query. Version is the submitted version number, and ModelId is the modeling object ID.
   */
  versionDTO?: GetBizConditionVersionResponseBodyDataVersionDTO;
  static names(): { [key: string]: string } {
    return {
      adjunctWordLogic: 'AdjunctWordLogic',
      bizConditionLogics: 'BizConditionLogics',
      bizConditionType: 'BizConditionType',
      bizEntity: 'BizEntity',
      bizEntityId: 'BizEntityId',
      bizEntityType: 'BizEntityType',
      bizOwner: 'BizOwner',
      bizOwnerName: 'BizOwnerName',
      bizUnitCn: 'BizUnitCn',
      bizUnitId: 'BizUnitId',
      cn: 'Cn',
      dataDomain: 'DataDomain',
      dataOwner: 'DataOwner',
      dataOwnerName: 'DataOwnerName',
      des: 'Des',
      gmtCreate: 'GmtCreate',
      gmtModified: 'GmtModified',
      id: 'Id',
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
      projectCn: 'ProjectCn',
      projectId: 'ProjectId',
      projectName: 'ProjectName',
      sourceModelProjectId: 'SourceModelProjectId',
      sourcePathAttribute: 'SourcePathAttribute',
      status: 'Status',
      tenantId: 'TenantId',
      usedAttributes: 'UsedAttributes',
      usedFields: 'UsedFields',
      versionDTO: 'VersionDTO',
    };
  }

  static types(): { [key: string]: any } {
    return {
      adjunctWordLogic: 'string',
      bizConditionLogics: { 'type': 'array', 'itemType': GetBizConditionVersionResponseBodyDataBizConditionLogics },
      bizConditionType: 'number',
      bizEntity: GetBizConditionVersionResponseBodyDataBizEntity,
      bizEntityId: 'number',
      bizEntityType: 'number',
      bizOwner: 'string',
      bizOwnerName: 'string',
      bizUnitCn: 'string',
      bizUnitId: 'number',
      cn: 'string',
      dataDomain: GetBizConditionVersionResponseBodyDataDataDomain,
      dataOwner: 'string',
      dataOwnerName: 'string',
      des: 'string',
      gmtCreate: 'string',
      gmtModified: 'string',
      id: 'number',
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
      projectCn: 'string',
      projectId: 'number',
      projectName: 'string',
      sourceModelProjectId: 'number',
      sourcePathAttribute: 'string',
      status: 'number',
      tenantId: 'number',
      usedAttributes: { 'type': 'array', 'itemType': 'string' },
      usedFields: { 'type': 'array', 'itemType': 'string' },
      versionDTO: GetBizConditionVersionResponseBodyDataVersionDTO,
    };
  }

  validate() {
    if(Array.isArray(this.bizConditionLogics)) {
      $dara.Model.validateArray(this.bizConditionLogics);
    }
    if(this.bizEntity && typeof (this.bizEntity as any).validate === 'function') {
      (this.bizEntity as any).validate();
    }
    if(this.dataDomain && typeof (this.dataDomain as any).validate === 'function') {
      (this.dataDomain as any).validate();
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

export class GetBizConditionVersionResponseBody extends $dara.Model {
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
   * The snapshot and version information of the business filter for a specified version. For the version number, see VersionDTO.Version.
   */
  data?: GetBizConditionVersionResponseBodyData;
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
      data: GetBizConditionVersionResponseBodyData,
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

