// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetAtomicIndexResponseBodyDataAtomicIndexLogics extends $dara.Model {
  /**
   * @remarks
   * The ID of the associated atomic metric.
   * 
   * @example
   * 123
   */
  atomIndexId?: number;
  /**
   * @remarks
   * The calculation logic of the atomic metric.
   * 
   * @example
   * test
   */
  atomIndexLogic?: string;
  /**
   * @remarks
   * The calculation logic of the atomic metric represented by the business unit and name.
   * 
   * @example
   * test
   */
  atomIndexLogicByBizUnitAndName?: string;
  /**
   * @remarks
   * The calculation logic of the atomic metric represented by the name.
   * 
   * @example
   * test
   */
  atomIndexLogicByName?: string;
  /**
   * @remarks
   * The name of the time column for the business process.
   * 
   * @example
   * col01
   */
  bizProcessTimeColumnName?: string;
  /**
   * @remarks
   * The ID of the calculation logic.
   * 
   * @example
   * 12791683
   */
  id?: number;
  /**
   * @remarks
   * Specifies whether the calculation logic is accumulative.
   * 
   * @example
   * true
   */
  isAccSum?: boolean;
  /**
   * @remarks
   * The list of source IDs for the calculation logic.
   */
  logicSourceIds?: number[];
  /**
   * @remarks
   * The ID of the source model for the calculation logic.
   * 
   * @example
   * 1978
   */
  modelId?: number;
  /**
   * @remarks
   * The name of the source model for the calculation logic.
   * 
   * @example
   * tf-testacc-name82671
   */
  modelName?: string;
  /**
   * @remarks
   * The ID of the project to which the source model of the calculation logic belongs.
   * 
   * @example
   * 2928938
   */
  modelProjectId?: number;
  /**
   * @remarks
   * The type of the source model for the calculation logic.
   * 
   * @example
   * 55
   */
  modelType?: string;
  /**
   * @remarks
   * The list of parent atomic metric IDs.
   */
  parentAtomicIndexIds?: number[];
  /**
   * @remarks
   * The code of the period type corresponding to the calculation logic.
   * 
   * @example
   * 1
   */
  periodType?: number;
  /**
   * @remarks
   * The source attribute path of the calculation logic.
   * 
   * @example
   * fct_c21c3ac0af.dim_c21c3ac0an.c21c3ac0aon_id
   */
  sourcePathAttribute?: string;
  /**
   * @remarks
   * The ID of the time column for the calculation logic.
   * 
   * @example
   * 302
   */
  timeColumn?: number;
  /**
   * @remarks
   * The name of the time column for the calculation logic.
   * 
   * @example
   * pay_time
   */
  timeColumnName?: string;
  /**
   * @remarks
   * The format of the time column for the calculation logic.
   * 
   * @example
   * yyyyMMdd
   */
  timeFormat?: string;
  /**
   * @remarks
   * The list of attributes used by the calculation logic.
   */
  usedAttributes?: string[];
  /**
   * @remarks
   * The list of fields used by the calculation logic.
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

export class GetAtomicIndexResponseBodyDataBizEntity extends $dara.Model {
  /**
   * @remarks
   * The approval process ID.
   * 
   * @example
   * 901
   */
  approvalProcessId?: string;
  /**
   * @remarks
   * The approval status.
   * 
   * @example
   * INIT
   */
  approvalStatus?: string;
  /**
   * @remarks
   * The identifier of the business owner.
   * 
   * @example
   * 10002
   */
  bizOwner?: string;
  /**
   * @remarks
   * The name of the business owner.
   * 
   * @example
   * Sample user
   */
  bizOwnerName?: string;
  /**
   * @remarks
   * The ID of the associated business unit.
   * 
   * @example
   * 7306990012783552
   */
  bizUnitId?: number;
  /**
   * @remarks
   * The Chinese name of the business entity.
   * 
   * @example
   * 支付事件
   */
  cn?: string;
  /**
   * @remarks
   * The ID of the data domain to which the business entity belongs.
   * 
   * @example
   * 214510
   */
  dataDomainId?: number;
  /**
   * @remarks
   * The identifier of the data owner.
   * 
   * @example
   * 10003
   */
  dataOwner?: string;
  /**
   * @remarks
   * The name of the data owner.
   * 
   * @example
   * Sample user
   */
  dataOwnerName?: string;
  /**
   * @remarks
   * The description of the business entity.
   * 
   * @example
   * Payment event description
   */
  des?: string;
  /**
   * @remarks
   * The creation time.
   * 
   * @example
   * 2026-12-18 10:00:00
   */
  gmtCreate?: string;
  /**
   * @remarks
   * The last modification time.
   * 
   * @example
   * 2026-12-18 10:15:00
   */
  gmtModified?: string;
  /**
   * @remarks
   * The ID of the business entity.
   * 
   * @example
   * 223386
   */
  id?: number;
  /**
   * @remarks
   * The identifier of the last modifier.
   * 
   * @example
   * 10001
   */
  lastModifier?: string;
  /**
   * @remarks
   * The name of the last modifier.
   * 
   * @example
   * Sample user
   */
  lastModifierName?: string;
  /**
   * @remarks
   * The name of the business entity.
   * 
   * @example
   * c21c3ac0aof
   */
  name?: string;
  /**
   * @remarks
   * The online status of the business entity.
   * 
   * @example
   * PUBLISHED
   */
  onlineStatus?: string;
  /**
   * @remarks
   * The identifier of the O&M owner.
   * 
   * @example
   * 10004
   */
  opsOwner?: string;
  /**
   * @remarks
   * The name of the O&M owner.
   * 
   * @example
   * Sample user
   */
  opsOwnerName?: string;
  /**
   * @remarks
   * The identifier of the owner.
   * 
   * @example
   * 10001
   */
  owner?: string;
  /**
   * @remarks
   * The name of the owner.
   * 
   * @example
   * Sample user
   */
  ownerName?: string;
  /**
   * @remarks
   * The status code of the business entity.
   * 
   * @example
   * 201
   */
  status?: number;
  /**
   * @remarks
   * The subdivided type of the business entity.
   * 
   * @example
   * BIZ_EVENT
   */
  subdividedType?: string;
  /**
   * @remarks
   * The ID of the tenant.
   * 
   * @example
   * 10001
   */
  tenantId?: number;
  /**
   * @remarks
   * The type of the business entity.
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

export class GetAtomicIndexResponseBodyDataDataDomain extends $dara.Model {
  /**
   * @remarks
   * The abbreviation of the data domain.
   * 
   * @example
   * trd
   */
  abbreviation?: string;
  /**
   * @remarks
   * The identifier of the business owner.
   * 
   * @example
   * 10002
   */
  bizOwner?: string;
  /**
   * @remarks
   * The name of the business owner.
   * 
   * @example
   * Sample user
   */
  bizOwnerName?: string;
  /**
   * @remarks
   * The ID of the associated business unit.
   * 
   * @example
   * 7306990012783552
   */
  bizUnitId?: number;
  /**
   * @remarks
   * The Chinese name of the data domain.
   * 
   * @example
   * 交易
   */
  cn?: string;
  /**
   * @remarks
   * The identifier of the data owner.
   * 
   * @example
   * 10003
   */
  dataOwner?: string;
  /**
   * @remarks
   * The name of the data owner.
   * 
   * @example
   * Sample user
   */
  dataOwnerName?: string;
  /**
   * @remarks
   * The description of the data domain.
   * 
   * @example
   * Transaction description
   */
  des?: string;
  /**
   * @remarks
   * The full Chinese name of the data domain.
   * 
   * @example
   * 交易/支付
   */
  fullCn?: string;
  /**
   * @remarks
   * The full name of the data domain.
   * 
   * @example
   * trade/payment
   */
  fullName?: string;
  /**
   * @remarks
   * The creation time.
   * 
   * @example
   * 2026-12-18 10:00:00
   */
  gmtCreate?: string;
  /**
   * @remarks
   * The last modification time.
   * 
   * @example
   * 2026-12-18 10:15:00
   */
  gmtModified?: string;
  /**
   * @remarks
   * The data domain ID.
   * 
   * @example
   * 214510
   */
  id?: number;
  /**
   * @remarks
   * The identifier of the last modifier.
   * 
   * @example
   * 10001
   */
  lastModifier?: string;
  /**
   * @remarks
   * The name of the last modifier.
   * 
   * @example
   * Sample user
   */
  lastModifierName?: string;
  /**
   * @remarks
   * The name of the data endpoint.
   * 
   * @example
   * c21c3ac0a
   */
  name?: string;
  /**
   * @remarks
   * The identifier of the O&M owner.
   * 
   * @example
   * 10004
   */
  opsOwner?: string;
  /**
   * @remarks
   * The name of the O&M owner.
   * 
   * @example
   * Sample user
   */
  opsOwnerName?: string;
  /**
   * @remarks
   * The identifier of the owner.
   * 
   * @example
   * 10001
   */
  owner?: string;
  /**
   * @remarks
   * The name of the owner.
   * 
   * @example
   * Sample user
   */
  ownerName?: string;
  /**
   * @remarks
   * The ID of the parent data domain.
   * 
   * @example
   * 102
   */
  parentDataDomainId?: number;
  /**
   * @remarks
   * The ID of the tenant.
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

export class GetAtomicIndexResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The approval ID.
   * 
   * @example
   * 123
   */
  approvalProcessId?: number;
  /**
   * @remarks
   * The approval status.
   * 
   * @example
   * INIT
   */
  approvalStatus?: string;
  /**
   * @remarks
   * The calculation logic of the atomic metric.
   * 
   * @example
   * test
   */
  atomIndexLogic?: string;
  /**
   * @remarks
   * The atomic metric type. Valid values: PROTO (atomic metric) and DERIVED (derived atomic metric).
   * 
   * @example
   * PROTO
   */
  atomIndexType?: string;
  /**
   * @remarks
   * The list of calculation logics for each period of the atomic metric.
   */
  atomicIndexLogics?: GetAtomicIndexResponseBodyDataAtomicIndexLogics[];
  /**
   * @remarks
   * The business entity to which the atomic metric belongs.
   */
  bizEntity?: GetAtomicIndexResponseBodyDataBizEntity;
  /**
   * @remarks
   * The ID of the associated business entity.
   * 
   * @example
   * 223386
   */
  bizEntityId?: number;
  /**
   * @remarks
   * The identifier of the business owner.
   * 
   * @example
   * 10002
   */
  bizOwner?: string;
  /**
   * @remarks
   * The name of the business owner.
   * 
   * @example
   * Sample user
   */
  bizOwnerName?: string;
  /**
   * @remarks
   * The Chinese name of the associated business unit.
   * 
   * @example
   * 交易
   */
  bizUnitCn?: string;
  /**
   * @remarks
   * The ID of the associated business unit.
   * 
   * @example
   * 7306990012783552
   */
  bizUnitId?: number;
  /**
   * @remarks
   * The name of the associated business unit.
   * 
   * @example
   * trade
   */
  bizUnitName?: string;
  /**
   * @remarks
   * The Chinese name of the atomic metric.
   * 
   * @example
   * 支付笔数
   */
  cn?: string;
  /**
   * @remarks
   * The data domain to which the atomic metric belongs.
   */
  dataDomain?: GetAtomicIndexResponseBodyDataDataDomain;
  /**
   * @remarks
   * The identifier of the data owner.
   * 
   * @example
   * 10003
   */
  dataOwner?: string;
  /**
   * @remarks
   * The name of the data owner.
   * 
   * @example
   * Sample user
   */
  dataOwnerName?: string;
  /**
   * @remarks
   * The data type of the atomic metric.
   * 
   * @example
   * BIGINT
   */
  dataType?: string;
  /**
   * @remarks
   * The description of the atomic metric.
   * 
   * @example
   * Description of payment count
   */
  des?: string;
  /**
   * @remarks
   * The creation time.
   * 
   * @example
   * 2026-12-18 10:00:00
   */
  gmtCreate?: string;
  /**
   * @remarks
   * The last modification time.
   * 
   * @example
   * 2026-12-18 10:15:00
   */
  gmtModified?: string;
  /**
   * @remarks
   * The ID of the atomic metric.
   * 
   * @example
   * 223528
   */
  id?: number;
  /**
   * @remarks
   * Specifies whether the atomic metric is accumulative.
   * 
   * @example
   * true
   */
  isAccSum?: boolean;
  /**
   * @remarks
   * The identifier of the last modifier.
   * 
   * @example
   * 10001
   */
  lastModifier?: string;
  /**
   * @remarks
   * The name of the last modifier.
   * 
   * @example
   * Sample user
   */
  lastModifierName?: string;
  /**
   * @remarks
   * The compute logic switch.
   * 
   * @example
   * true
   */
  logicSwitch?: boolean;
  /**
   * @remarks
   * The ID of the source model.
   * 
   * @example
   * 223390
   */
  modelId?: number;
  /**
   * @remarks
   * The type of the source model.
   * 
   * @example
   * DWD
   */
  modelType?: string;
  /**
   * @remarks
   * The name of the atomic metric.
   * 
   * @example
   * c21c3ac0aa
   */
  name?: string;
  /**
   * @remarks
   * The identifier of the O&M owner.
   * 
   * @example
   * 10004
   */
  opsOwner?: string;
  /**
   * @remarks
   * The name of the O&M owner.
   * 
   * @example
   * Sample user
   */
  opsOwnerName?: string;
  /**
   * @remarks
   * The identifier of the owner.
   * 
   * @example
   * 10001
   */
  owner?: string;
  /**
   * @remarks
   * The name of the owner.
   * 
   * @example
   * Sample user
   */
  ownerName?: string;
  /**
   * @remarks
   * The list of parent atomic metric IDs.
   */
  parentIds?: number[];
  /**
   * @remarks
   * The list of period type codes for the atomic metric.
   */
  periodTypes?: number[];
  /**
   * @remarks
   * The Chinese name of the associated project.
   * 
   * @example
   * Transaction development project
   */
  projectCn?: string;
  /**
   * @remarks
   * The ID of the associated project.
   * 
   * @example
   * 7308813864180736
   */
  projectId?: number;
  /**
   * @remarks
   * The name of the associated project.
   * 
   * @example
   * odps_project
   */
  projectName?: string;
  /**
   * @remarks
   * The ID of the project to which the source model belongs.
   * 
   * @example
   * 7308813864180736
   */
  sourceModelProjectId?: number;
  /**
   * @remarks
   * The source attribute path.
   * 
   * @example
   * fct_c21c3ac0af.dim_c21c3ac0an.c21c3ac0aon_id
   */
  sourcePathAttribute?: string;
  /**
   * @remarks
   * The status code of the atomic metric.
   * 
   * @example
   * 2
   */
  status?: number;
  /**
   * @remarks
   * The ID of the tenant.
   * 
   * @example
   * 10001
   */
  tenantId?: number;
  /**
   * @remarks
   * The attribute ID of the time column.
   * 
   * @example
   * 302
   */
  timeColAttributeId?: number;
  /**
   * @remarks
   * The format of the time column.
   * 
   * @example
   * yyyyMMdd
   */
  timeColFormat?: string;
  /**
   * @remarks
   * The ID of the measurement unit.
   * 
   * @example
   * 8010
   */
  unitId?: number;
  /**
   * @remarks
   * The name of the measurement unit.
   * 
   * @example
   * Yuan
   */
  unitName?: string;
  /**
   * @remarks
   * The measurement unit type code.
   * 
   * @example
   * 0
   */
  unitType?: number;
  /**
   * @remarks
   * The list of attributes used by the atomic metric.
   */
  usedAttributes?: string[];
  /**
   * @remarks
   * The list of fields used by the atomic metric.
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
      atomicIndexLogics: { 'type': 'array', 'itemType': GetAtomicIndexResponseBodyDataAtomicIndexLogics },
      bizEntity: GetAtomicIndexResponseBodyDataBizEntity,
      bizEntityId: 'number',
      bizOwner: 'string',
      bizOwnerName: 'string',
      bizUnitCn: 'string',
      bizUnitId: 'number',
      bizUnitName: 'string',
      cn: 'string',
      dataDomain: GetAtomicIndexResponseBodyDataDataDomain,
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

export class GetAtomicIndexResponseBody extends $dara.Model {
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
   * The atomic metric details.
   */
  data?: GetAtomicIndexResponseBodyData;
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
   * 
   * @example
   * true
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
      data: GetAtomicIndexResponseBodyData,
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

