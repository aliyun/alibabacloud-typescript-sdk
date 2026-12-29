// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetDimTableResponseBodyDataAttributeListDimRelationDTOList extends $dara.Model {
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
   * The ID of the associated dimension.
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
   * 买家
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
   * The ID of the tenant to which the item belongs.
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

export class GetDimTableResponseBodyDataAttributeList extends $dara.Model {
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
   * The ID of the business process to which the event belongs.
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
   * 客户编号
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
   * Customer ID description
   */
  des?: string;
  /**
   * @remarks
   * The list of dimension association information for the field.
   */
  dimRelationDTOList?: GetDimTableResponseBodyDataAttributeListDimRelationDTOList[];
  /**
   * @remarks
   * The ID of the dimension.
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
   * 223397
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
   * Indicates whether the field has a not null constraint.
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
   * 223396
   */
  modelId?: number;
  /**
   * @remarks
   * The English name of the field.
   * 
   * @example
   * c21c3ac0aon_id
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
   * The sequence of the partition.
   * 
   * @example
   * 1
   */
  partitionSeq?: number;
  /**
   * @remarks
   * The type of the time partition.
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
   * The ID of the tenant to which the item belongs.
   * 
   * @example
   * 10001
   */
  tenantId?: number;
  /**
   * @remarks
   * The type code of the field.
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
      dimRelationDTOList: { 'type': 'array', 'itemType': GetDimTableResponseBodyDataAttributeListDimRelationDTOList },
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

export class GetDimTableResponseBodyDataChildDimsAttributeListDimRelationDTOList extends $dara.Model {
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
   * The ID of the associated dimension.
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
   * 买家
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
   * The ID of the tenant to which the item belongs.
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

export class GetDimTableResponseBodyDataChildDimsAttributeList extends $dara.Model {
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
   * The ID of the business process to which the event belongs.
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
   * 客户编号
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
   * Customer ID description
   */
  des?: string;
  /**
   * @remarks
   * The list of dimension relation information for the child dimension field.
   */
  dimRelationDTOList?: GetDimTableResponseBodyDataChildDimsAttributeListDimRelationDTOList[];
  /**
   * @remarks
   * The ID of the dimension.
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
   * 223397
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
   * Indicates whether the field has a not null constraint.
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
   * 223396
   */
  modelId?: number;
  /**
   * @remarks
   * The English name of the field.
   * 
   * @example
   * c21c3ac0aon_id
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
   * The sequence of the partition.
   * 
   * @example
   * 1
   */
  partitionSeq?: number;
  /**
   * @remarks
   * The type of the time partition.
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
   * The ID of the tenant to which the item belongs.
   * 
   * @example
   * 10001
   */
  tenantId?: number;
  /**
   * @remarks
   * The type code of the field.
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
      dimRelationDTOList: { 'type': 'array', 'itemType': GetDimTableResponseBodyDataChildDimsAttributeListDimRelationDTOList },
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

export class GetDimTableResponseBodyDataChildDims extends $dara.Model {
  /**
   * @remarks
   * The list of fields in the child dimension.
   */
  attributeList?: GetDimTableResponseBodyDataChildDimsAttributeList[];
  /**
   * @remarks
   * The Chinese name of the child dimension.
   * 
   * @example
   * 城市
   */
  cn?: string;
  /**
   * @remarks
   * The ID of the child dimension.
   * 
   * @example
   * 406
   */
  modelId?: number;
  /**
   * @remarks
   * The English name of the child dimension.
   * 
   * @example
   * dim_city
   */
  name?: string;
  static names(): { [key: string]: string } {
    return {
      attributeList: 'AttributeList',
      cn: 'Cn',
      modelId: 'ModelId',
      name: 'Name',
    };
  }

  static types(): { [key: string]: any } {
    return {
      attributeList: { 'type': 'array', 'itemType': GetDimTableResponseBodyDataChildDimsAttributeList },
      cn: 'string',
      modelId: 'number',
      name: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.attributeList)) {
      $dara.Model.validateArray(this.attributeList);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetDimTableResponseBodyDataDimDTODataDomain extends $dara.Model {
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
   * The ID of the business unit.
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
   * The ID of the data domain.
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
   * The ID of the tenant to which the item belongs.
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

export class GetDimTableResponseBodyDataDimDTOEnumDimensionValueList extends $dara.Model {
  /**
   * @remarks
   * The Chinese name of the enumeration member.
   * 
   * @example
   * 已支付
   */
  cn?: string;
  /**
   * @remarks
   * The description of the enumeration member.
   * 
   * @example
   * Paid status description
   */
  des?: string;
  /**
   * @remarks
   * The ID of the dimension.
   * 
   * @example
   * 223396
   */
  dimensionId?: number;
  /**
   * @remarks
   * The description of the enumeration value.
   * 
   * @example
   * Paid
   */
  enumDesc?: string;
  /**
   * @remarks
   * The enumeration code.
   * 
   * @example
   * PAID
   */
  enumValue?: string;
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
   * The ID of the enumeration member.
   * 
   * @example
   * 630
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
   * The English name of the enumeration member.
   * 
   * @example
   * paid
   */
  name?: string;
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
   * The ID of the tenant to which the item belongs.
   * 
   * @example
   * 10001
   */
  tenantId?: number;
  static names(): { [key: string]: string } {
    return {
      cn: 'Cn',
      des: 'Des',
      dimensionId: 'DimensionId',
      enumDesc: 'EnumDesc',
      enumValue: 'EnumValue',
      gmtCreate: 'GmtCreate',
      gmtModified: 'GmtModified',
      id: 'Id',
      lastModifier: 'LastModifier',
      lastModifierName: 'LastModifierName',
      name: 'Name',
      owner: 'Owner',
      ownerName: 'OwnerName',
      tenantId: 'TenantId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      cn: 'string',
      des: 'string',
      dimensionId: 'number',
      enumDesc: 'string',
      enumValue: 'string',
      gmtCreate: 'string',
      gmtModified: 'string',
      id: 'number',
      lastModifier: 'string',
      lastModifierName: 'string',
      name: 'string',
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

export class GetDimTableResponseBodyDataDimDTOLevelConfig extends $dara.Model {
  /**
   * @remarks
   * The name of the child node field.
   * 
   * @example
   * id
   */
  childFieldName?: string;
  /**
   * @remarks
   * The Chinese name of the hierarchy configuration.
   * 
   * @example
   * Region hierarchy
   */
  cn?: string;
  /**
   * @remarks
   * The description of the hierarchy configuration.
   * 
   * @example
   * Region hierarchy description
   */
  des?: string;
  /**
   * @remarks
   * The list of dimensions.
   */
  dimensionList?: number[];
  /**
   * @remarks
   * The default value for empty hierarchy levels.
   * 
   * @example
   * Uncategorized
   */
  emptyLevelDefaultValue?: string;
  /**
   * @remarks
   * The filter condition for the hierarchy.
   * 
   * @example
   * level>0
   */
  filterCondition?: string;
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
   * Specifies whether the hierarchy includes leaf nodes.
   * 
   * @example
   * true
   */
  hasLeaf?: boolean;
  /**
   * @remarks
   * The ID of the hierarchy configuration.
   * 
   * @example
   * 631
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
   * The maximum number of levels.
   * 
   * @example
   * 3
   */
  maxLevel?: number;
  /**
   * @remarks
   * The name of the intermediate table for the hierarchy.
   * 
   * @example
   * dim_geo_mid
   */
  midTableName?: string;
  /**
   * @remarks
   * The English name of the hierarchy configuration.
   * 
   * @example
   * region
   */
  name?: string;
  /**
   * @remarks
   * The Chinese name of the naming field.
   * 
   * @example
   * Region name
   */
  namingFieldCn?: string;
  /**
   * @remarks
   * The English name of the naming field.
   * 
   * @example
   * name
   */
  namingFieldName?: string;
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
   * The name of the parent node field.
   * 
   * @example
   * parent_id
   */
  parentFieldName?: string;
  /**
   * @remarks
   * The ID of the project.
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
   * The condition for the root node.
   * 
   * @example
   * parent_id=0
   */
  rootCondition?: string;
  /**
   * @remarks
   * The source primary key field.
   * 
   * @example
   * id
   */
  sourcePk?: string;
  /**
   * @remarks
   * The Chinese name of the source primary key.
   * 
   * @example
   * Region code
   */
  sourcePkCn?: string;
  /**
   * @remarks
   * The data type of the source primary key.
   * 
   * @example
   * BIGINT
   */
  sourcePkDataType?: string;
  /**
   * @remarks
   * The source table for the hierarchy.
   * 
   * @example
   * s_res_geo
   */
  sourceTableName?: string;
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
   * The ID of the tenant to which the item belongs.
   * 
   * @example
   * 10001
   */
  tenantId?: number;
  static names(): { [key: string]: string } {
    return {
      childFieldName: 'ChildFieldName',
      cn: 'Cn',
      des: 'Des',
      dimensionList: 'DimensionList',
      emptyLevelDefaultValue: 'EmptyLevelDefaultValue',
      filterCondition: 'FilterCondition',
      gmtCreate: 'GmtCreate',
      gmtModified: 'GmtModified',
      hasLeaf: 'HasLeaf',
      id: 'Id',
      lastModifier: 'LastModifier',
      maxLevel: 'MaxLevel',
      midTableName: 'MidTableName',
      name: 'Name',
      namingFieldCn: 'NamingFieldCn',
      namingFieldName: 'NamingFieldName',
      owner: 'Owner',
      parentFieldName: 'ParentFieldName',
      projectId: 'ProjectId',
      projectName: 'ProjectName',
      rootCondition: 'RootCondition',
      sourcePk: 'SourcePk',
      sourcePkCn: 'SourcePkCn',
      sourcePkDataType: 'SourcePkDataType',
      sourceTableName: 'SourceTableName',
      status: 'Status',
      tenantId: 'TenantId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      childFieldName: 'string',
      cn: 'string',
      des: 'string',
      dimensionList: { 'type': 'array', 'itemType': 'number' },
      emptyLevelDefaultValue: 'string',
      filterCondition: 'string',
      gmtCreate: 'string',
      gmtModified: 'string',
      hasLeaf: 'boolean',
      id: 'number',
      lastModifier: 'string',
      maxLevel: 'number',
      midTableName: 'string',
      name: 'string',
      namingFieldCn: 'string',
      namingFieldName: 'string',
      owner: 'string',
      parentFieldName: 'string',
      projectId: 'number',
      projectName: 'string',
      rootCondition: 'string',
      sourcePk: 'string',
      sourcePkCn: 'string',
      sourcePkDataType: 'string',
      sourceTableName: 'string',
      status: 'number',
      tenantId: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.dimensionList)) {
      $dara.Model.validateArray(this.dimensionList);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetDimTableResponseBodyDataDimDTO extends $dara.Model {
  /**
   * @remarks
   * Specifies whether version upgrade is allowed.
   * 
   * @example
   * false
   */
  allowRebuild?: boolean;
  /**
   * @remarks
   * The ID of the asset owner.
   * 
   * @example
   * 10001
   */
  assetOwnerId?: string;
  /**
   * @remarks
   * The name of the asset owner.
   * 
   * @example
   * Sample user
   */
  assetOwnerName?: string;
  /**
   * @remarks
   * The ID of the dimension mapping attribute.
   * 
   * @example
   * 223397
   */
  attributeId?: number;
  /**
   * @remarks
   * The business object ID.
   * 
   * @example
   * 103
   */
  bizObjectId?: number;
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
   * The Chinese name of the business unit.
   * 
   * @example
   * 交易
   */
  bizUnitCn?: string;
  /**
   * @remarks
   * The ID of the business unit.
   * 
   * @example
   * 7306990012783552
   */
  bizUnitId?: number;
  /**
   * @remarks
   * The English name of the business unit.
   * 
   * @example
   * trade
   */
  bizUnitName?: string;
  /**
   * @remarks
   * The list of dimensions.
   */
  bridgeDimIds?: number[];
  /**
   * @remarks
   * The Chinese name of the dimension table.
   * 
   * @example
   * 客户维度
   */
  cn?: string;
  /**
   * @remarks
   * The type of the mapping column.
   * 
   * @example
   * BIGINT
   */
  columnDataType?: string;
  /**
   * @remarks
   * The calculation method of the dimension.
   * 
   * @example
   * AUTO
   */
  computeType?: string;
  /**
   * @remarks
   * The data domain information.
   */
  dataDomain?: GetDimTableResponseBodyDataDimDTODataDomain;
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
   * The partitioning policy for derived metrics.
   * 
   * @example
   * bizdate
   */
  derivedIndexPartition?: string;
  /**
   * @remarks
   * The description of the dimension table.
   * 
   * @example
   * Customer dimension description
   */
  des?: string;
  /**
   * @remarks
   * The archiving logic.
   * 
   * @example
   * ds<\"20260101\"
   */
  designArchiveLogic?: string;
  /**
   * @remarks
   * The design creation time.
   * 
   * @example
   * 2026-12-18 10:00:00
   */
  designGmtCreate?: string;
  /**
   * @remarks
   * The design modification time.
   * 
   * @example
   * 2026-12-18 10:15:00
   */
  designGmtModified?: string;
  /**
   * @remarks
   * Specifies whether archiving is enabled.
   * 
   * @example
   * false
   */
  designIsArchive?: boolean;
  /**
   * @remarks
   * The ID of the last design modifier.
   * 
   * @example
   * 10001
   */
  designLastModifier?: string;
  /**
   * @remarks
   * The design lifecycle.
   * 
   * @example
   * 365
   */
  designLifecycle?: number;
  /**
   * @remarks
   * The ID of the design owner.
   * 
   * @example
   * 10001
   */
  designOwner?: string;
  /**
   * @remarks
   * The design status.
   * 
   * @example
   * SUBMITTED
   */
  designStatus?: string;
  /**
   * @remarks
   * The development owner ID.
   * 
   * @example
   * 10001
   */
  devOwnerId?: string;
  /**
   * @remarks
   * The name of the development owner.
   * 
   * @example
   * Sample user
   */
  devOwnerName?: string;
  /**
   * @remarks
   * The description of the dimension column.
   * 
   * @example
   * Customer identifier
   */
  dimColumnDesc?: string;
  /**
   * @remarks
   * The name of the dimension column.
   * 
   * @example
   * customer_id
   */
  dimColumnName?: string;
  /**
   * @remarks
   * The name of the dimension primary key.
   * 
   * @example
   * c21c3ac0aon_id
   */
  dimensionPk?: string;
  /**
   * @remarks
   * The Chinese name of the dimension primary key.
   * 
   * @example
   * 客户编号
   */
  dimensionPkCn?: string;
  /**
   * @remarks
   * The data type of the primary key.
   * 
   * @example
   * BIGINT
   */
  dimensionPkDataType?: string;
  /**
   * @remarks
   * The ID of the primary key attribute.
   * 
   * @example
   * 223397
   */
  dimensionPkId?: number;
  /**
   * @remarks
   * The calculation logic of the primary key.
   * 
   * @example
   * SELECT src.rpc_id
   */
  dimensionPkLogic?: string;
  /**
   * @remarks
   * The source table of the primary key.
   * 
   * @example
   * s_res_geo
   */
  dimensionPkSourceTable?: string;
  /**
   * @remarks
   * The type of the dimension.
   * 
   * @example
   * NORMAL
   */
  dimensionType?: string;
  /**
   * @remarks
   * The list of dimension enumeration values.
   */
  enumDimensionValueList?: GetDimTableResponseBodyDataDimDTOEnumDimensionValueList[];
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
   * Specifies whether a production dimension already exists.
   * 
   * @example
   * true
   */
  hasProdDimTable?: boolean;
  /**
   * @remarks
   * The ID of the dimension table.
   * 
   * @example
   * 223396
   */
  id?: number;
  /**
   * @remarks
   * Specifies whether it is a composite primary key.
   * 
   * @example
   * false
   */
  isCompositePk?: boolean;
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
   * The dimension hierarchy configuration information.
   */
  levelConfig?: GetDimTableResponseBodyDataDimDTOLevelConfig;
  /**
   * @remarks
   * The main dimension ID.
   * 
   * @example
   * 401
   */
  mainDimId?: number;
  /**
   * @remarks
   * The English name of the dimension table.
   * 
   * @example
   * dim_c21c3ac0an
   */
  name?: string;
  /**
   * @remarks
   * Specifies whether publishing is required.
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
   * The parent dimension ID.
   * 
   * @example
   * 405
   */
  parentDimensionId?: number;
  /**
   * @remarks
   * The dimension calculation period.
   * 
   * @example
   * DAY
   */
  periodType?: string;
  /**
   * @remarks
   * Specifies whether the physical column exists.
   * 
   * @example
   * true
   */
  physicalColumnExist?: boolean;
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
   * The ID of the project.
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
   * The Chinese name of the metric dimension role.
   * 
   * @example
   * 买家
   */
  roleCnForIndex?: string;
  /**
   * @remarks
   * The metric dimension role.
   * 
   * @example
   * buyer
   */
  roleForIndex?: string;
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
   * The ID of the tenant to which the item belongs.
   * 
   * @example
   * 10001
   */
  tenantId?: number;
  static names(): { [key: string]: string } {
    return {
      allowRebuild: 'AllowRebuild',
      assetOwnerId: 'AssetOwnerId',
      assetOwnerName: 'AssetOwnerName',
      attributeId: 'AttributeId',
      bizObjectId: 'BizObjectId',
      bizOwner: 'BizOwner',
      bizOwnerName: 'BizOwnerName',
      bizUnitCn: 'BizUnitCn',
      bizUnitId: 'BizUnitId',
      bizUnitName: 'BizUnitName',
      bridgeDimIds: 'BridgeDimIds',
      cn: 'Cn',
      columnDataType: 'ColumnDataType',
      computeType: 'ComputeType',
      dataDomain: 'DataDomain',
      dataOwner: 'DataOwner',
      dataOwnerName: 'DataOwnerName',
      derivedIndexPartition: 'DerivedIndexPartition',
      des: 'Des',
      designArchiveLogic: 'DesignArchiveLogic',
      designGmtCreate: 'DesignGmtCreate',
      designGmtModified: 'DesignGmtModified',
      designIsArchive: 'DesignIsArchive',
      designLastModifier: 'DesignLastModifier',
      designLifecycle: 'DesignLifecycle',
      designOwner: 'DesignOwner',
      designStatus: 'DesignStatus',
      devOwnerId: 'DevOwnerId',
      devOwnerName: 'DevOwnerName',
      dimColumnDesc: 'DimColumnDesc',
      dimColumnName: 'DimColumnName',
      dimensionPk: 'DimensionPk',
      dimensionPkCn: 'DimensionPkCn',
      dimensionPkDataType: 'DimensionPkDataType',
      dimensionPkId: 'DimensionPkId',
      dimensionPkLogic: 'DimensionPkLogic',
      dimensionPkSourceTable: 'DimensionPkSourceTable',
      dimensionType: 'DimensionType',
      enumDimensionValueList: 'EnumDimensionValueList',
      gmtCreate: 'GmtCreate',
      gmtModified: 'GmtModified',
      hasProdDimTable: 'HasProdDimTable',
      id: 'Id',
      isCompositePk: 'IsCompositePk',
      lastModifier: 'LastModifier',
      lastModifierName: 'LastModifierName',
      levelConfig: 'LevelConfig',
      mainDimId: 'MainDimId',
      name: 'Name',
      needPublish: 'NeedPublish',
      opsOwner: 'OpsOwner',
      opsOwnerName: 'OpsOwnerName',
      owner: 'Owner',
      ownerName: 'OwnerName',
      parentDimensionId: 'ParentDimensionId',
      periodType: 'PeriodType',
      physicalColumnExist: 'PhysicalColumnExist',
      projectCn: 'ProjectCn',
      projectId: 'ProjectId',
      projectName: 'ProjectName',
      roleCnForIndex: 'RoleCnForIndex',
      roleForIndex: 'RoleForIndex',
      status: 'Status',
      tenantId: 'TenantId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      allowRebuild: 'boolean',
      assetOwnerId: 'string',
      assetOwnerName: 'string',
      attributeId: 'number',
      bizObjectId: 'number',
      bizOwner: 'string',
      bizOwnerName: 'string',
      bizUnitCn: 'string',
      bizUnitId: 'number',
      bizUnitName: 'string',
      bridgeDimIds: { 'type': 'array', 'itemType': 'number' },
      cn: 'string',
      columnDataType: 'string',
      computeType: 'string',
      dataDomain: GetDimTableResponseBodyDataDimDTODataDomain,
      dataOwner: 'string',
      dataOwnerName: 'string',
      derivedIndexPartition: 'string',
      des: 'string',
      designArchiveLogic: 'string',
      designGmtCreate: 'string',
      designGmtModified: 'string',
      designIsArchive: 'boolean',
      designLastModifier: 'string',
      designLifecycle: 'number',
      designOwner: 'string',
      designStatus: 'string',
      devOwnerId: 'string',
      devOwnerName: 'string',
      dimColumnDesc: 'string',
      dimColumnName: 'string',
      dimensionPk: 'string',
      dimensionPkCn: 'string',
      dimensionPkDataType: 'string',
      dimensionPkId: 'number',
      dimensionPkLogic: 'string',
      dimensionPkSourceTable: 'string',
      dimensionType: 'string',
      enumDimensionValueList: { 'type': 'array', 'itemType': GetDimTableResponseBodyDataDimDTOEnumDimensionValueList },
      gmtCreate: 'string',
      gmtModified: 'string',
      hasProdDimTable: 'boolean',
      id: 'number',
      isCompositePk: 'boolean',
      lastModifier: 'string',
      lastModifierName: 'string',
      levelConfig: GetDimTableResponseBodyDataDimDTOLevelConfig,
      mainDimId: 'number',
      name: 'string',
      needPublish: 'boolean',
      opsOwner: 'string',
      opsOwnerName: 'string',
      owner: 'string',
      ownerName: 'string',
      parentDimensionId: 'number',
      periodType: 'string',
      physicalColumnExist: 'boolean',
      projectCn: 'string',
      projectId: 'number',
      projectName: 'string',
      roleCnForIndex: 'string',
      roleForIndex: 'string',
      status: 'number',
      tenantId: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.bridgeDimIds)) {
      $dara.Model.validateArray(this.bridgeDimIds);
    }
    if(this.dataDomain && typeof (this.dataDomain as any).validate === 'function') {
      (this.dataDomain as any).validate();
    }
    if(Array.isArray(this.enumDimensionValueList)) {
      $dara.Model.validateArray(this.enumDimensionValueList);
    }
    if(this.levelConfig && typeof (this.levelConfig as any).validate === 'function') {
      (this.levelConfig as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetDimTableResponseBodyDataParentDimAttributeListDimRelationDTOList extends $dara.Model {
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
   * The ID of the associated dimension.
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
   * 买家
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
   * The ID of the tenant to which the item belongs.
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

export class GetDimTableResponseBodyDataParentDimAttributeList extends $dara.Model {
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
   * The ID of the business process to which the event belongs.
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
   * 客户编号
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
   * Customer ID description
   */
  des?: string;
  /**
   * @remarks
   * The list of dimension relation information for the parent dimension field.
   */
  dimRelationDTOList?: GetDimTableResponseBodyDataParentDimAttributeListDimRelationDTOList[];
  /**
   * @remarks
   * The ID of the dimension.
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
   * 223397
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
   * Indicates whether the field has a not null constraint.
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
   * 223396
   */
  modelId?: number;
  /**
   * @remarks
   * The English name of the field.
   * 
   * @example
   * c21c3ac0aon_id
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
   * The sequence of the partition.
   * 
   * @example
   * 1
   */
  partitionSeq?: number;
  /**
   * @remarks
   * The type of the time partition.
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
   * The ID of the tenant to which the item belongs.
   * 
   * @example
   * 10001
   */
  tenantId?: number;
  /**
   * @remarks
   * The type code of the field.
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
      dimRelationDTOList: { 'type': 'array', 'itemType': GetDimTableResponseBodyDataParentDimAttributeListDimRelationDTOList },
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

export class GetDimTableResponseBodyDataParentDim extends $dara.Model {
  /**
   * @remarks
   * The list of fields of the parent dimension.
   */
  attributeList?: GetDimTableResponseBodyDataParentDimAttributeList[];
  /**
   * @remarks
   * The Chinese name of the parent dimension.
   * 
   * @example
   * 省份
   */
  cn?: string;
  /**
   * @remarks
   * The parent dimension ID.
   * 
   * @example
   * 405
   */
  modelId?: number;
  /**
   * @remarks
   * The English name of the parent dimension.
   * 
   * @example
   * dim_province
   */
  name?: string;
  static names(): { [key: string]: string } {
    return {
      attributeList: 'AttributeList',
      cn: 'Cn',
      modelId: 'ModelId',
      name: 'Name',
    };
  }

  static types(): { [key: string]: any } {
    return {
      attributeList: { 'type': 'array', 'itemType': GetDimTableResponseBodyDataParentDimAttributeList },
      cn: 'string',
      modelId: 'number',
      name: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.attributeList)) {
      $dara.Model.validateArray(this.attributeList);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetDimTableResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The list of fields in the dimension table.
   */
  attributeList?: GetDimTableResponseBodyDataAttributeList[];
  /**
   * @remarks
   * The list of child dimensions.
   */
  childDims?: GetDimTableResponseBodyDataChildDims[];
  /**
   * @remarks
   * The basic information about the dimension table.
   */
  dimDTO?: GetDimTableResponseBodyDataDimDTO;
  /**
   * @remarks
   * The scheduling configuration string.
   * 
   * @example
   * {"modelId":223396,"basicInfo":{"logicalTableName":"dim_c21c3ac0an","operatorType":"ONE_SERVICE_SQL"}}
   */
  logicalTableScheduleConfigJson?: string;
  /**
   * @remarks
   * The parent dimension information.
   */
  parentDim?: GetDimTableResponseBodyDataParentDim;
  static names(): { [key: string]: string } {
    return {
      attributeList: 'AttributeList',
      childDims: 'ChildDims',
      dimDTO: 'DimDTO',
      logicalTableScheduleConfigJson: 'LogicalTableScheduleConfigJson',
      parentDim: 'ParentDim',
    };
  }

  static types(): { [key: string]: any } {
    return {
      attributeList: { 'type': 'array', 'itemType': GetDimTableResponseBodyDataAttributeList },
      childDims: { 'type': 'array', 'itemType': GetDimTableResponseBodyDataChildDims },
      dimDTO: GetDimTableResponseBodyDataDimDTO,
      logicalTableScheduleConfigJson: 'string',
      parentDim: GetDimTableResponseBodyDataParentDim,
    };
  }

  validate() {
    if(Array.isArray(this.attributeList)) {
      $dara.Model.validateArray(this.attributeList);
    }
    if(Array.isArray(this.childDims)) {
      $dara.Model.validateArray(this.childDims);
    }
    if(this.dimDTO && typeof (this.dimDTO as any).validate === 'function') {
      (this.dimDTO as any).validate();
    }
    if(this.parentDim && typeof (this.parentDim as any).validate === 'function') {
      (this.parentDim as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetDimTableResponseBody extends $dara.Model {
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
   * The dimension table details.
   */
  data?: GetDimTableResponseBodyData;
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
      data: GetDimTableResponseBodyData,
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

