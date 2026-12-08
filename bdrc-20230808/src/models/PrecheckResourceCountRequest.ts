// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class PrecheckResourceCountRequestTagResourceMatchers extends $dara.Model {
  /**
   * @remarks
   * The tag key.
   * 
   * This parameter is required.
   * 
   * @example
   * CreatedBy
   */
  key?: string;
  /**
   * @remarks
   * The operator.
   * 
   * This parameter is required.
   * 
   * @example
   * EQUAL
   */
  operator?: string;
  /**
   * @remarks
   * The list of tag values.
   */
  values?: string[];
  static names(): { [key: string]: string } {
    return {
      key: 'Key',
      operator: 'Operator',
      values: 'Values',
    };
  }

  static types(): { [key: string]: any } {
    return {
      key: 'string',
      operator: 'string',
      values: { 'type': 'array', 'itemType': 'string' },
    };
  }

  validate() {
    if(Array.isArray(this.values)) {
      $dara.Model.validateArray(this.values);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class PrecheckResourceCountRequest extends $dara.Model {
  /**
   * @remarks
   * The resource type. Optional. If not specified, no restriction is applied to the resource type.
   * 
   * @example
   * ACS::ECS::Instance
   */
  resourceType?: string;
  /**
   * @remarks
   * The tag resource matchers. Required. The list of rules used to match resources by tag. Each rule includes a key (the tag key), an operator (supports EQUAL for exact match of the tag key and value, KEY_EXIST for the existence of the tag key, and KEY_EXIST_NOT_EQUAL for the existence of the tag key with a mismatched value), and values (the list of tag values).
   * 
   * This parameter is required.
   */
  tagResourceMatchers?: PrecheckResourceCountRequestTagResourceMatchers[];
  static names(): { [key: string]: string } {
    return {
      resourceType: 'ResourceType',
      tagResourceMatchers: 'TagResourceMatchers',
    };
  }

  static types(): { [key: string]: any } {
    return {
      resourceType: 'string',
      tagResourceMatchers: { 'type': 'array', 'itemType': PrecheckResourceCountRequestTagResourceMatchers },
    };
  }

  validate() {
    if(Array.isArray(this.tagResourceMatchers)) {
      $dara.Model.validateArray(this.tagResourceMatchers);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

