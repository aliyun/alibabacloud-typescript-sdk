// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UntagResourcesRequest extends $dara.Model {
  /**
   * @remarks
   * Specifies whether to remove all tags. Default value: false. Valid values:
   * - false: removes only the tags specified in the tags list.
   * - true: removes all tags that are bound to the resource.
   * 
   * @example
   * false
   */
  all?: boolean;
  /**
   * @remarks
   * The list of resource IDs. You can remove tags from only one resource at a time. Therefore, you can specify only one resource ID.
   * 
   * This parameter is required.
   * 
   * @example
   * ["ali-test-project"]
   */
  resourceId?: string[];
  /**
   * @remarks
   * The type of the resource. Valid values:
   * - project: project.
   * - logstore: Logstore.
   * - dashboard: dashboard.
   * - machinegroup: machine group.
   * - logtailconfig: Logtail configuration.
   * 
   * @example
   * project
   */
  resourceType?: string;
  /**
   * @remarks
   * The list of tag keys. When all is set to false, only the tags in this list are removed.
   */
  tags?: string[];
  static names(): { [key: string]: string } {
    return {
      all: 'all',
      resourceId: 'resourceId',
      resourceType: 'resourceType',
      tags: 'tags',
    };
  }

  static types(): { [key: string]: any } {
    return {
      all: 'boolean',
      resourceId: { 'type': 'array', 'itemType': 'string' },
      resourceType: 'string',
      tags: { 'type': 'array', 'itemType': 'string' },
    };
  }

  validate() {
    if(Array.isArray(this.resourceId)) {
      $dara.Model.validateArray(this.resourceId);
    }
    if(Array.isArray(this.tags)) {
      $dara.Model.validateArray(this.tags);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

