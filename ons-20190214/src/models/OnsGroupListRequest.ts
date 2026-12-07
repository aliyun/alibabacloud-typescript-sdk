// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class OnsGroupListRequestTag extends $dara.Model {
  /**
   * @remarks
   * The tag key of the group ID. You must specify both **Key** and **Value** or leave both empty. If you specify both, the system filters group IDs based on the tag. If you leave both empty, all group IDs are queried.
   * 
   * - If you specify this parameter, the value cannot be an empty string.
   * - The value can be up to 128 characters in length. It cannot start with `aliyun` or `acs:`, and cannot contain `http://` or `https://`.
   * 
   * This parameter is required.
   * 
   * @example
   * CartService
   */
  key?: string;
  /**
   * @remarks
   * The tag value of the group ID. You must specify both **Key** and **Value** or leave both empty. If you specify both, the system filters group IDs based on the tag. If you leave both empty, all group IDs are queried.
   * 
   * - If you specify this parameter, the value can be an empty string.
   * - The value can be up to 128 characters in length. It cannot start with `aliyun` or `acs:`, and cannot contain `http://` or `https://`.
   * 
   * This parameter is required.
   * 
   * @example
   * ServiceA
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

export class OnsGroupListRequest extends $dara.Model {
  /**
   * @remarks
   * The group ID used for fuzzy match. If you do not specify this parameter, all group IDs are queried.
   * 
   * If you enter GID_ABC, a fuzzy match is performed by using prefix and suffix matching. All group IDs that contain \*GID_ABC\* are returned, such as GID_test_GID_ABC_123 and GID_ABC_356.
   * 
   * @example
   * GID_test_group_id
   */
  groupId?: string;
  /**
   * @remarks
   * The protocol applicable to the queried group IDs. Group IDs for the TCP protocol and the HTTP protocol cannot be shared and must be created separately. Valid values:
   * 
   * - **tcp**: the default value. This value indicates that the group ID is applicable only to message sending and receiving over the TCP protocol.
   * - **http**: This value indicates that the group ID is applicable only to message sending and receiving over the HTTP protocol.
   * 
   * @example
   * tcp
   */
  groupType?: string;
  /**
   * @remarks
   * The instance ID corresponding to the group ID for which you want to retrieve the resources.
   * 
   * @example
   * MQ_INST_111111111111_DOxxxxxx
   */
  instanceId?: string;
  /**
   * @remarks
   * The maximum number of entries per page. Valid values: 1 to 1000. If you do not specify this parameter, pagination is not applied and all data is returned for compatibility with earlier API versions. If you specify this parameter, pagination is applied.
   * 
   * @example
   * 10
   */
  maxResults?: number;
  /**
   * @remarks
   * The NextToken returned from the previous call. Do not specify this parameter for the first query. You must specify this parameter together with MaxResults. If you specify only this parameter, a parameter error is reported.
   * 
   * @example
   * FFmyTO70tTpLG6I3FmYAXG****
   */
  nextToken?: string;
  /**
   * @remarks
   * The list of tags bound to the group IDs. The list can contain up to 20 elements.
   */
  tag?: OnsGroupListRequestTag[];
  static names(): { [key: string]: string } {
    return {
      groupId: 'GroupId',
      groupType: 'GroupType',
      instanceId: 'InstanceId',
      maxResults: 'MaxResults',
      nextToken: 'NextToken',
      tag: 'Tag',
    };
  }

  static types(): { [key: string]: any } {
    return {
      groupId: 'string',
      groupType: 'string',
      instanceId: 'string',
      maxResults: 'number',
      nextToken: 'string',
      tag: { 'type': 'array', 'itemType': OnsGroupListRequestTag },
    };
  }

  validate() {
    if(Array.isArray(this.tag)) {
      $dara.Model.validateArray(this.tag);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

