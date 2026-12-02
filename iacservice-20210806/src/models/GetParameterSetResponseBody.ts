// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetParameterSetResponseBodyParameterSetParameters extends $dara.Model {
  /**
   * @remarks
   * The parameter description.
   * 
   * @example
   * Auto created by CAP deployment.
   */
  description?: string;
  /**
   * @remarks
   * The parameter name.
   * 
   * @example
   * region
   */
  name?: string;
  /**
   * @remarks
   * Specifies whether the parameter is a secret parameter. Secret parameters are hidden in API responses and the console, and are stored in an encrypted format.
   * 
   * @example
   * true
   */
  secret?: boolean;
  /**
   * @remarks
   * The parameter status. Valid values:
   * 
   * - HAS_VALUE (default): A specific value is defined.
   * 
   * - EXPLICIT_NULL: Explicitly set to null.
   * 
   * @example
   * HAS_VALUE
   */
  status?: string;
  /**
   * @remarks
   * The parameter type, such as string, number, bool, map(string), or list(string).
   * 
   * @example
   * string
   */
  type?: string;
  /**
   * @remarks
   * The parameter value.
   * 
   * @example
   * cn-hangzhou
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

export class GetParameterSetResponseBodyParameterSetRelationList extends $dara.Model {
  /**
   * @remarks
   * The creation time, in UTC. The time follows the ISO 8601 standard in the YYYY-MM-DDTHH:mm:ssZ format.
   * 
   * @example
   * 2022-04-24T22:58:50Z
   */
  createTime?: string;
  /**
   * @remarks
   * The resource ID. If the resource type is ModuleVersion, the ID is a combination of <moduleId> and <moduleversion> separated by a hyphen, such as mod-34535345df123fr-v3.
   * 
   * @example
   * mod-433aead756057101546eb5d50c1
   */
  resourceId?: string;
  /**
   * @remarks
   * The resource type. Valid values:
   * 
   * - Module: Template.
   * - ModuleVersion: Template version.
   * - Task: Node.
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

export class GetParameterSetResponseBodyParameterSet extends $dara.Model {
  /**
   * @remarks
   * The creation time, in UTC. The time follows the ISO 8601 standard in the YYYY-MM-DDTHH:mm:ssZ format.
   * 
   * @example
   * 2022-01-30T02:14:16Z
   */
  createTime?: string;
  /**
   * @remarks
   * The parameter set description.
   * 
   * @example
   * This is parameterSet
   */
  description?: string;
  /**
   * @remarks
   * The parameter set name.
   * 
   * @example
   * demo
   */
  name?: string;
  /**
   * @remarks
   * The parameter set ID.
   * 
   * @example
   * pts-3b6cb9fa4751afff9c5e4e01624b9
   */
  parameterSetId?: string;
  /**
   * @remarks
   * The parameter set content.
   * 
   * @example
   * []
   */
  parameters?: GetParameterSetResponseBodyParameterSetParameters[];
  /**
   * @remarks
   * The association relationships.
   * 
   * @example
   * []
   */
  relationList?: GetParameterSetResponseBodyParameterSetRelationList[];
  static names(): { [key: string]: string } {
    return {
      createTime: 'createTime',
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
      description: 'string',
      name: 'string',
      parameterSetId: 'string',
      parameters: { 'type': 'array', 'itemType': GetParameterSetResponseBodyParameterSetParameters },
      relationList: { 'type': 'array', 'itemType': GetParameterSetResponseBodyParameterSetRelationList },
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

export class GetParameterSetResponseBody extends $dara.Model {
  /**
   * @remarks
   * The parameter set details.
   * 
   * @example
   * {\"relationList\": [], \"parameters\": [{\"type\": \"string\", \"name\": \"name\", \"value\": \"name2\"}], \"createTime\": \"2025-12-12T02:01:36Z\", \"parameterSetId\": \"pts-al121ol89j10unjl18d0ajt\", \"name\": \"FPbXlolxz\"}
   */
  parameterSet?: GetParameterSetResponseBodyParameterSet;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * 99905C7C-1320-5E7F-A798-3071482EB08E
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      parameterSet: 'parameterSet',
      requestId: 'requestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      parameterSet: GetParameterSetResponseBodyParameterSet,
      requestId: 'string',
    };
  }

  validate() {
    if(this.parameterSet && typeof (this.parameterSet as any).validate === 'function') {
      (this.parameterSet as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

