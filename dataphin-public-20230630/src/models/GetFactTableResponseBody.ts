// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetFactTableResponseBodyDataAttributeListDimRelationDTOList extends $dara.Model {
  /**
   * @remarks
   * The default value for the association.
   * 
   * @example
   * -1
   */
  attributeDefaultValue?: string;
  /**
   * @remarks
   * The ID of the logical attribute.
   * 
   * @example
   * 201
   */
  attributeId?: number;
  /**
   * @remarks
   * The ID of the dimension to which it belongs.
   * 
   * @example
   * 223396
   */
  dimId?: number;
  /**
   * @remarks
   * Indicates whether a dependency exists.
   * 
   * @example
   * true
   */
  haveDenepency?: boolean;
  /**
   * @remarks
   * The ID of the referenced business object.
   * 
   * @example
   * 103
   */
  refBizObjectId?: number;
  /**
   * @remarks
   * The ID of the referenced dimension.
   * 
   * @example
   * 223396
   */
  refDimId?: number;
  /**
   * @remarks
   * The associated dimension role.
   * 
   * @example
   * buyer
   */
  refDimRole?: string;
  /**
   * @remarks
   * The Chinese name of the associated dimension role.
   * 
   * @example
   * Buyer
   */
  refDimRoleCn?: string;
  /**
   * @remarks
   * The mapping method for the dimension partition.
   * 
   * @example
   * TIME_ALIGN
   */
  refDimensionPartitionMappingType?: string;
  /**
   * @remarks
   * The handling method for unmatched associations.
   * 
   * @example
   * 0
   */
  relationType?: number;
  /**
   * @remarks
   * The ID of the tenant to which it belongs.
   * 
   * @example
   * 10001
   */
  tenantId?: number;
  static names(): { [key: string]: string } {
    return {
      attributeDefaultValue: 'AttributeDefaultValue',
      attributeId: 'AttributeId',
      dimId: 'DimId',
      haveDenepency: 'HaveDenepency',
      refBizObjectId: 'RefBizObjectId',
      refDimId: 'RefDimId',
      refDimRole: 'RefDimRole',
      refDimRoleCn: 'RefDimRoleCn',
      refDimensionPartitionMappingType: 'RefDimensionPartitionMappingType',
      relationType: 'RelationType',
      tenantId: 'TenantId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      attributeDefaultValue: 'string',
      attributeId: 'number',
      dimId: 'number',
      haveDenepency: 'boolean',
      refBizObjectId: 'number',
      refDimId: 'number',
      refDimRole: 'string',
      refDimRoleCn: 'string',
      refDimensionPartitionMappingType: 'string',
      relationType: 'number',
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

export class GetFactTableResponseBodyDataAttributeList extends $dara.Model {
  /**
   * @remarks
   * The data type of the field.
   * 
   * @example
   * BIGINT
   */
  attributeDataType?: string;
  /**
   * @remarks
   * Indicates whether the field is a partition field.
   * 
   * @example
   * false
   */
  attributeIsPartition?: boolean;
  /**
   * @remarks
   * The calculation logic of the field.
   * 
   * @example
   * src.id
   */
  attributeLogic?: string;
  /**
   * @remarks
   * The scope of the field.
   * 
   * @example
   * public
   */
  attributeScope?: string;
  /**
   * @remarks
   * The order of the field.
   * 
   * @example
   * 1
   */
  attributeSeq?: number;
  /**
   * @remarks
   * The code of the attribute type.
   * 
   * @example
   * 1
   */
  attributeType?: number;
  /**
   * @remarks
   * The ID of the business owner.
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
   * The ID of the business activity to which the event belongs.
   * 
   * @example
   * 223386
   */
  bizProcessId?: number;
  /**
   * @remarks
   * The Chinese name of the field.
   * 
   * @example
   * Payment number
   */
  cn?: string;
  /**
   * @remarks
   * The ID of the data owner.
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
   * The description of the field.
   * 
   * @example
   * Payment number description
   */
  des?: string;
  /**
   * @remarks
   * The list of dimension association information for the field.
   */
  dimRelationDTOList?: GetFactTableResponseBodyDataAttributeListDimRelationDTOList[];
  /**
   * @remarks
   * The dimension ID.
   * 
   * @example
   * 223396
   */
  dimensionId?: number;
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
   * Indicates whether a downstream dependency exists.
   * 
   * @example
   * false
   */
  hasChildDependence?: boolean;
  /**
   * @remarks
   * Indicates whether online attributes exist.
   * 
   * @example
   * true
   */
  hasOnline?: boolean;
  /**
   * @remarks
   * The popularity of the field.
   * 
   * @example
   * 1.5
   */
  hotVal?: number;
  /**
   * @remarks
   * The ID of the field.
   * 
   * @example
   * 223391
   */
  id?: number;
  /**
   * @remarks
   * Indicates whether the field is a foreign key.
   * 
   * @example
   * false
   */
  isFk?: boolean;
  /**
   * @remarks
   * Indicates whether the field has a non-null constraint.
   * 
   * @example
   * true
   */
  isNotNull?: boolean;
  /**
   * @remarks
   * Indicates whether the field is a physical field.
   * 
   * @example
   * true
   */
  isPhysical?: boolean;
  /**
   * @remarks
   * Indicates whether the field is a primary key.
   * 
   * @example
   * true
   */
  isPk?: boolean;
  /**
   * @remarks
   * Indicates whether the field is duplicated with the parent dimension.
   * 
   * @example
   * false
   */
  isRepeat?: boolean;
  /**
   * @remarks
   * Indicates whether the field has a unique constraint.
   * 
   * @example
   * true
   */
  isUnique?: boolean;
  /**
   * @remarks
   * The ID of the last modifier.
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
   * The ID of the model to which the field belongs.
   * 
   * @example
   * 223390
   */
  modelId?: number;
  /**
   * @remarks
   * The English name of the field.
   * 
   * @example
   * c21c3ac0aof_id
   */
  name?: string;
  /**
   * @remarks
   * The ID of the O&M owner.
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
   * The ID of the owner.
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
   * The partition sequence.
   * 
   * @example
   * 1
   */
  partitionSeq?: number;
  /**
   * @remarks
   * The time partition type.
   * 
   * @example
   * 1
   */
  partitionType?: number;
  /**
   * @remarks
   * Indicates whether the field is a recommended field.
   * 
   * @example
   * false
   */
  recommend?: boolean;
  /**
   * @remarks
   * The remark of the field.
   * 
   * @example
   * Associated by customer code
   */
  remark?: string;
  /**
   * @remarks
   * The validation status of the field.
   * 
   * @example
   * 1
   */
  status?: number;
  /**
   * @remarks
   * The name of the source table.
   * 
   * @example
   * s_res_geo
   */
  table?: string;
  /**
   * @remarks
   * The ID of the tenant to which it belongs.
   * 
   * @example
   * 10001
   */
  tenantId?: number;
  /**
   * @remarks
   * The dimension attribute type.
   * 
   * @example
   * 1
   */
  type?: number;
  static names(): { [key: string]: string } {
    return {
      attributeDataType: 'AttributeDataType',
      attributeIsPartition: 'AttributeIsPartition',
      attributeLogic: 'AttributeLogic',
      attributeScope: 'AttributeScope',
      attributeSeq: 'AttributeSeq',
      attributeType: 'AttributeType',
      bizOwner: 'BizOwner',
      bizOwnerName: 'BizOwnerName',
      bizProcessId: 'BizProcessId',
      cn: 'Cn',
      dataOwner: 'DataOwner',
      dataOwnerName: 'DataOwnerName',
      des: 'Des',
      dimRelationDTOList: 'DimRelationDTOList',
      dimensionId: 'DimensionId',
      gmtCreate: 'GmtCreate',
      gmtModified: 'GmtModified',
      hasChildDependence: 'HasChildDependence',
      hasOnline: 'HasOnline',
      hotVal: 'HotVal',
      id: 'Id',
      isFk: 'IsFk',
      isNotNull: 'IsNotNull',
      isPhysical: 'IsPhysical',
      isPk: 'IsPk',
      isRepeat: 'IsRepeat',
      isUnique: 'IsUnique',
      lastModifier: 'LastModifier',
      lastModifierName: 'LastModifierName',
      modelId: 'ModelId',
      name: 'Name',
      opsOwner: 'OpsOwner',
      opsOwnerName: 'OpsOwnerName',
      owner: 'Owner',
      ownerName: 'OwnerName',
      partitionSeq: 'PartitionSeq',
      partitionType: 'PartitionType',
      recommend: 'Recommend',
      remark: 'Remark',
      status: 'Status',
      table: 'Table',
      tenantId: 'TenantId',
      type: 'Type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      attributeDataType: 'string',
      attributeIsPartition: 'boolean',
      attributeLogic: 'string',
      attributeScope: 'string',
      attributeSeq: 'number',
      attributeType: 'number',
      bizOwner: 'string',
      bizOwnerName: 'string',
      bizProcessId: 'number',
      cn: 'string',
      dataOwner: 'string',
      dataOwnerName: 'string',
      des: 'string',
      dimRelationDTOList: { 'type': 'array', 'itemType': GetFactTableResponseBodyDataAttributeListDimRelationDTOList },
      dimensionId: 'number',
      gmtCreate: 'string',
      gmtModified: 'string',
      hasChildDependence: 'boolean',
      hasOnline: 'boolean',
      hotVal: 'number',
      id: 'number',
      isFk: 'boolean',
      isNotNull: 'boolean',
      isPhysical: 'boolean',
      isPk: 'boolean',
      isRepeat: 'boolean',
      isUnique: 'boolean',
      lastModifier: 'string',
      lastModifierName: 'string',
      modelId: 'number',
      name: 'string',
      opsOwner: 'string',
      opsOwnerName: 'string',
      owner: 'string',
      ownerName: 'string',
      partitionSeq: 'number',
      partitionType: 'number',
      recommend: 'boolean',
      remark: 'string',
      status: 'number',
      table: 'string',
      tenantId: 'number',
      type: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.dimRelationDTOList)) {
      $dara.Model.validateArray(this.dimRelationDTOList);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetFactTableResponseBodyDataFactTableDTOBizProcessDTOSContainedBizEvents extends $dara.Model {
  /**
   * @remarks
   * The ID of the approval process.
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
   * The business unit ID.
   * 
   * @example
   * 7306990012783552
   */
  bizUnitId?: number;
  /**
   * @remarks
   * The Chinese name of the contained business event.
   * 
   * @example
   * 支付
   */
  cn?: string;
  /**
   * @remarks
   * The data domain ID.
   * 
   * @example
   * 214510
   */
  dataDomainId?: number;
  /**
   * @remarks
   * Indicates whether the business event is being deleted.
   * 
   * @example
   * false
   */
  deleting?: boolean;
  /**
   * @remarks
   * The description of the contained business event.
   * 
   * @example
   * Payment description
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
   * The ID of the contained business event.
   * 
   * @example
   * 105
   */
  id?: number;
  /**
   * @remarks
   * The ID of the last modifier.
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
   * The English name of the contained business event.
   * 
   * @example
   * pay
   */
  name?: string;
  /**
   * @remarks
   * Indicates whether the business event is going offline.
   * 
   * @example
   * false
   */
  offlining?: boolean;
  /**
   * @remarks
   * The online status.
   * 
   * @example
   * PUBLISHED
   */
  onlineStatus?: string;
  /**
   * @remarks
   * The ID of the owner.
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
   * Indicates whether the business event is being published.
   * 
   * @example
   * false
   */
  publishing?: boolean;
  /**
   * @remarks
   * The status of the business entity.
   * 
   * @example
   * 201
   */
  status?: number;
  /**
   * @remarks
   * The subdivision type of the entity.
   * 
   * @example
   * BIZ_EVENT
   */
  subdividedType?: string;
  /**
   * @remarks
   * Indicates whether the business event is being submitted.
   * 
   * @example
   * false
   */
  submitting?: boolean;
  /**
   * @remarks
   * The ID of the tenant to which it belongs.
   * 
   * @example
   * 10001
   */
  tenantId?: number;
  /**
   * @remarks
   * The category of the business entity.
   * 
   * @example
   * BIZ_PROCESS
   */
  type?: string;
  static names(): { [key: string]: string } {
    return {
      approvalProcessId: 'ApprovalProcessId',
      approvalStatus: 'ApprovalStatus',
      bizUnitId: 'BizUnitId',
      cn: 'Cn',
      dataDomainId: 'DataDomainId',
      deleting: 'Deleting',
      des: 'Des',
      gmtCreate: 'GmtCreate',
      gmtModified: 'GmtModified',
      id: 'Id',
      lastModifier: 'LastModifier',
      lastModifierName: 'LastModifierName',
      name: 'Name',
      offlining: 'Offlining',
      onlineStatus: 'OnlineStatus',
      owner: 'Owner',
      ownerName: 'OwnerName',
      publishing: 'Publishing',
      status: 'Status',
      subdividedType: 'SubdividedType',
      submitting: 'Submitting',
      tenantId: 'TenantId',
      type: 'Type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      approvalProcessId: 'string',
      approvalStatus: 'string',
      bizUnitId: 'number',
      cn: 'string',
      dataDomainId: 'number',
      deleting: 'boolean',
      des: 'string',
      gmtCreate: 'string',
      gmtModified: 'string',
      id: 'number',
      lastModifier: 'string',
      lastModifierName: 'string',
      name: 'string',
      offlining: 'boolean',
      onlineStatus: 'string',
      owner: 'string',
      ownerName: 'string',
      publishing: 'boolean',
      status: 'number',
      subdividedType: 'string',
      submitting: 'boolean',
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

export class GetFactTableResponseBodyDataFactTableDTOBizProcessDTOSPrecursorBizProcesses extends $dara.Model {
  /**
   * @remarks
   * The ID of the approval process.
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
   * The business unit ID.
   * 
   * @example
   * 7306990012783552
   */
  bizUnitId?: number;
  /**
   * @remarks
   * The Chinese name of the precursor business process.
   * 
   * @example
   * 下单
   */
  cn?: string;
  /**
   * @remarks
   * The data domain ID.
   * 
   * @example
   * 214510
   */
  dataDomainId?: number;
  /**
   * @remarks
   * Indicates whether the business event is being deleted.
   * 
   * @example
   * false
   */
  deleting?: boolean;
  /**
   * @remarks
   * The description of the precursor business process.
   * 
   * @example
   * Order placement description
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
   * The ID of the precursor business process.
   * 
   * @example
   * 106
   */
  id?: number;
  /**
   * @remarks
   * The ID of the last modifier.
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
   * The English name of the precursor business process.
   * 
   * @example
   * order
   */
  name?: string;
  /**
   * @remarks
   * Indicates whether the business event is going offline.
   * 
   * @example
   * false
   */
  offlining?: boolean;
  /**
   * @remarks
   * The online status.
   * 
   * @example
   * PUBLISHED
   */
  onlineStatus?: string;
  /**
   * @remarks
   * The ID of the owner.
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
   * Indicates whether the business event is being published.
   * 
   * @example
   * false
   */
  publishing?: boolean;
  /**
   * @remarks
   * The status of the business entity.
   * 
   * @example
   * 201
   */
  status?: number;
  /**
   * @remarks
   * The subdivision type of the entity.
   * 
   * @example
   * BIZ_EVENT
   */
  subdividedType?: string;
  /**
   * @remarks
   * Indicates whether the business event is being submitted.
   * 
   * @example
   * false
   */
  submitting?: boolean;
  /**
   * @remarks
   * The ID of the tenant to which it belongs.
   * 
   * @example
   * 10001
   */
  tenantId?: number;
  /**
   * @remarks
   * The category of the business entity.
   * 
   * @example
   * BIZ_PROCESS
   */
  type?: string;
  static names(): { [key: string]: string } {
    return {
      approvalProcessId: 'ApprovalProcessId',
      approvalStatus: 'ApprovalStatus',
      bizUnitId: 'BizUnitId',
      cn: 'Cn',
      dataDomainId: 'DataDomainId',
      deleting: 'Deleting',
      des: 'Des',
      gmtCreate: 'GmtCreate',
      gmtModified: 'GmtModified',
      id: 'Id',
      lastModifier: 'LastModifier',
      lastModifierName: 'LastModifierName',
      name: 'Name',
      offlining: 'Offlining',
      onlineStatus: 'OnlineStatus',
      owner: 'Owner',
      ownerName: 'OwnerName',
      publishing: 'Publishing',
      status: 'Status',
      subdividedType: 'SubdividedType',
      submitting: 'Submitting',
      tenantId: 'TenantId',
      type: 'Type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      approvalProcessId: 'string',
      approvalStatus: 'string',
      bizUnitId: 'number',
      cn: 'string',
      dataDomainId: 'number',
      deleting: 'boolean',
      des: 'string',
      gmtCreate: 'string',
      gmtModified: 'string',
      id: 'number',
      lastModifier: 'string',
      lastModifierName: 'string',
      name: 'string',
      offlining: 'boolean',
      onlineStatus: 'string',
      owner: 'string',
      ownerName: 'string',
      publishing: 'boolean',
      status: 'number',
      subdividedType: 'string',
      submitting: 'boolean',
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

export class GetFactTableResponseBodyDataFactTableDTOBizProcessDTOSRefRelations extends $dara.Model {
  /**
   * @remarks
   * The ID of the approval process.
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
   * The business unit ID.
   * 
   * @example
   * 7306990012783552
   */
  bizUnitId?: number;
  /**
   * @remarks
   * The Chinese name of the referenced entity.
   * 
   * @example
   * 客户
   */
  cn?: string;
  /**
   * @remarks
   * The data domain ID.
   * 
   * @example
   * 214510
   */
  dataDomainId?: number;
  /**
   * @remarks
   * Indicates whether the business event is being deleted.
   * 
   * @example
   * false
   */
  deleting?: boolean;
  /**
   * @remarks
   * The description of the referenced entity.
   * 
   * @example
   * Customer description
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
   * The ID of the referenced entity.
   * 
   * @example
   * 107
   */
  id?: number;
  /**
   * @remarks
   * The ID of the last modifier.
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
   * The English name of the referenced entity.
   * 
   * @example
   * customer
   */
  name?: string;
  /**
   * @remarks
   * Indicates whether the business event is going offline.
   * 
   * @example
   * false
   */
  offlining?: boolean;
  /**
   * @remarks
   * The online status.
   * 
   * @example
   * PUBLISHED
   */
  onlineStatus?: string;
  /**
   * @remarks
   * The ID of the owner.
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
   * Indicates whether the business event is being published.
   * 
   * @example
   * false
   */
  publishing?: boolean;
  /**
   * @remarks
   * The status of the business entity.
   * 
   * @example
   * 201
   */
  status?: number;
  /**
   * @remarks
   * The subdivision type of the entity.
   * 
   * @example
   * BIZ_EVENT
   */
  subdividedType?: string;
  /**
   * @remarks
   * Indicates whether the business event is being submitted.
   * 
   * @example
   * false
   */
  submitting?: boolean;
  /**
   * @remarks
   * The ID of the tenant to which it belongs.
   * 
   * @example
   * 10001
   */
  tenantId?: number;
  /**
   * @remarks
   * The category of the business entity.
   * 
   * @example
   * BIZ_PROCESS
   */
  type?: string;
  static names(): { [key: string]: string } {
    return {
      approvalProcessId: 'ApprovalProcessId',
      approvalStatus: 'ApprovalStatus',
      bizUnitId: 'BizUnitId',
      cn: 'Cn',
      dataDomainId: 'DataDomainId',
      deleting: 'Deleting',
      des: 'Des',
      gmtCreate: 'GmtCreate',
      gmtModified: 'GmtModified',
      id: 'Id',
      lastModifier: 'LastModifier',
      lastModifierName: 'LastModifierName',
      name: 'Name',
      offlining: 'Offlining',
      onlineStatus: 'OnlineStatus',
      owner: 'Owner',
      ownerName: 'OwnerName',
      publishing: 'Publishing',
      status: 'Status',
      subdividedType: 'SubdividedType',
      submitting: 'Submitting',
      tenantId: 'TenantId',
      type: 'Type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      approvalProcessId: 'string',
      approvalStatus: 'string',
      bizUnitId: 'number',
      cn: 'string',
      dataDomainId: 'number',
      deleting: 'boolean',
      des: 'string',
      gmtCreate: 'string',
      gmtModified: 'string',
      id: 'number',
      lastModifier: 'string',
      lastModifierName: 'string',
      name: 'string',
      offlining: 'boolean',
      onlineStatus: 'string',
      owner: 'string',
      ownerName: 'string',
      publishing: 'boolean',
      status: 'number',
      subdividedType: 'string',
      submitting: 'boolean',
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

export class GetFactTableResponseBodyDataFactTableDTOBizProcessDTOS extends $dara.Model {
  /**
   * @remarks
   * The ID of the approval process.
   * 
   * @example
   * 901
   */
  approvalProcessId?: string;
  /**
   * @remarks
   * The approval status code.
   * 
   * @example
   * 3
   */
  approvalStatus?: number;
  /**
   * @remarks
   * The Chinese name of the business unit.
   * 
   * @example
   * 交易
   */
  bizUnitCn?: string;
  /**
   * @remarks
   * The business unit ID.
   * 
   * @example
   * 7306990012783552
   */
  bizUnitId?: number;
  /**
   * @remarks
   * The Chinese name of the business process.
   * 
   * @example
   * 支付事件
   */
  cn?: string;
  /**
   * @remarks
   * The list of business events contained in the business process.
   */
  containedBizEvents?: GetFactTableResponseBodyDataFactTableDTOBizProcessDTOSContainedBizEvents[];
  /**
   * @remarks
   * The data domain ID.
   * 
   * @example
   * 214510
   */
  dataDomainId?: number;
  /**
   * @remarks
   * Indicates whether the business event is being deleted.
   * 
   * @example
   * false
   */
  deleting?: boolean;
  /**
   * @remarks
   * The description of the business process.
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
   * Indicates whether the business process has dependents.
   * 
   * @example
   * true
   */
  hasDependcy?: boolean;
  /**
   * @remarks
   * The ID of the business process.
   * 
   * @example
   * 223386
   */
  id?: number;
  /**
   * @remarks
   * The ID of the last modifier.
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
   * The English name of the business process.
   * 
   * @example
   * c21c3ac0aof
   */
  name?: string;
  /**
   * @remarks
   * The list of Chinese names of the nodes.
   * 
   * @example
   * []
   */
  nodeCns?: string[];
  /**
   * @remarks
   * The node names.
   * 
   * @example
   * []
   */
  nodeNames?: string[];
  /**
   * @remarks
   * The list of node IDs.
   * 
   * @example
   * []
   */
  nodes?: number[];
  /**
   * @remarks
   * Indicates whether the business event is going offline.
   * 
   * @example
   * false
   */
  offlining?: boolean;
  /**
   * @remarks
   * The online status code.
   * 
   * @example
   * 3
   */
  onlineStatus?: number;
  /**
   * @remarks
   * The ID of the owner.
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
   * The list of precursor business processes.
   */
  precursorBizProcesses?: GetFactTableResponseBodyDataFactTableDTOBizProcessDTOSPrecursorBizProcesses[];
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
   * Indicates whether the business event is being published.
   * 
   * @example
   * false
   */
  publishing?: boolean;
  /**
   * @remarks
   * The number of referenced fact tables.
   * 
   * @example
   * 1
   */
  refFactTableCount?: number;
  /**
   * @remarks
   * The list of referenced entities for the business process.
   */
  refRelations?: GetFactTableResponseBodyDataFactTableDTOBizProcessDTOSRefRelations[];
  /**
   * @remarks
   * The status of the business entity.
   * 
   * @example
   * 201
   */
  status?: number;
  /**
   * @remarks
   * The submission comment.
   * 
   * @example
   * Add payment event
   */
  submitComment?: string;
  /**
   * @remarks
   * Indicates whether the business event is being submitted.
   * 
   * @example
   * false
   */
  submitting?: boolean;
  /**
   * @remarks
   * The ID of the tenant to which it belongs.
   * 
   * @example
   * 10001
   */
  tenantId?: number;
  /**
   * @remarks
   * The type of the business activity.
   * 
   * @example
   * 1
   */
  type?: number;
  static names(): { [key: string]: string } {
    return {
      approvalProcessId: 'ApprovalProcessId',
      approvalStatus: 'ApprovalStatus',
      bizUnitCn: 'BizUnitCn',
      bizUnitId: 'BizUnitId',
      cn: 'Cn',
      containedBizEvents: 'ContainedBizEvents',
      dataDomainId: 'DataDomainId',
      deleting: 'Deleting',
      des: 'Des',
      gmtCreate: 'GmtCreate',
      gmtModified: 'GmtModified',
      hasDependcy: 'HasDependcy',
      id: 'Id',
      lastModifier: 'LastModifier',
      lastModifierName: 'LastModifierName',
      name: 'Name',
      nodeCns: 'NodeCns',
      nodeNames: 'NodeNames',
      nodes: 'Nodes',
      offlining: 'Offlining',
      onlineStatus: 'OnlineStatus',
      owner: 'Owner',
      ownerName: 'OwnerName',
      precursorBizProcesses: 'PrecursorBizProcesses',
      projectId: 'ProjectId',
      publishing: 'Publishing',
      refFactTableCount: 'RefFactTableCount',
      refRelations: 'RefRelations',
      status: 'Status',
      submitComment: 'SubmitComment',
      submitting: 'Submitting',
      tenantId: 'TenantId',
      type: 'Type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      approvalProcessId: 'string',
      approvalStatus: 'number',
      bizUnitCn: 'string',
      bizUnitId: 'number',
      cn: 'string',
      containedBizEvents: { 'type': 'array', 'itemType': GetFactTableResponseBodyDataFactTableDTOBizProcessDTOSContainedBizEvents },
      dataDomainId: 'number',
      deleting: 'boolean',
      des: 'string',
      gmtCreate: 'string',
      gmtModified: 'string',
      hasDependcy: 'boolean',
      id: 'number',
      lastModifier: 'string',
      lastModifierName: 'string',
      name: 'string',
      nodeCns: { 'type': 'array', 'itemType': 'string' },
      nodeNames: { 'type': 'array', 'itemType': 'string' },
      nodes: { 'type': 'array', 'itemType': 'number' },
      offlining: 'boolean',
      onlineStatus: 'number',
      owner: 'string',
      ownerName: 'string',
      precursorBizProcesses: { 'type': 'array', 'itemType': GetFactTableResponseBodyDataFactTableDTOBizProcessDTOSPrecursorBizProcesses },
      projectId: 'number',
      publishing: 'boolean',
      refFactTableCount: 'number',
      refRelations: { 'type': 'array', 'itemType': GetFactTableResponseBodyDataFactTableDTOBizProcessDTOSRefRelations },
      status: 'number',
      submitComment: 'string',
      submitting: 'boolean',
      tenantId: 'number',
      type: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.containedBizEvents)) {
      $dara.Model.validateArray(this.containedBizEvents);
    }
    if(Array.isArray(this.nodeCns)) {
      $dara.Model.validateArray(this.nodeCns);
    }
    if(Array.isArray(this.nodeNames)) {
      $dara.Model.validateArray(this.nodeNames);
    }
    if(Array.isArray(this.nodes)) {
      $dara.Model.validateArray(this.nodes);
    }
    if(Array.isArray(this.precursorBizProcesses)) {
      $dara.Model.validateArray(this.precursorBizProcesses);
    }
    if(Array.isArray(this.refRelations)) {
      $dara.Model.validateArray(this.refRelations);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetFactTableResponseBodyDataFactTableDTODataDomain extends $dara.Model {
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
   * The ID of the business owner.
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
   * The business unit ID.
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
   * The ID of the data owner.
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
   * The data domain description.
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
   * Transaction/Payment
   */
  fullCn?: string;
  /**
   * @remarks
   * The full English name of the data domain.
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
   * The ID of the last modifier.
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
   * The English name of the data domain.
   * 
   * @example
   * c21c3ac0a
   */
  name?: string;
  /**
   * @remarks
   * The ID of the O&M owner.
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
   * The ID of the owner.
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
   * The ID of the tenant to which it belongs.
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

export class GetFactTableResponseBodyDataFactTableDTOMainTable extends $dara.Model {
  /**
   * @remarks
   * The main table description.
   * 
   * @example
   * Payment details
   */
  desc?: string;
  /**
   * @remarks
   * The globally unique identifier of the main table.
   * 
   * @example
   * odps_project_dev.payment
   */
  guid?: string;
  /**
   * @remarks
   * Indicates whether it is a parameterized view.
   * 
   * @example
   * false
   */
  isParamView?: boolean;
  /**
   * @remarks
   * The modification timestamp of the main table.
   * 
   * @example
   * 1797559200000
   */
  lastModifierTime?: number;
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
   * The ID of the source main table.
   * 
   * @example
   * 920
   */
  tableId?: string;
  /**
   * @remarks
   * The name of the main table.
   * 
   * @example
   * payment
   */
  tableName?: string;
  /**
   * @remarks
   * The type of the source logical table.
   * 
   * @example
   * 1
   */
  tableType?: number;
  static names(): { [key: string]: string } {
    return {
      desc: 'Desc',
      guid: 'Guid',
      isParamView: 'IsParamView',
      lastModifierTime: 'LastModifierTime',
      projectId: 'ProjectId',
      tableId: 'TableId',
      tableName: 'TableName',
      tableType: 'TableType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      desc: 'string',
      guid: 'string',
      isParamView: 'boolean',
      lastModifierTime: 'number',
      projectId: 'number',
      tableId: 'string',
      tableName: 'string',
      tableType: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetFactTableResponseBodyDataFactTableDTOPkAttributeDimRelationDTOList extends $dara.Model {
  /**
   * @remarks
   * The default value for the association.
   * 
   * @example
   * -1
   */
  attributeDefaultValue?: string;
  /**
   * @remarks
   * The ID of the logical attribute.
   * 
   * @example
   * 201
   */
  attributeId?: number;
  /**
   * @remarks
   * The ID of the dimension to which it belongs.
   * 
   * @example
   * 223396
   */
  dimId?: number;
  /**
   * @remarks
   * Indicates whether a dependency exists.
   * 
   * @example
   * true
   */
  haveDenepency?: boolean;
  /**
   * @remarks
   * The ID of the referenced business object.
   * 
   * @example
   * 103
   */
  refBizObjectId?: number;
  /**
   * @remarks
   * The ID of the referenced dimension.
   * 
   * @example
   * 223396
   */
  refDimId?: number;
  /**
   * @remarks
   * The associated dimension role.
   * 
   * @example
   * buyer
   */
  refDimRole?: string;
  /**
   * @remarks
   * The Chinese name of the associated dimension role.
   * 
   * @example
   * Buyer
   */
  refDimRoleCn?: string;
  /**
   * @remarks
   * The mapping method for the dimension partition.
   * 
   * @example
   * TIME_ALIGN
   */
  refDimensionPartitionMappingType?: string;
  /**
   * @remarks
   * The handling method for unmatched associations.
   * 
   * @example
   * 0
   */
  relationType?: number;
  /**
   * @remarks
   * The ID of the tenant to which it belongs.
   * 
   * @example
   * 10001
   */
  tenantId?: number;
  static names(): { [key: string]: string } {
    return {
      attributeDefaultValue: 'AttributeDefaultValue',
      attributeId: 'AttributeId',
      dimId: 'DimId',
      haveDenepency: 'HaveDenepency',
      refBizObjectId: 'RefBizObjectId',
      refDimId: 'RefDimId',
      refDimRole: 'RefDimRole',
      refDimRoleCn: 'RefDimRoleCn',
      refDimensionPartitionMappingType: 'RefDimensionPartitionMappingType',
      relationType: 'RelationType',
      tenantId: 'TenantId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      attributeDefaultValue: 'string',
      attributeId: 'number',
      dimId: 'number',
      haveDenepency: 'boolean',
      refBizObjectId: 'number',
      refDimId: 'number',
      refDimRole: 'string',
      refDimRoleCn: 'string',
      refDimensionPartitionMappingType: 'string',
      relationType: 'number',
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

export class GetFactTableResponseBodyDataFactTableDTOPkAttribute extends $dara.Model {
  /**
   * @remarks
   * The data type of the field.
   * 
   * @example
   * BIGINT
   */
  attributeDataType?: string;
  /**
   * @remarks
   * Indicates whether the field is a partition field.
   * 
   * @example
   * false
   */
  attributeIsPartition?: boolean;
  /**
   * @remarks
   * The calculation logic of the field.
   * 
   * @example
   * src.id
   */
  attributeLogic?: string;
  /**
   * @remarks
   * The scope of the field.
   * 
   * @example
   * public
   */
  attributeScope?: string;
  /**
   * @remarks
   * The order of the field.
   * 
   * @example
   * 1
   */
  attributeSeq?: number;
  /**
   * @remarks
   * The code of the attribute type.
   * 
   * @example
   * 1
   */
  attributeType?: number;
  /**
   * @remarks
   * The ID of the business owner.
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
   * The ID of the business activity to which the event belongs.
   * 
   * @example
   * 223386
   */
  bizProcessId?: number;
  /**
   * @remarks
   * The Chinese name of the field.
   * 
   * @example
   * Payment number
   */
  cn?: string;
  /**
   * @remarks
   * The ID of the data owner.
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
   * The description of the field.
   * 
   * @example
   * Payment number description
   */
  des?: string;
  /**
   * @remarks
   * The list of dimension association information for the primary key field.
   */
  dimRelationDTOList?: GetFactTableResponseBodyDataFactTableDTOPkAttributeDimRelationDTOList[];
  /**
   * @remarks
   * The dimension ID.
   * 
   * @example
   * 223396
   */
  dimensionId?: number;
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
   * Indicates whether a downstream dependency exists.
   * 
   * @example
   * false
   */
  hasChildDependence?: boolean;
  /**
   * @remarks
   * Indicates whether online attributes exist.
   * 
   * @example
   * true
   */
  hasOnline?: boolean;
  /**
   * @remarks
   * The popularity of the field.
   * 
   * @example
   * 1.5
   */
  hotVal?: number;
  /**
   * @remarks
   * The ID of the field.
   * 
   * @example
   * 223391
   */
  id?: number;
  /**
   * @remarks
   * Indicates whether the field is a foreign key.
   * 
   * @example
   * false
   */
  isFk?: boolean;
  /**
   * @remarks
   * Indicates whether the field has a non-null constraint.
   * 
   * @example
   * true
   */
  isNotNull?: boolean;
  /**
   * @remarks
   * Indicates whether the field is a physical field.
   * 
   * @example
   * true
   */
  isPhysical?: boolean;
  /**
   * @remarks
   * Indicates whether the field is a primary key.
   * 
   * @example
   * true
   */
  isPk?: boolean;
  /**
   * @remarks
   * Indicates whether the field is duplicated with the parent dimension.
   * 
   * @example
   * false
   */
  isRepeat?: boolean;
  /**
   * @remarks
   * Indicates whether the field has a unique constraint.
   * 
   * @example
   * true
   */
  isUnique?: boolean;
  /**
   * @remarks
   * The ID of the last modifier.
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
   * The ID of the model to which the field belongs.
   * 
   * @example
   * 223390
   */
  modelId?: number;
  /**
   * @remarks
   * The English name of the field.
   * 
   * @example
   * c21c3ac0aof_id
   */
  name?: string;
  /**
   * @remarks
   * The ID of the O&M owner.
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
   * The ID of the owner.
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
   * The partition sequence.
   * 
   * @example
   * 1
   */
  partitionSeq?: number;
  /**
   * @remarks
   * The time partition type.
   * 
   * @example
   * 1
   */
  partitionType?: number;
  /**
   * @remarks
   * Indicates whether the field is a recommended field.
   * 
   * @example
   * false
   */
  recommend?: boolean;
  /**
   * @remarks
   * The remark of the field.
   * 
   * @example
   * Associated by customer code
   */
  remark?: string;
  /**
   * @remarks
   * The validation status of the field.
   * 
   * @example
   * 1
   */
  status?: number;
  /**
   * @remarks
   * The name of the source table.
   * 
   * @example
   * s_res_geo
   */
  table?: string;
  /**
   * @remarks
   * The ID of the tenant to which it belongs.
   * 
   * @example
   * 10001
   */
  tenantId?: number;
  /**
   * @remarks
   * The dimension attribute type.
   * 
   * @example
   * 1
   */
  type?: number;
  static names(): { [key: string]: string } {
    return {
      attributeDataType: 'AttributeDataType',
      attributeIsPartition: 'AttributeIsPartition',
      attributeLogic: 'AttributeLogic',
      attributeScope: 'AttributeScope',
      attributeSeq: 'AttributeSeq',
      attributeType: 'AttributeType',
      bizOwner: 'BizOwner',
      bizOwnerName: 'BizOwnerName',
      bizProcessId: 'BizProcessId',
      cn: 'Cn',
      dataOwner: 'DataOwner',
      dataOwnerName: 'DataOwnerName',
      des: 'Des',
      dimRelationDTOList: 'DimRelationDTOList',
      dimensionId: 'DimensionId',
      gmtCreate: 'GmtCreate',
      gmtModified: 'GmtModified',
      hasChildDependence: 'HasChildDependence',
      hasOnline: 'HasOnline',
      hotVal: 'HotVal',
      id: 'Id',
      isFk: 'IsFk',
      isNotNull: 'IsNotNull',
      isPhysical: 'IsPhysical',
      isPk: 'IsPk',
      isRepeat: 'IsRepeat',
      isUnique: 'IsUnique',
      lastModifier: 'LastModifier',
      lastModifierName: 'LastModifierName',
      modelId: 'ModelId',
      name: 'Name',
      opsOwner: 'OpsOwner',
      opsOwnerName: 'OpsOwnerName',
      owner: 'Owner',
      ownerName: 'OwnerName',
      partitionSeq: 'PartitionSeq',
      partitionType: 'PartitionType',
      recommend: 'Recommend',
      remark: 'Remark',
      status: 'Status',
      table: 'Table',
      tenantId: 'TenantId',
      type: 'Type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      attributeDataType: 'string',
      attributeIsPartition: 'boolean',
      attributeLogic: 'string',
      attributeScope: 'string',
      attributeSeq: 'number',
      attributeType: 'number',
      bizOwner: 'string',
      bizOwnerName: 'string',
      bizProcessId: 'number',
      cn: 'string',
      dataOwner: 'string',
      dataOwnerName: 'string',
      des: 'string',
      dimRelationDTOList: { 'type': 'array', 'itemType': GetFactTableResponseBodyDataFactTableDTOPkAttributeDimRelationDTOList },
      dimensionId: 'number',
      gmtCreate: 'string',
      gmtModified: 'string',
      hasChildDependence: 'boolean',
      hasOnline: 'boolean',
      hotVal: 'number',
      id: 'number',
      isFk: 'boolean',
      isNotNull: 'boolean',
      isPhysical: 'boolean',
      isPk: 'boolean',
      isRepeat: 'boolean',
      isUnique: 'boolean',
      lastModifier: 'string',
      lastModifierName: 'string',
      modelId: 'number',
      name: 'string',
      opsOwner: 'string',
      opsOwnerName: 'string',
      owner: 'string',
      ownerName: 'string',
      partitionSeq: 'number',
      partitionType: 'number',
      recommend: 'boolean',
      remark: 'string',
      status: 'number',
      table: 'string',
      tenantId: 'number',
      type: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.dimRelationDTOList)) {
      $dara.Model.validateArray(this.dimRelationDTOList);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetFactTableResponseBodyDataFactTableDTO extends $dara.Model {
  /**
   * @remarks
   * Indicates whether a version upgrade is allowed.
   * 
   * @example
   * false
   */
  allowRebuild?: boolean;
  /**
   * @remarks
   * The business end condition.
   * 
   * @example
   * status=\"DONE\"
   */
  bizEndCondition?: string;
  /**
   * @remarks
   * The name of the business main table.
   * 
   * @example
   * payment
   */
  bizMainTable?: string;
  /**
   * @remarks
   * The filter condition for the business main table.
   * 
   * @example
   * amount>0
   */
  bizMainTableCondition?: string;
  /**
   * @remarks
   * The query statement for the main table.
   * 
   * @example
   * SELECT * FROM payment
   */
  bizMainTableLogic?: string;
  /**
   * @remarks
   * The alias for the main table query.
   * 
   * @example
   * payment_src
   */
  bizMainTableLogicName?: string;
  /**
   * @remarks
   * The type of the business main table.
   * 
   * @example
   * 1
   */
  bizMainTableType?: number;
  /**
   * @remarks
   * The ID of the business owner.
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
   * The list of business process information associated with the fact table.
   */
  bizProcessDTOS?: GetFactTableResponseBodyDataFactTableDTOBizProcessDTOS[];
  /**
   * @remarks
   * The list of business activity IDs associated with the fact table.
   */
  bizProcessIds?: number[];
  /**
   * @remarks
   * The business time column.
   * 
   * @example
   * pay_time
   */
  bizTimeColumn?: string;
  /**
   * @remarks
   * The business unit ID.
   * 
   * @example
   * 7306990012783552
   */
  bizUnitId?: number;
  /**
   * @remarks
   * The Chinese name of the fact table.
   * 
   * @example
   * 支付事实表
   */
  cn?: string;
  /**
   * @remarks
   * The calculation method of the fact table.
   * 
   * @example
   * 1
   */
  computeType?: number;
  /**
   * @remarks
   * The information about the data domain to which the fact table belongs.
   */
  dataDomain?: GetFactTableResponseBodyDataFactTableDTODataDomain;
  /**
   * @remarks
   * The ID of the data owner.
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
   * The partitioning strategy for derived metrics.
   * 
   * @example
   * bizdate
   */
  derivedIndexPartition?: string;
  /**
   * @remarks
   * The fact table description.
   * 
   * @example
   * Payment fact table description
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
   * Indicates whether an event time field is included.
   * 
   * @example
   * true
   */
  hasEventTimeAttribute?: boolean;
  /**
   * @remarks
   * Indicates whether a production version is available.
   * 
   * @example
   * true
   */
  hasProd?: boolean;
  /**
   * @remarks
   * The ID of the fact table.
   * 
   * @example
   * 223390
   */
  id?: number;
  /**
   * @remarks
   * Specifies whether the main table is a parameterized view.
   * 
   * @example
   * false
   */
  isBizMainTableParamView?: boolean;
  /**
   * @remarks
   * The ID of the last modifier.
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
   * The main table information of the fact table.
   */
  mainTable?: GetFactTableResponseBodyDataFactTableDTOMainTable;
  /**
   * @remarks
   * The lifecycle of the fact table.
   * 
   * @example
   * 365
   */
  modelLifecycle?: number;
  /**
   * @remarks
   * The model type of the fact table.
   * 
   * @example
   * 1
   */
  modelType?: number;
  /**
   * @remarks
   * The English name of the fact table.
   * 
   * @example
   * fct_c21c3ac0af
   */
  name?: string;
  /**
   * @remarks
   * Indicates whether publishing is required.
   * 
   * @example
   * true
   */
  needPublish?: boolean;
  /**
   * @remarks
   * The ID of the O&M owner.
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
   * The ID of the owner.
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
   * The calculation period type.
   * 
   * @example
   * 1
   */
  periodType?: number;
  /**
   * @remarks
   * The primary key field information of the fact table.
   */
  pkAttribute?: GetFactTableResponseBodyDataFactTableDTOPkAttribute;
  /**
   * @remarks
   * The Chinese name of the project.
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
   * The English name of the project.
   * 
   * @example
   * odps_project
   */
  projectName?: string;
  /**
   * @remarks
   * The development status.
   * 
   * @example
   * 2
   */
  status?: number;
  /**
   * @remarks
   * The suffix type of the table name.
   * 
   * @example
   * 1
   */
  suffixType?: number;
  /**
   * @remarks
   * The ID of the tenant to which it belongs.
   * 
   * @example
   * 10001
   */
  tenantId?: number;
  static names(): { [key: string]: string } {
    return {
      allowRebuild: 'AllowRebuild',
      bizEndCondition: 'BizEndCondition',
      bizMainTable: 'BizMainTable',
      bizMainTableCondition: 'BizMainTableCondition',
      bizMainTableLogic: 'BizMainTableLogic',
      bizMainTableLogicName: 'BizMainTableLogicName',
      bizMainTableType: 'BizMainTableType',
      bizOwner: 'BizOwner',
      bizOwnerName: 'BizOwnerName',
      bizProcessDTOS: 'BizProcessDTOS',
      bizProcessIds: 'BizProcessIds',
      bizTimeColumn: 'BizTimeColumn',
      bizUnitId: 'BizUnitId',
      cn: 'Cn',
      computeType: 'ComputeType',
      dataDomain: 'DataDomain',
      dataOwner: 'DataOwner',
      dataOwnerName: 'DataOwnerName',
      derivedIndexPartition: 'DerivedIndexPartition',
      des: 'Des',
      gmtCreate: 'GmtCreate',
      gmtModified: 'GmtModified',
      hasEventTimeAttribute: 'HasEventTimeAttribute',
      hasProd: 'HasProd',
      id: 'Id',
      isBizMainTableParamView: 'IsBizMainTableParamView',
      lastModifier: 'LastModifier',
      lastModifierName: 'LastModifierName',
      mainTable: 'MainTable',
      modelLifecycle: 'ModelLifecycle',
      modelType: 'ModelType',
      name: 'Name',
      needPublish: 'NeedPublish',
      opsOwner: 'OpsOwner',
      opsOwnerName: 'OpsOwnerName',
      owner: 'Owner',
      ownerName: 'OwnerName',
      periodType: 'PeriodType',
      pkAttribute: 'PkAttribute',
      projectCn: 'ProjectCn',
      projectId: 'ProjectId',
      projectName: 'ProjectName',
      status: 'Status',
      suffixType: 'SuffixType',
      tenantId: 'TenantId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      allowRebuild: 'boolean',
      bizEndCondition: 'string',
      bizMainTable: 'string',
      bizMainTableCondition: 'string',
      bizMainTableLogic: 'string',
      bizMainTableLogicName: 'string',
      bizMainTableType: 'number',
      bizOwner: 'string',
      bizOwnerName: 'string',
      bizProcessDTOS: { 'type': 'array', 'itemType': GetFactTableResponseBodyDataFactTableDTOBizProcessDTOS },
      bizProcessIds: { 'type': 'array', 'itemType': 'number' },
      bizTimeColumn: 'string',
      bizUnitId: 'number',
      cn: 'string',
      computeType: 'number',
      dataDomain: GetFactTableResponseBodyDataFactTableDTODataDomain,
      dataOwner: 'string',
      dataOwnerName: 'string',
      derivedIndexPartition: 'string',
      des: 'string',
      gmtCreate: 'string',
      gmtModified: 'string',
      hasEventTimeAttribute: 'boolean',
      hasProd: 'boolean',
      id: 'number',
      isBizMainTableParamView: 'boolean',
      lastModifier: 'string',
      lastModifierName: 'string',
      mainTable: GetFactTableResponseBodyDataFactTableDTOMainTable,
      modelLifecycle: 'number',
      modelType: 'number',
      name: 'string',
      needPublish: 'boolean',
      opsOwner: 'string',
      opsOwnerName: 'string',
      owner: 'string',
      ownerName: 'string',
      periodType: 'number',
      pkAttribute: GetFactTableResponseBodyDataFactTableDTOPkAttribute,
      projectCn: 'string',
      projectId: 'number',
      projectName: 'string',
      status: 'number',
      suffixType: 'number',
      tenantId: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.bizProcessDTOS)) {
      $dara.Model.validateArray(this.bizProcessDTOS);
    }
    if(Array.isArray(this.bizProcessIds)) {
      $dara.Model.validateArray(this.bizProcessIds);
    }
    if(this.dataDomain && typeof (this.dataDomain as any).validate === 'function') {
      (this.dataDomain as any).validate();
    }
    if(this.mainTable && typeof (this.mainTable as any).validate === 'function') {
      (this.mainTable as any).validate();
    }
    if(this.pkAttribute && typeof (this.pkAttribute as any).validate === 'function') {
      (this.pkAttribute as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetFactTableResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The list of fields in the fact table.
   */
  attributeList?: GetFactTableResponseBodyDataAttributeList[];
  /**
   * @remarks
   * The fact table information.
   */
  factTableDTO?: GetFactTableResponseBodyDataFactTableDTO;
  /**
   * @remarks
   * The scheduling configuration string.
   * 
   * @example
   * {"modelId":223390,"basicInfo":{"logicalTableName":"fct_c21c3ac0af","operatorType":"ONE_SERVICE_SQL"}}
   */
  logicalTableScheduleConfigJson?: string;
  static names(): { [key: string]: string } {
    return {
      attributeList: 'AttributeList',
      factTableDTO: 'FactTableDTO',
      logicalTableScheduleConfigJson: 'LogicalTableScheduleConfigJson',
    };
  }

  static types(): { [key: string]: any } {
    return {
      attributeList: { 'type': 'array', 'itemType': GetFactTableResponseBodyDataAttributeList },
      factTableDTO: GetFactTableResponseBodyDataFactTableDTO,
      logicalTableScheduleConfigJson: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.attributeList)) {
      $dara.Model.validateArray(this.attributeList);
    }
    if(this.factTableDTO && typeof (this.factTableDTO as any).validate === 'function') {
      (this.factTableDTO as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetFactTableResponseBody extends $dara.Model {
  /**
   * @remarks
   * The error code. OK indicates that the request is successful.
   * 
   * @example
   * OK
   */
  code?: string;
  /**
   * @remarks
   * The query result for the fact table details, including the field list, fact table information, and scheduling configuration.
   */
  data?: GetFactTableResponseBodyData;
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
      data: GetFactTableResponseBodyData,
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

