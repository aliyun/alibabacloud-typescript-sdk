// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetBizConditionResponseBodyDataBizConditionLogics extends $dara.Model {
  /**
   * @remarks
   * The filter condition applied to statistics when met. For composite conditions, refer to the itemized logic tree for relationships.
   * 
   * @example
   * fct_c21c3ac0af.rpc_amount>0
   */
  adjunctWordLogic?: string;
  /**
   * @remarks
   * A legacy reserved field. This value is not mapped for the current itemized logic. To query referenced business conditions, use ParentBizConditionIds or LogicSourceIds.
   * 
   * @example
   * 701
   */
  adjunctWordLogicId?: string;
  /**
   * @remarks
   * The business condition associated with the current logic. Pass this value as the Id parameter to GetBizCondition when querying conditions.
   * 
   * @example
   * 223535
   */
  bizConditionId?: number;
  /**
   * @remarks
   * The nested relationship of composite conditions, returned as a JSON string. Parse it first, and then view the referenced conditions and logical relationships by branch.
   * 
   * @example
   * {"relation":"OR","subLogics":[{"relation":"EXPRESSION","bizConditionName":"c21c3ac0ax","subLogics":[]},{"relation":"EXPRESSION","bizConditionName":"c21c3ac0ay","subLogics":[]}]}
   */
  bizConditionLogicTreeJson?: string;
  /**
   * @remarks
   * Distinguishes multiple calculation logics of the same object. This cannot be used as the ID of the object itself.
   * 
   * @example
   * 223536
   */
  id?: number;
  /**
   * @remarks
   * The list of business condition IDs directly referenced by the calculation logic. You can query each item by using GetBizCondition.
   */
  logicSourceIds?: number[];
  /**
   * @remarks
   * Select GetDimTable or GetFactTable based on ModelType and pass this value as ModelId. Composite logic may not have a single source.
   * 
   * @example
   * 223390
   */
  modelId?: number;
  /**
   * @remarks
   * The name of the source table used by the current calculation logic. Combine with ModelProjectId for cross-project positioning.
   * 
   * @example
   * fct_c21c3ac0af
   */
  modelName?: string;
  /**
   * @remarks
   * The ProjectId used when querying the table referenced by this logic. This may differ from the project to which the metric or condition belongs.
   * 
   * @example
   * 7308813864180736
   */
  modelProjectId?: number;
  /**
   * @remarks
   * DIM indicates a dimension table, and DWD indicates a fact table. Used to select the source details API operation.
   * 
   * @example
   * DWD
   */
  modelType?: string;
  /**
   * @remarks
   * The list of business condition IDs referenced by the composite logic. You can pass each item as the Id parameter to GetBizCondition to query the condition.
   */
  parentBizConditionIds?: number[];
  /**
   * @remarks
   * 1 indicates day, 2 indicates hour, and 3 indicates minute. Select the corresponding calculation logic based on the period.
   * 
   * @example
   * 1
   */
  periodType?: number;
  /**
   * @remarks
   * A legacy field. This value is not populated for the current itemized logic. To view overall dependencies, read SourcePathAttribute on the business condition object.
   * 
   * @example
   * fct_c21c3ac0af.dim_c21c3ac0an.c21c3ac0aon_id
   */
  sourcePathAttribute?: string;
  /**
   * @remarks
   * A legacy field. This value is not populated for the current itemized logic. To view overall dependencies, read UsedAttributes on the business condition object.
   */
  usedAttributes?: string[];
  /**
   * @remarks
   * A legacy field. This value is not populated for the current itemized logic. To view overall dependencies, read UsedFields on the business condition object.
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

export class GetBizConditionResponseBodyDataBizEntity extends $dara.Model {
  /**
   * @remarks
   * The flow instance identity associated after entering the approval flow. This can be empty if no approval is initiated.
   * 
   * @example
   * 901
   */
  approvalProcessId?: string;
  /**
   * @remarks
   * Returned when an approval record exists. Valid values: INIT: Initial. APPROVING: Approving. AGREE: Approved. REJECT: Rejected. FAILED: Failed. REVOKE: Revoked.
   * 
   * @example
   * INIT
   */
  approvalStatus?: string;
  /**
   * @remarks
   * The identifier of the user responsible for the business caliber.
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
   * The identifier of the business unit to which it belongs. This can be used to limit the list query scope.
   * 
   * @example
   * 7306990012783552
   */
  bizUnitId?: number;
  /**
   * @remarks
   * Used to display the business entity in the UI. For the English name, see Name.
   * 
   * @example
   * 支付事件
   */
  cn?: string;
  /**
   * @remarks
   * Used to identify the data domain to which it belongs. This is used separately from the business unit ID.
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
   * Records the business meaning or usage instructions of the business entity. This can be empty if not filled in.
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
   * The display name of the last modifier for this record. Use LastModifier to identify the user.
   * 
   * @example
   * Sample user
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
   * The online status. Valid values: SUBMITTED: Submitted. APPROVING: Under approval. PUBLISHED: Online. REJECT: Rejected.
   * 
   * @example
   * PUBLISHED
   */
  onlineStatus?: string;
  /**
   * @remarks
   * The user identifier of the owner responsible for daily O&M.
   * 
   * @example
   * 10004
   */
  opsOwner?: string;
  /**
   * @remarks
   * The display name of the O&M owner for the record. To identify the user, use OpsOwner.
   * 
   * @example
   * Sample user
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
   * The display name of the owner for the record. To identify the user, use Owner.
   * 
   * @example
   * Sample user
   */
  ownerName?: string;
  /**
   * @remarks
   * The status of the business entity. Valid values: 0: Draft. 1: Submitting. 2: Submitted. 100: Developing. 200: Publishing. 201: Published. For the online status, refer to OnlineStatus.
   * 
   * @example
   * 201
   */
  status?: number;
  /**
   * @remarks
   * The subdivided type of the entity. Business objects include NORMAL, ENUM, VIRTUAL, and HIERARCHY. Business activities include BIZ_EVENT, BIZ_SNAPSHOT, and BIZ_PROCESS.
   * 
   * @example
   * BIZ_EVENT
   */
  subdividedType?: string;
  /**
   * @remarks
   * The identifier of the tenant to which the record belongs.
   * 
   * @example
   * 10001
   */
  tenantId?: number;
  /**
   * @remarks
   * The type of the business entity. BIZ_OBJECT indicates a business object, and BIZ_PROCESS indicates a business activity. For specific subtypes, refer to SubdividedType.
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

export class GetBizConditionResponseBodyDataDataDomain extends $dara.Model {
  /**
   * @remarks
   * The English abbreviation configured for the data domain. This can be used to identify the data domain part in a name.
   * 
   * @example
   * trd
   */
  abbreviation?: string;
  /**
   * @remarks
   * The identifier of the user responsible for the business caliber.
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
   * The identifier of the business unit to which it belongs. This can be used to limit the list query scope.
   * 
   * @example
   * 7306990012783552
   */
  bizUnitId?: number;
  /**
   * @remarks
   * The Chinese name of the data domain for display in the console. For the corresponding English name, refer to Name.
   * 
   * @example
   * Transaction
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
   * The identifier of the user who last modified this record.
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
   * The English name of the data domain. To display the Chinese name, use Cn.
   * 
   * @example
   * c21c3ac0a
   */
  name?: string;
  /**
   * @remarks
   * The user identifier of the owner responsible for daily O&M.
   * 
   * @example
   * 10004
   */
  opsOwner?: string;
  /**
   * @remarks
   * The display name of the O&M owner for the record. To identify the user, use OpsOwner.
   * 
   * @example
   * Sample user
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
   * The display name of the owner for the record. To identify the user, use Owner.
   * 
   * @example
   * Sample user
   */
  ownerName?: string;
  /**
   * @remarks
   * The ID of the direct parent data domain in the data domain hierarchy. Top-level domains may not have a parent.
   * 
   * @example
   * 102
   */
  parentDataDomainId?: number;
  /**
   * @remarks
   * The identifier of the tenant to which the record belongs.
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

export class GetBizConditionResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The filter condition applied to statistics when met. For composite conditions, refer to the itemized logic tree for relationships.
   * 
   * @example
   * fct_c21c3ac0af.rpc_amount>0
   */
  adjunctWordLogic?: string;
  /**
   * @remarks
   * The condition logic organized by calculation period. For basic conditions, view the filter expression. For composite conditions, view the parent condition ID and the composite logic tree.
   */
  bizConditionLogics?: GetBizConditionResponseBodyDataBizConditionLogics[];
  /**
   * @remarks
   * 0 indicates a basic business condition, and 2 indicates a composite business condition. In legacy data, 1 indicates a derived business condition.
   * 
   * @example
   * 0
   */
  bizConditionType?: number;
  /**
   * @remarks
   * The information about the associated business entity. Type distinguishes between business objects and business activities, and SubdividedType provides the subdivided type.
   */
  bizEntity?: GetBizConditionResponseBodyDataBizEntity;
  /**
   * @remarks
   * The identifier of the associated business object or business activity. For the entity type, refer to BizEntity.Type.
   * 
   * @example
   * 223386
   */
  bizEntityId?: number;
  /**
   * @remarks
   * The entity classification code in legacy records. This field may be empty. To distinguish between business objects and business activities, use BizEntity.Type.
   * 
   * @example
   * 1
   */
  bizEntityType?: number;
  /**
   * @remarks
   * The identifier of the user responsible for the business caliber.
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
   * The Chinese name of the business unit for display purposes. To query, use BizUnitId.
   * 
   * @example
   * Transaction
   */
  bizUnitCn?: string;
  /**
   * @remarks
   * The identifier of the business unit to which it belongs. This can be used to limit the list query scope.
   * 
   * @example
   * 7306990012783552
   */
  bizUnitId?: number;
  /**
   * @remarks
   * The Chinese name of the business qualifier for display in the console. For the corresponding English name, refer to Name.
   * 
   * @example
   * Valid payment
   */
  cn?: string;
  /**
   * @remarks
   * The information about the data domain to which the entity belongs, including the identifier and name of the current level and the identifier of the parent data domain. This can be used to determine business ownership.
   */
  dataDomain?: GetBizConditionResponseBodyDataDataDomain;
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
   * The description of the business condition, which records its business meaning or usage instructions. This field can be left empty.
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
   * The identifier of the user who last modified this record.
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
   * Specifies whether compute logic is configured. If the value is true, view the itemized logic by period. If the value is false, homogeneous queries may not have available groups.
   * 
   * @example
   * true
   */
  logicSwitch?: boolean;
  /**
   * @remarks
   * Select GetDimTable or GetFactTable based on ModelType and pass this value as ModelId. Composite logic may not have a single source.
   * 
   * @example
   * 223390
   */
  modelId?: number;
  /**
   * @remarks
   * DIM indicates a dimension table, and DWD indicates a fact table. Used to select the source details API operation.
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
   * The user identifier of the owner responsible for daily O&M.
   * 
   * @example
   * 10004
   */
  opsOwner?: string;
  /**
   * @remarks
   * The display name of the O&M owner for the record. To identify the user, use OpsOwner.
   * 
   * @example
   * Sample user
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
   * The display name of the owner for the record. To identify the user, use Owner.
   * 
   * @example
   * Sample user
   */
  ownerName?: string;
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
   * The ID of the project to which the object belongs. Pass this value together with Env when querying the object.
   * 
   * @example
   * 7308813864180736
   */
  projectId?: number;
  /**
   * @remarks
   * The English name of the project to which the object belongs. Use the corresponding project ID when calling the detail operation.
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
   * The identifier of the tenant to which the record belongs.
   * 
   * @example
   * 10001
   */
  tenantId?: number;
  /**
   * @remarks
   * The list of attributes referenced in the compute expression. This is used to verify logical attribute dependencies.
   */
  usedAttributes?: string[];
  /**
   * @remarks
   * The list of field names referenced in the compute expression. The field names may include the source table prefix, such as fct_c21c3ac0af.rpc_amount.
   */
  usedFields?: string[];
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
    };
  }

  static types(): { [key: string]: any } {
    return {
      adjunctWordLogic: 'string',
      bizConditionLogics: { 'type': 'array', 'itemType': GetBizConditionResponseBodyDataBizConditionLogics },
      bizConditionType: 'number',
      bizEntity: GetBizConditionResponseBodyDataBizEntity,
      bizEntityId: 'number',
      bizEntityType: 'number',
      bizOwner: 'string',
      bizOwnerName: 'string',
      bizUnitCn: 'string',
      bizUnitId: 'number',
      cn: 'string',
      dataDomain: GetBizConditionResponseBodyDataDataDomain,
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
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetBizConditionResponseBody extends $dara.Model {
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
   * The details of the business condition queried. The content is determined by Env and QueryDraft.
   */
  data?: GetBizConditionResponseBodyData;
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
      data: GetBizConditionResponseBodyData,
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

