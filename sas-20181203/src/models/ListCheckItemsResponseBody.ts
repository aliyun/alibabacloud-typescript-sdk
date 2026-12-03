// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListCheckItemsResponseBodyCheckItemsAssistInfo extends $dara.Model {
  /**
   * @remarks
   * The type of the help information for the check item risk. Valid values:
   * 
   * - **text**: text.
   * 
   * @example
   * text
   */
  type?: string;
  /**
   * @remarks
   * The content of the help information for the check item risk.
   * 
   * @example
   * test assistInfo.
   */
  value?: string;
  static names(): { [key: string]: string } {
    return {
      type: 'Type',
      value: 'Value',
    };
  }

  static types(): { [key: string]: any } {
    return {
      type: 'string',
      value: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListCheckItemsResponseBodyCheckItemsCheckPolicies extends $dara.Model {
  /**
   * @remarks
   * The ID of the requirement for the check item.
   * 
   * @example
   * 10000000001
   */
  requirementId?: number;
  /**
   * @remarks
   * The display name of the requirement for the check item.
   * 
   * @example
   * testRequirementShowName
   */
  requirementShowName?: string;
  /**
   * @remarks
   * The ID of the section for the check item.
   * 
   * @example
   * 10000000001
   */
  sectionId?: number;
  /**
   * @remarks
   * The display name of the section for the check item.
   * 
   * @example
   * testSectionShowName
   */
  sectionShowName?: string;
  /**
   * @remarks
   * The ID of the standard for the check item.
   * 
   * @example
   * 10000000001
   */
  standardId?: number;
  /**
   * @remarks
   * The display name of the standard for the check item.
   * 
   * @example
   * testStandardShowName
   */
  standardShowName?: string;
  /**
   * @remarks
   * The name of the associated policy category. Valid values:
   * - **AISPM**: AI configuration management (AI-SPM).
   * - **KISPM**: Kubernetes configuration management (KSPM).
   * - **IDENTITY_PERMISSION**: identity and permission management (CIEM).
   * - **RISK**: security risk.
   * - **COMPLIANCE**: compliance risk.
   * 
   * @example
   * AISPM
   */
  type?: string;
  static names(): { [key: string]: string } {
    return {
      requirementId: 'RequirementId',
      requirementShowName: 'RequirementShowName',
      sectionId: 'SectionId',
      sectionShowName: 'SectionShowName',
      standardId: 'StandardId',
      standardShowName: 'StandardShowName',
      type: 'Type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      requirementId: 'number',
      requirementShowName: 'string',
      sectionId: 'number',
      sectionShowName: 'string',
      standardId: 'number',
      standardShowName: 'string',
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

export class ListCheckItemsResponseBodyCheckItemsDescription extends $dara.Model {
  /**
   * @remarks
   * The type of the check description attribute. Valid values:
   * 
   * - **text**: text.
   * 
   * @example
   * text
   */
  type?: string;
  /**
   * @remarks
   * The specific content of the description.
   * 
   * @example
   * custom description.
   */
  value?: string;
  static names(): { [key: string]: string } {
    return {
      type: 'Type',
      value: 'Value',
    };
  }

  static types(): { [key: string]: any } {
    return {
      type: 'string',
      value: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListCheckItemsResponseBodyCheckItemsSolution extends $dara.Model {
  /**
   * @remarks
   * The type of the Solutions information for the check item. Valid values:
   * 
   * - **text**: text.
   * 
   * @example
   * text
   */
  type?: string;
  /**
   * @remarks
   * The content of the Solutions for the check item risk.
   * 
   * @example
   * test solution.
   */
  value?: string;
  static names(): { [key: string]: string } {
    return {
      type: 'Type',
      value: 'Value',
    };
  }

  static types(): { [key: string]: any } {
    return {
      type: 'string',
      value: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListCheckItemsResponseBodyCheckItems extends $dara.Model {
  /**
   * @remarks
   * The help information for the check item.
   */
  assistInfo?: ListCheckItemsResponseBodyCheckItemsAssistInfo;
  /**
   * @remarks
   * The ID of the check item.
   * 
   * @example
   * 100000000001
   */
  checkId?: number;
  /**
   * @remarks
   * The list of standards, requirements, and sections associated with the check result.
   */
  checkPolicies?: ListCheckItemsResponseBodyCheckItemsCheckPolicies[];
  /**
   * @remarks
   * The definition rule of the custom check item.
   * 
   * @example
   * {"AssociatedData":{"ToDataList":[{"DataName":"ACS_ECS_Instance","PropertyPath":"InstanceId","FromPropertyPath":"InstanceId"}]},"MatchProperty":{"Operator":"AND","MatchProperties":[{"DataName":"ACS_ECS_Disk","PropertyPath":"InstanceId","MatchOperator":"EQ","MatchPropertyValue":"testId"},{"DataName":"ACS_ECS_Instance","PropertyPath":"InstanceId","MatchOperator":"EQ","MatchPropertyValue":"testInstanceId"}]}}
   */
  checkRule?: string;
  /**
   * @remarks
   * The name of the check item.
   * 
   * @example
   * testCheckItemName
   */
  checkShowName?: string;
  /**
   * @remarks
   * The source type of the Threat Detection Service check item. Valid values:
   *  - **CUSTOM**: user-defined.
   *  - **SYSTEM**: predefined by the Threat Detection Service platform.
   * 
   * @example
   * SYSTEM
   */
  checkType?: string;
  /**
   * @remarks
   * The description of the check item.
   */
  description?: ListCheckItemsResponseBodyCheckItemsDescription;
  /**
   * @remarks
   * The asset subtype of the cloud service.
   * 
   * @example
   * DISK
   */
  instanceSubType?: string;
  /**
   * @remarks
   * The asset type of the cloud service.
   * 
   * @example
   * ECS
   */
  instanceType?: string;
  /**
   * @remarks
   * The remark information.
   * 
   * @example
   * remark.
   */
  remark?: string;
  /**
   * @remarks
   * The risk level of the check item. Valid values:
   * - **HIGH**: high risk.
   * - **MEDIUM**: medium risk.
   * - **LOW**: low risk.
   * 
   * @example
   * HIGH
   */
  riskLevel?: string;
  /**
   * @remarks
   * The Solutions information for the check item.
   */
  solution?: ListCheckItemsResponseBodyCheckItemsSolution;
  /**
   * @remarks
   * The status of the check item. Valid values:
   * - **EDIT**: editing.
   * - **RELEASE**: published.
   * 
   * @example
   * EDIT
   */
  status?: string;
  /**
   * @remarks
   * The cloud asset vendor.
   * 
   * @example
   * ALIYUN
   */
  vendor?: string;
  static names(): { [key: string]: string } {
    return {
      assistInfo: 'AssistInfo',
      checkId: 'CheckId',
      checkPolicies: 'CheckPolicies',
      checkRule: 'CheckRule',
      checkShowName: 'CheckShowName',
      checkType: 'CheckType',
      description: 'Description',
      instanceSubType: 'InstanceSubType',
      instanceType: 'InstanceType',
      remark: 'Remark',
      riskLevel: 'RiskLevel',
      solution: 'Solution',
      status: 'Status',
      vendor: 'Vendor',
    };
  }

  static types(): { [key: string]: any } {
    return {
      assistInfo: ListCheckItemsResponseBodyCheckItemsAssistInfo,
      checkId: 'number',
      checkPolicies: { 'type': 'array', 'itemType': ListCheckItemsResponseBodyCheckItemsCheckPolicies },
      checkRule: 'string',
      checkShowName: 'string',
      checkType: 'string',
      description: ListCheckItemsResponseBodyCheckItemsDescription,
      instanceSubType: 'string',
      instanceType: 'string',
      remark: 'string',
      riskLevel: 'string',
      solution: ListCheckItemsResponseBodyCheckItemsSolution,
      status: 'string',
      vendor: 'string',
    };
  }

  validate() {
    if(this.assistInfo && typeof (this.assistInfo as any).validate === 'function') {
      (this.assistInfo as any).validate();
    }
    if(Array.isArray(this.checkPolicies)) {
      $dara.Model.validateArray(this.checkPolicies);
    }
    if(this.description && typeof (this.description as any).validate === 'function') {
      (this.description as any).validate();
    }
    if(this.solution && typeof (this.solution as any).validate === 'function') {
      (this.solution as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListCheckItemsResponseBodyPageInfo extends $dara.Model {
  /**
   * @remarks
   * The number of entries returned on the current page during paging for a paged query.
   * 
   * @example
   * 20
   */
  count?: number;
  /**
   * @remarks
   * The page number of the current page during paging for a paged query.
   * 
   * @example
   * 1
   */
  currentPage?: number;
  /**
   * @remarks
   * The maximum number of entries returned per page during paging for a paged query.
   * 
   * @example
   * 20
   */
  pageSize?: number;
  /**
   * @remarks
   * The total number of entries returned.
   * 
   * @example
   * 100
   */
  totalCount?: number;
  static names(): { [key: string]: string } {
    return {
      count: 'Count',
      currentPage: 'CurrentPage',
      pageSize: 'PageSize',
      totalCount: 'TotalCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      count: 'number',
      currentPage: 'number',
      pageSize: 'number',
      totalCount: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListCheckItemsResponseBody extends $dara.Model {
  /**
   * @remarks
   * The check item information.
   */
  checkItems?: ListCheckItemsResponseBodyCheckItems[];
  /**
   * @remarks
   * The paging information for a paged query.
   */
  pageInfo?: ListCheckItemsResponseBodyPageInfo;
  /**
   * @remarks
   * The ID of the request, which is a unique identifier generated by Alibaba Cloud for the request. You can use the ID to troubleshoot issues.
   * 
   * @example
   * 7BC55C8F-226E-5AF5-9A2C-2EC43864****
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      checkItems: 'CheckItems',
      pageInfo: 'PageInfo',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      checkItems: { 'type': 'array', 'itemType': ListCheckItemsResponseBodyCheckItems },
      pageInfo: ListCheckItemsResponseBodyPageInfo,
      requestId: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.checkItems)) {
      $dara.Model.validateArray(this.checkItems);
    }
    if(this.pageInfo && typeof (this.pageInfo as any).validate === 'function') {
      (this.pageInfo as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

