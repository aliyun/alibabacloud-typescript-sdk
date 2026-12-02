// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListParameterSetsResponseBodyParameterSetsParameters extends $dara.Model {
  /**
   * @remarks
   * The description of the parameter.
   * 
   * @example
   * Managed By AgentLoop AgentSpace joychou-agent-space
   */
  description?: string;
  /**
   * @remarks
   * The name of the parameter.
   * 
   * @example
   * region
   */
  name?: string;
  /**
   * @remarks
   * Specifies whether the parameter is confidential. Confidential parameters are hidden in API responses and the console, and are encrypted for storage.
   */
  secret?: boolean;
  /**
   * @remarks
   * The status of the parameter. Valid values:
   * 
   * - HAS_VALUE: A specific value is defined. This is the default value.
   * 
   * - EXPLICIT_NULL: The value is explicitly set to null.
   * 
   * @example
   * HAS_VALUE
   */
  status?: string;
  /**
   * @remarks
   * The type of the parameter. Valid values: string, number, bool, map(string), and list(string).
   * 
   * @example
   * string
   */
  type?: string;
  /**
   * @remarks
   * The value of the parameter.
   * 
   * @example
   * cn-beijing
   */
  value?: any;
  static names(): { [key: string]: string } {
    return {
      description: 'description',
      name: 'name',
      secret: 'secret',
      status: 'status',
      type: 'type',
      value: 'value',
    };
  }

  static types(): { [key: string]: any } {
    return {
      description: 'string',
      name: 'string',
      secret: 'boolean',
      status: 'string',
      type: 'string',
      value: 'any',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListParameterSetsResponseBodyParameterSetsRelationList extends $dara.Model {
  /**
   * @remarks
   * The creation time. The time is displayed in UTC in the ISO 8601 format: YYYY-MM-DDTHH:mm:ssZ.
   * 
   * @example
   * 2022-06-09T03:46:18Z
   */
  createTime?: string;
  /**
   * @remarks
   * The ID of the resource. If the resource type is ModuleVersion, the ID is concatenated in the <moduleId>-<moduleversion> format, such as mod-34535345df123fr-v3.
   * 
   * @example
   * task-433aead756057ffdf5326bf1e12ed
   */
  resourceId?: string;
  /**
   * @remarks
   * The type of the resource. Valid values:
   * 
   * - Module: template
   * - ModuleVersion: template version
   * - Task: node
   * 
   * @example
   * Module
   */
  resourceType?: string;
  static names(): { [key: string]: string } {
    return {
      createTime: 'createTime',
      resourceId: 'resourceId',
      resourceType: 'resourceType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      createTime: 'string',
      resourceId: 'string',
      resourceType: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListParameterSetsResponseBodyParameterSets extends $dara.Model {
  /**
   * @remarks
   * The creation time. The time is displayed in UTC in the ISO 8601 format: YYYY-MM-DDTHH:mm:ssZ.
   * 
   * @example
   * 2022-05-14T10:05:19Z
   */
  createTime?: string;
  /**
   * @remarks
   * Specifies whether deletion protection is enabled.
   * 
   * @example
   * false
   */
  deletionProtection?: boolean;
  /**
   * @remarks
   * The description of the parameter set.
   * 
   * @example
   * This is parameterSet
   */
  description?: string;
  /**
   * @remarks
   * The name of the parameter set.
   * 
   * @example
   * demo
   */
  name?: string;
  /**
   * @remarks
   * The ID of the parameter set.
   * 
   * @example
   * pts-433aead756057ea135b21e89c
   */
  parameterSetId?: string;
  /**
   * @remarks
   * The content of the parameter set.
   */
  parameters?: ListParameterSetsResponseBodyParameterSetsParameters[];
  /**
   * @remarks
   * The association relationships.
   * 
   * @example
   * []
   */
  relationList?: ListParameterSetsResponseBodyParameterSetsRelationList[];
  static names(): { [key: string]: string } {
    return {
      createTime: 'createTime',
      deletionProtection: 'deletionProtection',
      description: 'description',
      name: 'name',
      parameterSetId: 'parameterSetId',
      parameters: 'parameters',
      relationList: 'relationList',
    };
  }

  static types(): { [key: string]: any } {
    return {
      createTime: 'string',
      deletionProtection: 'boolean',
      description: 'string',
      name: 'string',
      parameterSetId: 'string',
      parameters: { 'type': 'array', 'itemType': ListParameterSetsResponseBodyParameterSetsParameters },
      relationList: { 'type': 'array', 'itemType': ListParameterSetsResponseBodyParameterSetsRelationList },
    };
  }

  validate() {
    if(Array.isArray(this.parameters)) {
      $dara.Model.validateArray(this.parameters);
    }
    if(Array.isArray(this.relationList)) {
      $dara.Model.validateArray(this.relationList);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListParameterSetsResponseBody extends $dara.Model {
  /**
   * @remarks
   * The page number. Default value: 1.
   * 
   * @example
   * 1
   */
  pageNumber?: number;
  /**
   * @remarks
   * The number of entries to return on each page. Default value: 20. Minimum value: 1. Maximum value: 200.
   * 
   * @example
   * 20
   */
  pageSize?: number;
  /**
   * @remarks
   * The parameter sets.
   */
  parameterSets?: ListParameterSetsResponseBodyParameterSets[];
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * 4E188A8C-D77A-53F2-9578-E9AD8ABF2FA9
   */
  requestId?: string;
  /**
   * @remarks
   * The total number of records.
   * 
   * @example
   * 50
   */
  totalCount?: number;
  static names(): { [key: string]: string } {
    return {
      pageNumber: 'pageNumber',
      pageSize: 'pageSize',
      parameterSets: 'parameterSets',
      requestId: 'requestId',
      totalCount: 'totalCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      pageNumber: 'number',
      pageSize: 'number',
      parameterSets: { 'type': 'array', 'itemType': ListParameterSetsResponseBodyParameterSets },
      requestId: 'string',
      totalCount: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.parameterSets)) {
      $dara.Model.validateArray(this.parameterSets);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

