// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class BatchCreateDerivedIndexesRequestCommandItemsParentsDimensions extends $dara.Model {
  /**
   * @remarks
   * Required for each dimension. The dimension table ID, which is obtained from Dimensions[].ModelId of the current source.
   * 
   * This parameter is required.
   * 
   * @example
   * 223396
   */
  modelId?: number;
  /**
   * @remarks
   * Optional. The path. Copy Paths[].Path from the source as is. This parameter is required only when the path cannot be uniquely determined by ModelId and Role. Do not concatenate the path manually.
   * 
   * @example
   * fct_c21c3ac0af.dim_c21c3ac0an
   */
  path?: string;
  /**
   * @remarks
   * Optional. The role. Use the original value of the corresponding Paths[].Role. Pass this parameter to eliminate ambiguity when a dimension has multiple roles. You cannot use the Chinese name of the role.
   * 
   * @example
   * dim_c21c3ac0an
   */
  role?: string;
  static names(): { [key: string]: string } {
    return {
      modelId: 'ModelId',
      path: 'Path',
      role: 'Role',
    };
  }

  static types(): { [key: string]: any } {
    return {
      modelId: 'number',
      path: 'string',
      role: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class BatchCreateDerivedIndexesRequestCommandItemsParents extends $dara.Model {
  /**
   * @remarks
   * Required for each source. The corresponding Parents[].AtomicIndexId returned by GetDerivedIndexOptions. The same source can only appear once. For derived atomic metrics, you must specify the actual source IDs separately.
   * 
   * This parameter is required.
   * 
   * @example
   * 223528
   */
  atomicIndexId?: number;
  /**
   * @remarks
   * Optional. The business condition ID. You can select at most one business condition for each source. You can only use the BizConditionId from the BizConditions list of the same source. If omitted, no condition is applied to the source.
   * 
   * @example
   * 223532
   */
  bizConditionId?: number;
  /**
   * @remarks
   * Optional. The dimensions. If omitted or set to [], it indicates that this source is not divided by dimension. For multiple sources, you must select the same combination of dimensions and roles. The same dimension and role cannot be repeated.
   */
  dimensions?: BatchCreateDerivedIndexesRequestCommandItemsParentsDimensions[];
  static names(): { [key: string]: string } {
    return {
      atomicIndexId: 'AtomicIndexId',
      bizConditionId: 'BizConditionId',
      dimensions: 'Dimensions',
    };
  }

  static types(): { [key: string]: any } {
    return {
      atomicIndexId: 'number',
      bizConditionId: 'number',
      dimensions: { 'type': 'array', 'itemType': BatchCreateDerivedIndexesRequestCommandItemsParentsDimensions },
    };
  }

  validate() {
    if(Array.isArray(this.dimensions)) {
      $dara.Model.validateArray(this.dimensions);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class BatchCreateDerivedIndexesRequestCommandItems extends $dara.Model {
  /**
   * @remarks
   * Required. The ID of the submitted atomic metric to be calculated for this item. It must be consistent with the input parameter of GetDerivedIndexOptions. You can select a native or derived atomic metric.
   * 
   * This parameter is required.
   * 
   * @example
   * 223528
   */
  atomicIndexId?: number;
  /**
   * @remarks
   * Optional. The business meaning of the metric.
   * 
   * @example
   * c21c3ac0ad
   */
  description?: string;
  /**
   * @remarks
   * Required. The non-empty Chinese display name. It is used for display in the product console and for name-based search.
   * 
   * This parameter is required.
   * 
   * @example
   * 联调c21c3ac0ad
   */
  displayName?: string;
  /**
   * @remarks
   * Optional. The business definition description of the metric, such as "Calculated based on the actual payment amount of orders, excluding refunds". It is not used to execute calculations.
   * 
   * @example
   * Calculate the metric value for the last day by common dimension
   */
  metricDefinition?: string;
  /**
   * @remarks
   * Required. The full English name. Each derived metric must be named individually. Use different names within the same batch.
   * 
   * This parameter is required.
   * 
   * @example
   * c21c3ac0ad
   */
  name?: string;
  /**
   * @remarks
   * Optional. The parent items. If omitted or set to [], it indicates full-table statistics without conditions. Fill in the items separately according to the sources returned by GetDerivedIndexOptions. When selecting dimensions, the dimension IDs and role sets of all sources must be consistent, but the statistical paths can be different.
   */
  parents?: BatchCreateDerivedIndexesRequestCommandItemsParents[];
  /**
   * @remarks
   * Required. The statistical period ID obtained from ListStatPeriods. It must be consistent with the period used to query candidate configurations for this item. Do not pass enumeration names such as DAY.
   * 
   * This parameter is required.
   * 
   * @example
   * 120024
   */
  statPeriodId?: number;
  static names(): { [key: string]: string } {
    return {
      atomicIndexId: 'AtomicIndexId',
      description: 'Description',
      displayName: 'DisplayName',
      metricDefinition: 'MetricDefinition',
      name: 'Name',
      parents: 'Parents',
      statPeriodId: 'StatPeriodId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      atomicIndexId: 'number',
      description: 'string',
      displayName: 'string',
      metricDefinition: 'string',
      name: 'string',
      parents: { 'type': 'array', 'itemType': BatchCreateDerivedIndexesRequestCommandItemsParents },
      statPeriodId: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.parents)) {
      $dara.Model.validateArray(this.parents);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class BatchCreateDerivedIndexesRequestCommand extends $dara.Model {
  /**
   * @remarks
   * Required. The non-empty array of derived metric definitions. The array cannot contain null values. All items are written to the same project. Each item independently selects an atomic metric and a statistical period. The data type inherits the data type of the selected atomic metric. The results correspond to the input by array index.
   * 
   * This parameter is required.
   */
  items?: BatchCreateDerivedIndexesRequestCommandItems[];
  static names(): { [key: string]: string } {
    return {
      items: 'Items',
    };
  }

  static types(): { [key: string]: any } {
    return {
      items: { 'type': 'array', 'itemType': BatchCreateDerivedIndexesRequestCommandItems },
    };
  }

  validate() {
    if(Array.isArray(this.items)) {
      $dara.Model.validateArray(this.items);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class BatchCreateDerivedIndexesRequest extends $dara.Model {
  /**
   * @remarks
   * Required. The JSON object. The following example uses a common atomic metric and a business condition to calculate statistics across the entire table. Example: {"Items":[{"Name":"paid_amount_1d","DisplayName":"Payment amount in the last day","AtomicIndexId":501,"StatPeriodId":601,"Parents":[{"AtomicIndexId":501,"BizConditionId":701}]}]}. Replace the IDs, names, and expressions in the example with actual values.
   * 
   * This parameter is required.
   */
  command?: BatchCreateDerivedIndexesRequestCommand;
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
   * Required. The positive integer ID of the target project. In Basic mode, operations are performed in the production environment. In Standard mode, operations are performed in the development environment. You do not need to pass the Env parameter.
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
      opTenantId: 'OpTenantId',
      opUserId: 'OpUserId',
      projectId: 'ProjectId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      command: BatchCreateDerivedIndexesRequestCommand,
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

