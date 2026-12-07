// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UntagResourcesRequest extends $dara.Model {
  /**
   * @remarks
   * Specifies whether to remove all tags from the target file system.
   * 
   * This parameter takes effect only when TagKey.N is empty.
   * 
   * Valid values:
   * 
   * - true: Removes all tags from the target file system. If the file system has no tags, no operation is performed and a success response is returned.
   * - false: Does not execute the operation and directly returns a success response.
   * Default value: false.
   * 
   * @example
   * false
   */
  all?: boolean;
  /**
   * @remarks
   * The list of resource IDs.
   * 
   * The ID of the target resource. Valid values of N: 1 to 50.
   * 
   * This parameter is required.
   * 
   * @example
   * ["03e08484f0"]
   */
  resourceId?: string[];
  /**
   * @remarks
   * The resource type.
   * 
   * Valid values:
   * - filesystem: file system.
   * - accesspoint: access point.
   * 
   * This parameter is required.
   * 
   * @example
   * filesystem
   */
  resourceType?: string;
  /**
   * @remarks
   * The list of tag keys of the resource. You can specify up to 20 tag keys.
   * 
   * @example
   * nastest
   */
  tagKey?: string[];
  static names(): { [key: string]: string } {
    return {
      all: 'All',
      resourceId: 'ResourceId',
      resourceType: 'ResourceType',
      tagKey: 'TagKey',
    };
  }

  static types(): { [key: string]: any } {
    return {
      all: 'boolean',
      resourceId: { 'type': 'array', 'itemType': 'string' },
      resourceType: 'string',
      tagKey: { 'type': 'array', 'itemType': 'string' },
    };
  }

  validate() {
    if(Array.isArray(this.resourceId)) {
      $dara.Model.validateArray(this.resourceId);
    }
    if(Array.isArray(this.tagKey)) {
      $dara.Model.validateArray(this.tagKey);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

