// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListTestObjectFeaturesResponseBodyDataItemsTargetScopeApis extends $dara.Model {
  accessConfigKey?: string;
  configId?: string;
  documentedOnly?: boolean;
  /**
   * @remarks
   * This parameter is required.
   */
  method?: string;
  operationId?: string;
  /**
   * @remarks
   * This parameter is required.
   */
  path?: string;
  /**
   * @remarks
   * 对象下活动测试目标 UUID。
   */
  targetId?: string;
  static names(): { [key: string]: string } {
    return {
      accessConfigKey: 'AccessConfigKey',
      configId: 'ConfigId',
      documentedOnly: 'DocumentedOnly',
      method: 'Method',
      operationId: 'OperationId',
      path: 'Path',
      targetId: 'TargetId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      accessConfigKey: 'string',
      configId: 'string',
      documentedOnly: 'boolean',
      method: 'string',
      operationId: 'string',
      path: 'string',
      targetId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListTestObjectFeaturesResponseBodyDataItemsTargetScopeScenariosOperations extends $dara.Model {
  accessConfigKey?: string;
  configId?: string;
  documentedOnly?: boolean;
  /**
   * @remarks
   * This parameter is required.
   */
  method?: string;
  operationId?: string;
  /**
   * @remarks
   * This parameter is required.
   */
  path?: string;
  /**
   * @remarks
   * 对象下活动测试目标 UUID。
   */
  targetId?: string;
  static names(): { [key: string]: string } {
    return {
      accessConfigKey: 'AccessConfigKey',
      configId: 'ConfigId',
      documentedOnly: 'DocumentedOnly',
      method: 'Method',
      operationId: 'OperationId',
      path: 'Path',
      targetId: 'TargetId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      accessConfigKey: 'string',
      configId: 'string',
      documentedOnly: 'boolean',
      method: 'string',
      operationId: 'string',
      path: 'string',
      targetId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListTestObjectFeaturesResponseBodyDataItemsTargetScopeScenarios extends $dara.Model {
  constraints?: string[];
  expected?: string;
  /**
   * @remarks
   * This parameter is required.
   */
  id?: string;
  /**
   * @remarks
   * This parameter is required.
   */
  name?: string;
  operations?: ListTestObjectFeaturesResponseBodyDataItemsTargetScopeScenariosOperations[];
  requiredAssertions?: string[];
  static names(): { [key: string]: string } {
    return {
      constraints: 'Constraints',
      expected: 'Expected',
      id: 'Id',
      name: 'Name',
      operations: 'Operations',
      requiredAssertions: 'RequiredAssertions',
    };
  }

  static types(): { [key: string]: any } {
    return {
      constraints: { 'type': 'array', 'itemType': 'string' },
      expected: 'string',
      id: 'string',
      name: 'string',
      operations: { 'type': 'array', 'itemType': ListTestObjectFeaturesResponseBodyDataItemsTargetScopeScenariosOperations },
      requiredAssertions: { 'type': 'array', 'itemType': 'string' },
    };
  }

  validate() {
    if(Array.isArray(this.constraints)) {
      $dara.Model.validateArray(this.constraints);
    }
    if(Array.isArray(this.operations)) {
      $dara.Model.validateArray(this.operations);
    }
    if(Array.isArray(this.requiredAssertions)) {
      $dara.Model.validateArray(this.requiredAssertions);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListTestObjectFeaturesResponseBodyDataItemsTargetScope extends $dara.Model {
  apis?: ListTestObjectFeaturesResponseBodyDataItemsTargetScopeApis[];
  configIds?: string[];
  scenarios?: ListTestObjectFeaturesResponseBodyDataItemsTargetScopeScenarios[];
  targetIds?: string[];
  static names(): { [key: string]: string } {
    return {
      apis: 'Apis',
      configIds: 'ConfigIds',
      scenarios: 'Scenarios',
      targetIds: 'TargetIds',
    };
  }

  static types(): { [key: string]: any } {
    return {
      apis: { 'type': 'array', 'itemType': ListTestObjectFeaturesResponseBodyDataItemsTargetScopeApis },
      configIds: { 'type': 'array', 'itemType': 'string' },
      scenarios: { 'type': 'array', 'itemType': ListTestObjectFeaturesResponseBodyDataItemsTargetScopeScenarios },
      targetIds: { 'type': 'array', 'itemType': 'string' },
    };
  }

  validate() {
    if(Array.isArray(this.apis)) {
      $dara.Model.validateArray(this.apis);
    }
    if(Array.isArray(this.configIds)) {
      $dara.Model.validateArray(this.configIds);
    }
    if(Array.isArray(this.scenarios)) {
      $dara.Model.validateArray(this.scenarios);
    }
    if(Array.isArray(this.targetIds)) {
      $dara.Model.validateArray(this.targetIds);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListTestObjectFeaturesResponseBodyDataItems extends $dara.Model {
  description?: string;
  /**
   * @remarks
   * This parameter is required.
   */
  id?: string;
  /**
   * @remarks
   * 功能目录中的模块 UUID。
   * 
   * This parameter is required.
   */
  moduleId?: string;
  /**
   * @remarks
   * This parameter is required.
   */
  name?: string;
  /**
   * @remarks
   * This parameter is required.
   */
  position?: number;
  /**
   * @remarks
   * This parameter is required.
   */
  revision?: number;
  /**
   * @remarks
   * 当前对象目标类型下的功能适用范围。
   * 
   * This parameter is required.
   */
  targetScope?: ListTestObjectFeaturesResponseBodyDataItemsTargetScope;
  static names(): { [key: string]: string } {
    return {
      description: 'Description',
      id: 'Id',
      moduleId: 'ModuleId',
      name: 'Name',
      position: 'Position',
      revision: 'Revision',
      targetScope: 'TargetScope',
    };
  }

  static types(): { [key: string]: any } {
    return {
      description: 'string',
      id: 'string',
      moduleId: 'string',
      name: 'string',
      position: 'number',
      revision: 'number',
      targetScope: ListTestObjectFeaturesResponseBodyDataItemsTargetScope,
    };
  }

  validate() {
    if(this.targetScope && typeof (this.targetScope as any).validate === 'function') {
      (this.targetScope as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListTestObjectFeaturesResponseBodyDataModules extends $dara.Model {
  /**
   * @remarks
   * This parameter is required.
   */
  id?: string;
  /**
   * @remarks
   * This parameter is required.
   */
  name?: string;
  parentModuleId?: string;
  /**
   * @remarks
   * This parameter is required.
   */
  position?: number;
  static names(): { [key: string]: string } {
    return {
      id: 'Id',
      name: 'Name',
      parentModuleId: 'ParentModuleId',
      position: 'Position',
    };
  }

  static types(): { [key: string]: any } {
    return {
      id: 'string',
      name: 'string',
      parentModuleId: 'string',
      position: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListTestObjectFeaturesResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * This parameter is required.
   */
  catalogRevision?: number;
  /**
   * @remarks
   * missing 表示对象尚无地图。current、stale、invalidated 表示已有地图的来源状态；empty、rebuild_required、unknown 分别表示空地图、需要重建、无法核验。
   * 
   * This parameter is required.
   */
  featureMapStatus?: string;
  /**
   * @remarks
   * This parameter is required.
   */
  hasMore?: boolean;
  /**
   * @remarks
   * This parameter is required.
   */
  items?: ListTestObjectFeaturesResponseBodyDataItems[];
  /**
   * @remarks
   * 本页最多返回的条数，默认 20。
   * 
   * This parameter is required.
   */
  maxResults?: number;
  /**
   * @remarks
   * This parameter is required.
   */
  modules?: ListTestObjectFeaturesResponseBodyDataModules[];
  /**
   * @remarks
   * 同一 Action 和筛选条件下上一页返回的游标。
   */
  nextToken?: string;
  static names(): { [key: string]: string } {
    return {
      catalogRevision: 'CatalogRevision',
      featureMapStatus: 'FeatureMapStatus',
      hasMore: 'HasMore',
      items: 'Items',
      maxResults: 'MaxResults',
      modules: 'Modules',
      nextToken: 'NextToken',
    };
  }

  static types(): { [key: string]: any } {
    return {
      catalogRevision: 'number',
      featureMapStatus: 'string',
      hasMore: 'boolean',
      items: { 'type': 'array', 'itemType': ListTestObjectFeaturesResponseBodyDataItems },
      maxResults: 'number',
      modules: { 'type': 'array', 'itemType': ListTestObjectFeaturesResponseBodyDataModules },
      nextToken: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.items)) {
      $dara.Model.validateArray(this.items);
    }
    if(Array.isArray(this.modules)) {
      $dara.Model.validateArray(this.modules);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListTestObjectFeaturesResponseBody extends $dara.Model {
  /**
   * @remarks
   * This parameter is required.
   */
  data?: ListTestObjectFeaturesResponseBodyData;
  /**
   * @remarks
   * This parameter is required.
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      data: 'Data',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      data: ListTestObjectFeaturesResponseBodyData,
      requestId: 'string',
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

