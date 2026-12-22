// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateDimTableRequestCommandAttributesDependencies extends $dara.Model {
  /**
   * @remarks
   * Required for each Dependencies element. The AliasName defined in Sources, such as src. Case-insensitive when matching.
   * 
   * @example
   * src
   */
  aliasName?: string;
  /**
   * @remarks
   * Required for each Dependencies element. A non-empty array of source field names, such as ["order_id","amount"]. Specify the source field names without the alias prefix. Empty items are not accepted.
   */
  fieldNames?: string[];
  static names(): { [key: string]: string } {
    return {
      aliasName: 'AliasName',
      fieldNames: 'FieldNames',
    };
  }

  static types(): { [key: string]: any } {
    return {
      aliasName: 'string',
      fieldNames: { 'type': 'array', 'itemType': 'string' },
    };
  }

  validate() {
    if(Array.isArray(this.fieldNames)) {
      $dara.Model.validateArray(this.fieldNames);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class UpdateDimTableRequestCommandAttributesRelations extends $dara.Model {
  /**
   * @remarks
   * Required and cannot be empty when RelationType is USE_DEFAULT. Used for unmatched dimension values. Can be omitted when RelationType is KEEP_ORIGINAL.
   * 
   * @example
   * -1
   */
  defaultValue?: string;
  /**
   * @remarks
   * Optional. TIME_ALIGN aligns by time and is the default. MAXPT_ALIGN uses the latest partition. When referencing an hourly dimension, only hourly or minute tables can be aligned by time. When referencing a minute dimension, only minute tables can be aligned by time.
   * 
   * @example
   * TIME_ALIGN
   */
  partitionMappingType?: string;
  /**
   * @remarks
   * Required for each relation. The ModelId of the referenced dimension table that you have view permissions for. You can select it from the DIM results of ListLogicalTables.
   * 
   * @example
   * 223501
   */
  refDimId?: number;
  /**
   * @remarks
   * Optional. The processing method when a dimension value is not matched. KEEP_ORIGINAL retains the original value and is the default. USE_DEFAULT uses the specified default value, and DefaultValue must be passed at the same time.
   * 
   * @example
   * USE_DEFAULT
   */
  relationType?: string;
  /**
   * @remarks
   * Required for each relation. A non-empty dimension role identifier, such as buyer. Different business roles referencing the same dimension should be named separately.
   * 
   * @example
   * dim_c21c3ac0ae
   */
  role?: string;
  /**
   * @remarks
   * Optional. The Chinese name of the role, such as buyer. Used for display purposes and cannot replace Role.
   * 
   * @example
   * Update c21c3ac0ae
   */
  roleDisplayName?: string;
  static names(): { [key: string]: string } {
    return {
      defaultValue: 'DefaultValue',
      partitionMappingType: 'PartitionMappingType',
      refDimId: 'RefDimId',
      relationType: 'RelationType',
      role: 'Role',
      roleDisplayName: 'RoleDisplayName',
    };
  }

  static types(): { [key: string]: any } {
    return {
      defaultValue: 'string',
      partitionMappingType: 'string',
      refDimId: 'number',
      relationType: 'string',
      role: 'string',
      roleDisplayName: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class UpdateDimTableRequestCommandAttributes extends $dara.Model {
  /**
   * @remarks
   * Required for new fields. The data type supported by the computing engine, such as BIGINT or STRING. Can be omitted when modifying an existing field. You cannot change the data type of a system partition field.
   * 
   * @example
   * BIGINT
   */
  dataType?: string;
  /**
   * @remarks
   * The list of source fields read by this field. Each item corresponds to a source alias. If passed, it fully replaces the existing list. Pass [] to clear it. If omitted, the existing list is retained. When modifying a source alias, synchronously update the references here.
   */
  dependencies?: UpdateDimTableRequestCommandAttributesDependencies[];
  /**
   * @remarks
   * Optional. The meaning or usage instructions of the field, which applies only to the current field. If omitted, the original value is retained.
   * 
   * @example
   * Common dimension primary key
   */
  description?: string;
  /**
   * @remarks
   * Optional. The Chinese name of the field. If omitted when updating an existing field, the original value is retained.
   * 
   * @example
   * c21c3ac0aon_primary key
   */
  displayName?: string;
  /**
   * @remarks
   * The calculation or value retrieval expression of the target field, such as src.order_id. When referencing source fields, the alias must correspond to Sources, and the used fields must be listed in Dependencies. If omitted, the original expression is retained.
   * 
   * @example
   * src.rpc_id
   */
  fieldLogicFragment?: string;
  /**
   * @remarks
   * Required when modifying an existing field. The field ID in the draft details. Each ID can appear only once. Omit Id for new fields. You cannot use array indexes or field names instead of IDs.
   * 
   * @example
   * 223397
   */
  id?: number;
  /**
   * @remarks
   * Required for new fields. Omit for existing fields to keep the original name. Field names in the table are case-insensitive and must be unique. You cannot rename system partition fields.
   * 
   * @example
   * c21c3ac0aon_id
   */
  name?: string;
  /**
   * @remarks
   * Specifies whether the field is a partition field. The original ID of a system partition must be retained and cannot be changed to a common field. Partition fields cannot be set as primary keys or associated dimensions.
   * 
   * @example
   * false
   */
  partition?: boolean;
  /**
   * @remarks
   * Non-partition fields can be associated with dimensions. If passed, it fully replaces the existing associations. If omitted, the existing associations are retained. Pass [] to remove all associations. Non-empty associations cannot be passed for partition fields.
   */
  relations?: UpdateDimTableRequestCommandAttributesRelations[];
  static names(): { [key: string]: string } {
    return {
      dataType: 'DataType',
      dependencies: 'Dependencies',
      description: 'Description',
      displayName: 'DisplayName',
      fieldLogicFragment: 'FieldLogicFragment',
      id: 'Id',
      name: 'Name',
      partition: 'Partition',
      relations: 'Relations',
    };
  }

  static types(): { [key: string]: any } {
    return {
      dataType: 'string',
      dependencies: { 'type': 'array', 'itemType': UpdateDimTableRequestCommandAttributesDependencies },
      description: 'string',
      displayName: 'string',
      fieldLogicFragment: 'string',
      id: 'number',
      name: 'string',
      partition: 'boolean',
      relations: { 'type': 'array', 'itemType': UpdateDimTableRequestCommandAttributesRelations },
    };
  }

  validate() {
    if(Array.isArray(this.dependencies)) {
      $dara.Model.validateArray(this.dependencies);
    }
    if(Array.isArray(this.relations)) {
      $dara.Model.validateArray(this.relations);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class UpdateDimTableRequestCommandScheduleUpstreamNodesDependencyPeriod extends $dara.Model {
  /**
   * @remarks
   * Required when DependencyPeriod is provided. Valid values: CURRENT_PERIOD for the current day, LAST_PERIOD for the previous day, LAST_N_PERIOD for the previous N days, and LAST_24_HOUR for the 24 hours before the current scheduled run time. CURRENT_PERIOD cannot be selected for self-dependencies. The project root node uses CURRENT_PERIOD.
   * 
   * @example
   * CURRENT_PERIOD
   */
  dependencyPeriodType?: string;
  /**
   * @remarks
   * Required when DependencyPeriodType is LAST_N_PERIOD. Specify the offset in days. For example, 3 indicates an offset of 3 days backward. To align with the product console, specify an integer from 1 to 15. Omit this parameter for other types.
   * 
   * @example
   * 1
   */
  periodOffset?: number;
  static names(): { [key: string]: string } {
    return {
      dependencyPeriodType: 'DependencyPeriodType',
      periodOffset: 'PeriodOffset',
    };
  }

  static types(): { [key: string]: any } {
    return {
      dependencyPeriodType: 'string',
      periodOffset: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class UpdateDimTableRequestCommandScheduleUpstreamNodes extends $dara.Model {
  /**
   * @remarks
   * Specifies whether to manually supplement the output task. When set to true and NodeId is missing, the source table name is retained and the upstream node must be verified. This can be omitted when manually associating with a known NodeId.
   * 
   * @example
   * false
   */
  addManually?: boolean;
  /**
   * @remarks
   * Specifies whether the dependency is obtained through automatic parsing. Retain the original value when reusing results. This can be omitted when manually specifying NodeId, and defaults to false. If NodeId is not provided, it defaults to true.
   * 
   * @example
   * false
   */
  autoParse?: boolean;
  /**
   * @remarks
   * The business type of the node. Valid values: SCRIPT for script nodes and LOGICAL_TABLE for logical table nodes. This can be omitted when manually specifying NodeId. If specified, it must match the actual type of the node.
   * 
   * @example
   * SCRIPT
   */
  bizType?: string;
  /**
   * @remarks
   * The array of dependent upstream field names. This can be an empty array if the dependency is only on the table. When specified, field names cannot be blank.
   */
  dependFields?: string[];
  /**
   * @remarks
   * The scheduling period of the dependent upstream instance. If omitted, it is populated based on the schedule configuration. When specified, DependencyPeriodType must be provided. Manual self-dependencies cannot point to the current period.
   */
  dependencyPeriod?: UpdateDimTableRequestCommandScheduleUpstreamNodesDependencyPeriod;
  /**
   * @remarks
   * The selection policy for upstream instances. Valid values: ALL, FIRST, LAST, NEAR, and NEAR_LAST. ALL selects all instances. FIRST selects the first instance. LAST selects the last instance. NEAR selects the nearest instance not earlier than the downstream node. NEAR_LAST selects the nearest instance not later than the downstream node. Use LAST for the root node. For other upstream nodes, this can be omitted to use the default configurations.
   * 
   * @example
   * LAST
   */
  dependencyStrategy?: string;
  /**
   * @remarks
   * The trigger condition. Use ALL_SUCCESS for logical table upstream nodes, which means all instances are successful. For script upstream nodes that allow modifying the conditional trigger, the available options also include ALL_FAILED, which means all instances ultimately failed, or ALL_COMPLETED, which means all instances reached the desired state. If omitted, the default configuration is used.
   * 
   * @example
   * ALL_SUCCESS
   */
  edgeDependencyStrategy?: string;
  /**
   * @remarks
   * The array of current table field names affected by this dependency. When manually adding a dependency, omitting this parameter indicates that all non-partition fields of the current table are affected. Array elements cannot be blank strings.
   */
  effectFields?: string[];
  /**
   * @remarks
   * The string ID of the scheduling node. Specify this when manually configuring upstream nodes. You can use the parsing result or RootNode.NodeId. This can be empty if the output task cannot be parsed. In this case, you must retain AddManually as true and provide a non-empty NodeOutputTableName.
   * 
   * @example
   * n_8189818084404887553
   */
  nodeId?: string;
  /**
   * @remarks
   * The name of the scheduling node, used for display and dependency troubleshooting. This can be omitted for manual entry. You cannot use the node name to replace NodeId.
   * 
   * @example
   * virtual_root_node_8189818084404887552
   */
  nodeName?: string;
  /**
   * @remarks
   * The scheduling output name of the node. Retain this when reusing parsing results. It can be omitted when manually associating by NodeId.
   * 
   * @example
   * virtual_root_node_8189818084404887552
   */
  nodeOutputName?: string;
  /**
   * @remarks
   * The name of the table produced by the node. For logical table nodes, a single table must be identified in the format of database_name.table_name. Do not concatenate multiple tables with commas. This is required when the node ID is not parsed.
   * 
   * @example
   * odps_vvp_dev.ods_payment
   */
  nodeOutputTableName?: string;
  /**
   * @remarks
   * The node type identifier provided by the scheduling system, which varies with the specific task type. When manually associating nodes, you only need to pass NodeId and do not need to specify the type.
   * 
   * @example
   * DATA_PROCESS
   */
  nodeType?: string;
  /**
   * @remarks
   * Specifies whether to depend on the current table itself. When manually set to true, NodeId must be the output node of the current table, and CURRENT_PERIOD cannot be used. This can be omitted for regular external dependencies.
   * 
   * @example
   * false
   */
  selfDepend?: boolean;
  /**
   * @remarks
   * Specifies whether the dependency is valid. If omitted during saving, it defaults to true. If the parsing result is false, check the node first. You cannot fix missing upstream nodes by merely modifying this flag.
   * 
   * @example
   * true
   */
  valid?: boolean;
  static names(): { [key: string]: string } {
    return {
      addManually: 'AddManually',
      autoParse: 'AutoParse',
      bizType: 'BizType',
      dependFields: 'DependFields',
      dependencyPeriod: 'DependencyPeriod',
      dependencyStrategy: 'DependencyStrategy',
      edgeDependencyStrategy: 'EdgeDependencyStrategy',
      effectFields: 'EffectFields',
      nodeId: 'NodeId',
      nodeName: 'NodeName',
      nodeOutputName: 'NodeOutputName',
      nodeOutputTableName: 'NodeOutputTableName',
      nodeType: 'NodeType',
      selfDepend: 'SelfDepend',
      valid: 'Valid',
    };
  }

  static types(): { [key: string]: any } {
    return {
      addManually: 'boolean',
      autoParse: 'boolean',
      bizType: 'string',
      dependFields: { 'type': 'array', 'itemType': 'string' },
      dependencyPeriod: UpdateDimTableRequestCommandScheduleUpstreamNodesDependencyPeriod,
      dependencyStrategy: 'string',
      edgeDependencyStrategy: 'string',
      effectFields: { 'type': 'array', 'itemType': 'string' },
      nodeId: 'string',
      nodeName: 'string',
      nodeOutputName: 'string',
      nodeOutputTableName: 'string',
      nodeType: 'string',
      selfDepend: 'boolean',
      valid: 'boolean',
    };
  }

  validate() {
    if(Array.isArray(this.dependFields)) {
      $dara.Model.validateArray(this.dependFields);
    }
    if(this.dependencyPeriod && typeof (this.dependencyPeriod as any).validate === 'function') {
      (this.dependencyPeriod as any).validate();
    }
    if(Array.isArray(this.effectFields)) {
      $dara.Model.validateArray(this.effectFields);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class UpdateDimTableRequestCommandSchedule extends $dara.Model {
  /**
   * @remarks
   * Optional. The Cron expression used when adjusting the run time. It must be consistent with the existing data timeliness and project scheduling rules of the logical table. For example, to run a daily table at 2:00 AM every day, specify 0 0 2 * * ?. Omit this parameter when only adjusting the resource group or upstream dependencies.
   * 
   * @example
   * 0 0 0 * * ?
   */
  cronExpression?: string;
  /**
   * @remarks
   * Optional. The ID string of the scheduling resource group. Use the ID of a resource group that the current project has permission to use. If omitted, the existing configuration is retained.
   * 
   * @example
   * 10001
   */
  resourceGroupId?: string;
  /**
   * @remarks
   * Optional. When saving a draft, omit or pass null to retain existing dependencies, pass an empty array to clear all dependencies, or pass a non-empty array to replace all dependencies. You can use the Data.UpstreamNodes returned by ParseLogicalTableDependency, manually configure by NodeId, or merge with the parsing results. When submitting, at least one valid current-period upstream node is required, where DependencyPeriod.DependencyPeriodType is CURRENT_PERIOD. Configuring only cross-period dependencies may cause submission to fail with the error code NONE_DEPENDENCY. If there is no current-period business upstream and Data.RootNode is available, you can add it to the array as a current-period dependency and retain the required cross-period nodes. The project root node can only use CURRENT_PERIOD.
   */
  upstreamNodes?: UpdateDimTableRequestCommandScheduleUpstreamNodes[];
  static names(): { [key: string]: string } {
    return {
      cronExpression: 'CronExpression',
      resourceGroupId: 'ResourceGroupId',
      upstreamNodes: 'UpstreamNodes',
    };
  }

  static types(): { [key: string]: any } {
    return {
      cronExpression: 'string',
      resourceGroupId: 'string',
      upstreamNodes: { 'type': 'array', 'itemType': UpdateDimTableRequestCommandScheduleUpstreamNodes },
    };
  }

  validate() {
    if(Array.isArray(this.upstreamNodes)) {
      $dara.Model.validateArray(this.upstreamNodes);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class UpdateDimTableRequestCommandSourcesSourceTableFields extends $dara.Model {
  /**
   * @remarks
   * Required when passing source fields. Specify the actual column type, such as BIGINT. This describes the source column. For the target field type, specify Attributes[].DataType.
   * 
   * @example
   * BIGINT
   */
  dataType?: string;
  /**
   * @remarks
   * Required when passing source fields. Use the actual column name returned by the table or SQL statement, excluding the source alias.
   * 
   * @example
   * rpc_id
   */
  fieldName?: string;
  /**
   * @remarks
   * Optional. Specifies whether the field is a source partition field. A value of true indicates a partition field. If omitted, the field is treated as a regular field. This flag applies only to source columns.
   * 
   * @example
   * false
   */
  isPartition?: boolean;
  static names(): { [key: string]: string } {
    return {
      dataType: 'DataType',
      fieldName: 'FieldName',
      isPartition: 'IsPartition',
    };
  }

  static types(): { [key: string]: any } {
    return {
      dataType: 'string',
      fieldName: 'string',
      isPartition: 'boolean',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class UpdateDimTableRequestCommandSources extends $dara.Model {
  /**
   * @remarks
   * Required for each source. The alias is case-insensitive and must be unique within the table, such as src. It is used for source references in FieldLogicFragment and Dependencies.
   * 
   * @example
   * src
   */
  aliasName?: string;
  /**
   * @remarks
   * Required when SourceTableType is CUSTOM_SQL. Provide an executable source query SQL statement. The output columns must match the field mappings. Omit this parameter when directly referencing a table.
   * 
   * @example
   * SELECT CAST(1 AS BIGINT) AS rpc_id
   */
  customSql?: string;
  /**
   * @remarks
   * Optional. The filter conditions for the source. If the source is a partitioned table, configure the necessary partition filters according to the project submission rules. This applies only to the current source.
   * 
   * @example
   * ds = \"${bizdate}\"
   */
  filterClauses?: string;
  /**
   * @remarks
   * Required when SourceTableType is PHYSICAL_TABLE or LOGICAL_TABLE. Specify the full name of the source table, such as database_name.table_name. This parameter can be omitted when SourceTableType is CUSTOM_SQL.
   * 
   * @example
   * odps_vvp_dev.ods_payment
   */
  fullTableName?: string;
  /**
   * @remarks
   * Required for each source. Explicitly set to true or false. In a non-empty Sources array, exactly one source must be the primary source, and the rest must be set to false.
   * 
   * @example
   * true
   */
  primary?: boolean;
  /**
   * @remarks
   * The name of the referenced primary source field when a secondary source needs to reference a field from the primary source. This can be omitted for the primary source.
   * 
   * @example
   * rpc_id
   */
  refMainSourceFieldName?: string;
  /**
   * @remarks
   * Optional. The field metadata for the current source. If specified, the fields are saved in the order of the array. Partition fields are numbered separately starting from 1 based on their order of appearance. You must specify FieldName and DataType for each item.
   */
  sourceTableFields?: UpdateDimTableRequestCommandSourcesSourceTableFields[];
  /**
   * @remarks
   * Required for each source. Valid values: PHYSICAL_TABLE for physical tables, LOGICAL_TABLE for logical tables, and CUSTOM_SQL for custom SQL statements. For the first two types, specify FullTableName. For the last type, specify CustomSql.
   * 
   * @example
   * CUSTOM_SQL
   */
  sourceTableType?: string;
  static names(): { [key: string]: string } {
    return {
      aliasName: 'AliasName',
      customSql: 'CustomSql',
      filterClauses: 'FilterClauses',
      fullTableName: 'FullTableName',
      primary: 'Primary',
      refMainSourceFieldName: 'RefMainSourceFieldName',
      sourceTableFields: 'SourceTableFields',
      sourceTableType: 'SourceTableType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      aliasName: 'string',
      customSql: 'string',
      filterClauses: 'string',
      fullTableName: 'string',
      primary: 'boolean',
      refMainSourceFieldName: 'string',
      sourceTableFields: { 'type': 'array', 'itemType': UpdateDimTableRequestCommandSourcesSourceTableFields },
      sourceTableType: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.sourceTableFields)) {
      $dara.Model.validateArray(this.sourceTableFields);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class UpdateDimTableRequestCommand extends $dara.Model {
  /**
   * @remarks
   * Optional. If omitted, the fields are retained. If passed, it must be a complete non-empty list, and omitted common fields will be deleted. Retain the ID, name, and type of the system partition. Non-partition and partition fields are numbered starting from 1 according to their relative order in the array. For common dimensions, you must pass the Id of the original primary key field. The system retains the primary key based on the Id, and you cannot change or add primary keys. Cannot be passed for virtual dimensions.
   */
  attributes?: UpdateDimTableRequestCommandAttributes[];
  /**
   * @remarks
   * Optional. The business meaning. If omitted, the current description is retained. You can pass an empty string to clear it. Maximum length: 1,000 characters.
   * 
   * @example
   * c21c3ac0a edit n
   */
  description?: string;
  /**
   * @remarks
   * Optional. The new Chinese name. If you only modify the Chinese name, you must still retain other required parameters. Maximum length: 128 characters.
   * 
   * @example
   * Integration testing c21c3ac0an
   */
  displayName?: string;
  /**
   * @remarks
   * Optional. Updates the existing schedule configuration as needed. Omitted sub-fields retain their original values. Do not specify this parameter for virtual dimensions.
   */
  schedule?: UpdateDimTableRequestCommandSchedule;
  /**
   * @remarks
   * Optional. Omit to retain the existing value, or provide an array to replace all sources. An empty array clears all sources, and you must also clear source references in fields. If the array is not empty, specify the Primary property for each item and ensure exactly one is set to true. Do not specify this parameter for virtual dimensions.
   */
  sources?: UpdateDimTableRequestCommandSources[];
  static names(): { [key: string]: string } {
    return {
      attributes: 'Attributes',
      description: 'Description',
      displayName: 'DisplayName',
      schedule: 'Schedule',
      sources: 'Sources',
    };
  }

  static types(): { [key: string]: any } {
    return {
      attributes: { 'type': 'array', 'itemType': UpdateDimTableRequestCommandAttributes },
      description: 'string',
      displayName: 'string',
      schedule: UpdateDimTableRequestCommandSchedule,
      sources: { 'type': 'array', 'itemType': UpdateDimTableRequestCommandSources },
    };
  }

  validate() {
    if(Array.isArray(this.attributes)) {
      $dara.Model.validateArray(this.attributes);
    }
    if(this.schedule && typeof (this.schedule as any).validate === 'function') {
      (this.schedule as any).validate();
    }
    if(Array.isArray(this.sources)) {
      $dara.Model.validateArray(this.sources);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class UpdateDimTableRequest extends $dara.Model {
  /**
   * @remarks
   * Required. Pass as a JSON object. Specify at least one item to be modified. Unpassed fields retain their original values. Example: {"Description":"Basic customer information"}. Replace the IDs, names, and expressions in the example with actual values.
   * 
   * This parameter is required.
   */
  command?: UpdateDimTableRequestCommand;
  /**
   * @remarks
   * Required. The ModelId of the dimension table. You can obtain it from the DIM row in the response of CreateDimTable or ListLogicalTables.
   * 
   * This parameter is required.
   * 
   * @example
   * 223396
   */
  modelId?: number;
  /**
   * @remarks
   * The tenant ID.
   * 
   * This parameter is required.
   * 
   * @example
   * 30001011
   */
  opTenantId?: number;
  /**
   * @remarks
   * The ID of the operator.
   * 
   * @example
   * 30001011
   */
  opUserId?: string;
  /**
   * @remarks
   * Required. The positive integer ID of the target project. In basic mode, operations are performed in the production environment. In standard mode, operations are performed in the development environment. You do not need to pass Env.
   * 
   * This parameter is required.
   * 
   * @example
   * 7308813864180736
   */
  projectId?: number;
  static names(): { [key: string]: string } {
    return {
      command: 'Command',
      modelId: 'ModelId',
      opTenantId: 'OpTenantId',
      opUserId: 'OpUserId',
      projectId: 'ProjectId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      command: UpdateDimTableRequestCommand,
      modelId: 'number',
      opTenantId: 'number',
      opUserId: 'string',
      projectId: 'number',
    };
  }

  validate() {
    if(this.command && typeof (this.command as any).validate === 'function') {
      (this.command as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

