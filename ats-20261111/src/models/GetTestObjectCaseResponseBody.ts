// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetTestObjectCaseResponseBodyDataCaseRef extends $dara.Model {
  /**
   * @remarks
   * 对象管理用例的数值 ID。
   * 
   * This parameter is required.
   */
  caseId?: number;
  /**
   * @remarks
   * 不可变用例版本号。
   * 
   * This parameter is required.
   */
  caseVersion?: number;
  /**
   * @remarks
   * 该用例版本的 SHA-256 内容摘要。
   * 
   * This parameter is required.
   */
  contentDigest?: string;
  /**
   * @remarks
   * 保存用例正文的固定 Git 提交。
   * 
   * This parameter is required.
   */
  gitCommit?: string;
  /**
   * @remarks
   * This parameter is required.
   */
  gitPath?: string;
  /**
   * @remarks
   * 已授权工作空间 UUID。
   * 
   * This parameter is required.
   */
  workspaceId?: string;
  static names(): { [key: string]: string } {
    return {
      caseId: 'CaseId',
      caseVersion: 'CaseVersion',
      contentDigest: 'ContentDigest',
      gitCommit: 'GitCommit',
      gitPath: 'GitPath',
      workspaceId: 'WorkspaceId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      caseId: 'number',
      caseVersion: 'number',
      contentDigest: 'string',
      gitCommit: 'string',
      gitPath: 'string',
      workspaceId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetTestObjectCaseResponseBodyDataContent extends $dara.Model {
  expect?: any;
  input?: any;
  /**
   * @remarks
   * This parameter is required.
   */
  parameters?: { [key: string]: any };
  /**
   * @remarks
   * 用例正文内的相对脚本引用。
   * 
   * This parameter is required.
   */
  scriptRefs?: string[];
  /**
   * @remarks
   * This parameter is required.
   */
  steps?: { [key: string]: any }[];
  /**
   * @remarks
   * This parameter is required.
   */
  unitTests?: { [key: string]: any }[];
  static names(): { [key: string]: string } {
    return {
      expect: 'Expect',
      input: 'Input',
      parameters: 'Parameters',
      scriptRefs: 'ScriptRefs',
      steps: 'Steps',
      unitTests: 'UnitTests',
    };
  }

  static types(): { [key: string]: any } {
    return {
      expect: 'any',
      input: 'any',
      parameters: { 'type': 'map', 'keyType': 'string', 'valueType': 'any' },
      scriptRefs: { 'type': 'array', 'itemType': 'string' },
      steps: { 'type': 'array', 'itemType': { 'type': 'map', 'keyType': 'string', 'valueType': 'any' } },
      unitTests: { 'type': 'array', 'itemType': { 'type': 'map', 'keyType': 'string', 'valueType': 'any' } },
    };
  }

  validate() {
    if(this.parameters) {
      $dara.Model.validateMap(this.parameters);
    }
    if(Array.isArray(this.scriptRefs)) {
      $dara.Model.validateArray(this.scriptRefs);
    }
    if(Array.isArray(this.steps)) {
      $dara.Model.validateArray(this.steps);
    }
    if(Array.isArray(this.unitTests)) {
      $dara.Model.validateArray(this.unitTests);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetTestObjectCaseResponseBodyDataDesignFeatures extends $dara.Model {
  /**
   * @remarks
   * 功能目前所在的模块，归档时省略。
   */
  currentModuleId?: string;
  /**
   * @remarks
   * 功能目录中的真实功能 UUID。
   * 
   * This parameter is required.
   */
  featureId?: string;
  /**
   * @remarks
   * 用例版本与功能的显式关联来源。
   * 
   * This parameter is required.
   */
  relationSource?: string;
  static names(): { [key: string]: string } {
    return {
      currentModuleId: 'CurrentModuleId',
      featureId: 'FeatureId',
      relationSource: 'RelationSource',
    };
  }

  static types(): { [key: string]: any } {
    return {
      currentModuleId: 'string',
      featureId: 'string',
      relationSource: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetTestObjectCaseResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * 该固定用例版本的已验证引用。
   * 
   * This parameter is required.
   */
  caseRef?: GetTestObjectCaseResponseBodyDataCaseRef;
  /**
   * @remarks
   * This parameter is required.
   */
  content?: GetTestObjectCaseResponseBodyDataContent;
  /**
   * @remarks
   * This parameter is required.
   */
  description?: string;
  /**
   * @remarks
   * 该固定版本已记录的功能设计关联，空数组表示无可见关联。
   * 
   * This parameter is required.
   */
  designFeatures?: GetTestObjectCaseResponseBodyDataDesignFeatures[];
  /**
   * @remarks
   * This parameter is required.
   */
  enabled?: boolean;
  /**
   * @remarks
   * This parameter is required.
   */
  name?: string;
  /**
   * @remarks
   * This parameter is required.
   */
  priority?: string;
  /**
   * @remarks
   * This parameter is required.
   */
  type?: string;
  static names(): { [key: string]: string } {
    return {
      caseRef: 'CaseRef',
      content: 'Content',
      description: 'Description',
      designFeatures: 'DesignFeatures',
      enabled: 'Enabled',
      name: 'Name',
      priority: 'Priority',
      type: 'Type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      caseRef: GetTestObjectCaseResponseBodyDataCaseRef,
      content: GetTestObjectCaseResponseBodyDataContent,
      description: 'string',
      designFeatures: { 'type': 'array', 'itemType': GetTestObjectCaseResponseBodyDataDesignFeatures },
      enabled: 'boolean',
      name: 'string',
      priority: 'string',
      type: 'string',
    };
  }

  validate() {
    if(this.caseRef && typeof (this.caseRef as any).validate === 'function') {
      (this.caseRef as any).validate();
    }
    if(this.content && typeof (this.content as any).validate === 'function') {
      (this.content as any).validate();
    }
    if(Array.isArray(this.designFeatures)) {
      $dara.Model.validateArray(this.designFeatures);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetTestObjectCaseResponseBody extends $dara.Model {
  /**
   * @remarks
   * This parameter is required.
   */
  data?: GetTestObjectCaseResponseBodyData;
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
      data: GetTestObjectCaseResponseBodyData,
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

