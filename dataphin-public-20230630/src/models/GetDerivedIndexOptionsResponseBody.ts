// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetDerivedIndexOptionsResponseBodyDataParentsBizConditions extends $dara.Model {
  /**
   * @remarks
   * The ID of the business condition in this group. Specify this value in BizConditionId of the corresponding Parents element.
   * 
   * @example
   * 223532
   */
  bizConditionId?: number;
  /**
   * @remarks
   * The Chinese name of the business condition.
   * 
   * @example
   * Edit c21c3ac0ax
   */
  displayName?: string;
  /**
   * @remarks
   * The English name of the business condition.
   * 
   * @example
   * c21c3ac0ax
   */
  name?: string;
  static names(): { [key: string]: string } {
    return {
      bizConditionId: 'BizConditionId',
      displayName: 'DisplayName',
      name: 'Name',
    };
  }

  static types(): { [key: string]: any } {
    return {
      bizConditionId: 'number',
      displayName: 'string',
      name: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetDerivedIndexOptionsResponseBodyDataParentsDimensionsPaths extends $dara.Model {
  /**
   * @remarks
   * The original value of the statistical path. Pass this value as is to the Path parameter of the corresponding source and dimension.
   * 
   * @example
   * fct_c21c3ac0af.dim_c21c3ac0an
   */
  path?: string;
  /**
   * @remarks
   * The English name of the dimension role. If the selected path has a role, pass this value as is to the Role parameter.
   * 
   * @example
   * dim_c21c3ac0an
   */
  role?: string;
  /**
   * @remarks
   * The Chinese name of the dimension role. This value is for display purposes only and cannot be used as the Role parameter.
   * 
   * @example
   * Associated common dimension
   */
  roleDisplayName?: string;
  static names(): { [key: string]: string } {
    return {
      path: 'Path',
      role: 'Role',
      roleDisplayName: 'RoleDisplayName',
    };
  }

  static types(): { [key: string]: any } {
    return {
      path: 'string',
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

export class GetDerivedIndexOptionsResponseBodyDataParentsDimensions extends $dara.Model {
  /**
   * @remarks
   * The Chinese name of the dimension.
   * 
   * @example
   * Joint debugging c21c3ac0an
   */
  displayName?: string;
  /**
   * @remarks
   * The model ID of the candidate dimension. Use this ID together with the selected path and role under this dimension.
   * 
   * @example
   * 223396
   */
  modelId?: number;
  /**
   * @remarks
   * The English name of the dimension.
   * 
   * @example
   * dim_c21c3ac0an
   */
  name?: string;
  /**
   * @remarks
   * The available statistical paths for this dimension. Select one record and use Path and Role as a group. Do not concatenate them manually or mix roles from different paths.
   */
  paths?: GetDerivedIndexOptionsResponseBodyDataParentsDimensionsPaths[];
  static names(): { [key: string]: string } {
    return {
      displayName: 'DisplayName',
      modelId: 'ModelId',
      name: 'Name',
      paths: 'Paths',
    };
  }

  static types(): { [key: string]: any } {
    return {
      displayName: 'string',
      modelId: 'number',
      name: 'string',
      paths: { 'type': 'array', 'itemType': GetDerivedIndexOptionsResponseBodyDataParentsDimensionsPaths },
    };
  }

  validate() {
    if(Array.isArray(this.paths)) {
      $dara.Model.validateArray(this.paths);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetDerivedIndexOptionsResponseBodyDataParents extends $dara.Model {
  /**
   * @remarks
   * The ID of the source atomic metric in this group. Specify this value in Parents[].AtomicIndexId when creating or updating a derived metric. The source ID of a derived atomic metric may differ from the query input parameter.
   * 
   * @example
   * 223528
   */
  atomicIndexId?: number;
  /**
   * @remarks
   * The available business conditions for this source. Select at most one condition when filtering is required. If the list is empty, omit BizConditionId for this source.
   */
  bizConditions?: GetDerivedIndexOptionsResponseBodyDataParentsBizConditions[];
  /**
   * @remarks
   * The available dimensions and statistical paths for this source. You do not need to select a dimension for full-table statistics. The dimensions and roles selected for each source must be consistent.
   */
  dimensions?: GetDerivedIndexOptionsResponseBodyDataParentsDimensions[];
  /**
   * @remarks
   * The Chinese name of the source atomic metric.
   * 
   * @example
   * Edit c21c3ac0aa
   */
  displayName?: string;
  /**
   * @remarks
   * The English name of the source atomic metric.
   * 
   * @example
   * c21c3ac0aa
   */
  name?: string;
  static names(): { [key: string]: string } {
    return {
      atomicIndexId: 'AtomicIndexId',
      bizConditions: 'BizConditions',
      dimensions: 'Dimensions',
      displayName: 'DisplayName',
      name: 'Name',
    };
  }

  static types(): { [key: string]: any } {
    return {
      atomicIndexId: 'number',
      bizConditions: { 'type': 'array', 'itemType': GetDerivedIndexOptionsResponseBodyDataParentsBizConditions },
      dimensions: { 'type': 'array', 'itemType': GetDerivedIndexOptionsResponseBodyDataParentsDimensions },
      displayName: 'string',
      name: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.bizConditions)) {
      $dara.Model.validateArray(this.bizConditions);
    }
    if(Array.isArray(this.dimensions)) {
      $dara.Model.validateArray(this.dimensions);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetDerivedIndexOptionsResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The candidate items grouped by source atomic metric. A native atomic metric corresponds to itself. A derived atomic metric must be configured separately for each source. Do not reuse candidate items across sources.
   */
  parents?: GetDerivedIndexOptionsResponseBodyDataParents[];
  static names(): { [key: string]: string } {
    return {
      parents: 'Parents',
    };
  }

  static types(): { [key: string]: any } {
    return {
      parents: { 'type': 'array', 'itemType': GetDerivedIndexOptionsResponseBodyDataParents },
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

export class GetDerivedIndexOptionsResponseBody extends $dara.Model {
  /**
   * @remarks
   * The result code of the request. If the request fails, check this code together with Message to troubleshoot parameter, permission, or business validation errors.
   * 
   * @example
   * OK
   */
  code?: string;
  /**
   * @remarks
   * The available options for creating a derived metric under the current atomic metric and statistical period.
   */
  data?: GetDerivedIndexOptionsResponseBodyData;
  /**
   * @remarks
   * The HTTP status code of the request. The business success depends on the Success field and the specific operation result.
   * 
   * @example
   * 200
   */
  httpStatusCode?: number;
  /**
   * @remarks
   * The result message of the request. If the request fails, check this message together with Code and RequestId to locate the issue.
   * 
   * @example
   * successful
   */
  message?: string;
  /**
   * @remarks
   * The trace ID of the request. Provide this value when troubleshooting API errors. Do not use it as a model ID or an asynchronous query credential.
   * 
   * @example
   * 75DD06F8-1661-5A6E-B0A6-7E23133BDC60
   */
  requestId?: string;
  /**
   * @remarks
   * Indicates whether the request is successful. If the value is false, check Code and Message. If the value is true, read Data.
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
      data: GetDerivedIndexOptionsResponseBodyData,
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

