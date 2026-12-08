// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class PrecheckResourceCountShrinkRequest extends $dara.Model {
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
  tagResourceMatchersShrink?: string;
  static names(): { [key: string]: string } {
    return {
      resourceType: 'ResourceType',
      tagResourceMatchersShrink: 'TagResourceMatchers',
    };
  }

  static types(): { [key: string]: any } {
    return {
      resourceType: 'string',
      tagResourceMatchersShrink: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

