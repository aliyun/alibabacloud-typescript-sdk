// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class TagResourcesRequestTag extends $dara.Model {
  /**
   * @remarks
   * The tag key of the resource.
   * 
   * Valid values of N: 1 to 20. The value cannot be an empty string. It can be up to 128 characters in length, and cannot start with aliyun or acs:. It cannot contain http:// or https://.
   * 
   * @example
   * operator
   */
  key?: string;
  /**
   * @remarks
   * The tag value of the resource.
   * 
   * Valid values of N: 1 to 20. The value can be an empty string. It can be up to 128 characters in length, and cannot contain http:// or https://.
   * 
   * @example
   * alice
   */
  value?: string;
  static names(): { [key: string]: string } {
    return {
      key: 'Key',
      value: 'Value',
    };
  }

  static types(): { [key: string]: any } {
    return {
      key: 'string',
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

export class TagResourcesRequest extends $dara.Model {
  /**
   * @remarks
   * The resource ID.
   * 
   * Valid values of N: 1 to 50.
   * If the resource type is user, the resource ID is the Resource Access Management (RAM) user ID.
   * > You must specify either the ResourceId or ResourcePrincipalName parameter, but not both.
   */
  resourceId?: string[];
  /**
   * @remarks
   * The resource name.
   * 
   * Valid values of N: 1 to 50.
   * If the resource type is user, the resource name is the username of the Resource Access Management (RAM) user.
   * > You must specify either the ResourceId or ResourcePrincipalName parameter, but not both.
   */
  resourcePrincipalName?: string[];
  /**
   * @remarks
   * The resource type. Valid values:
   * 
   * - user: Resource Access Management (RAM) user.
   * 
   * @example
   * user
   */
  resourceType?: string;
  /**
   * @remarks
   * The tag key of the resource.
   * 
   * Valid values of N: 1 to 20. If specified, the value cannot be an empty string. The value can be up to 128 characters in length. It cannot start with aliyun or acs:, and cannot contain `http://` or `https://`.
   */
  tag?: TagResourcesRequestTag[];
  static names(): { [key: string]: string } {
    return {
      resourceId: 'ResourceId',
      resourcePrincipalName: 'ResourcePrincipalName',
      resourceType: 'ResourceType',
      tag: 'Tag',
    };
  }

  static types(): { [key: string]: any } {
    return {
      resourceId: { 'type': 'array', 'itemType': 'string' },
      resourcePrincipalName: { 'type': 'array', 'itemType': 'string' },
      resourceType: 'string',
      tag: { 'type': 'array', 'itemType': TagResourcesRequestTag },
    };
  }

  validate() {
    if(Array.isArray(this.resourceId)) {
      $dara.Model.validateArray(this.resourceId);
    }
    if(Array.isArray(this.resourcePrincipalName)) {
      $dara.Model.validateArray(this.resourcePrincipalName);
    }
    if(Array.isArray(this.tag)) {
      $dara.Model.validateArray(this.tag);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

