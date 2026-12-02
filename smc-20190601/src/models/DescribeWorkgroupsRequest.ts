// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeWorkgroupsRequestTag extends $dara.Model {
  /**
   * @remarks
   * The tag key of the workgroup. The tag key can be up to 128 characters in length. If you specify this parameter, the value cannot be an empty string. The value cannot start with `aliyun` or `acs:`, and cannot contain `http://` or `https://`.
   * 
   * @example
   * TestKey
   */
  key?: string;
  /**
   * @remarks
   * The tag value of the workgroup. The tag value can be up to 128 characters in length. If you specify this parameter, the value can be an empty string. The value cannot contain `http://` or `https://`.
   * 
   * @example
   * TestValue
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

export class DescribeWorkgroupsRequest extends $dara.Model {
  /**
   * @remarks
   * The workgroup name.
   * 
   * @example
   * test
   */
  name?: string;
  ownerId?: number;
  /**
   * @remarks
   * The page number of the workgroup list. Pages start from 1. Default value: 1.
   * 
   * @example
   * 1
   */
  pageNumber?: number;
  /**
   * @remarks
   * The number of entries per page for a paged query. Maximum value: 50. Default value: 10.
   * 
   * @example
   * 10
   */
  pageSize?: number;
  resourceOwnerAccount?: string;
  /**
   * @remarks
   * The status of the workgroup. Valid values:
   * 
   * - NotStarted: not started
   * - InProgress: in progress
   * - Cutover: in cutover
   * - Completed: completed
   * 
   * @example
   * InProgress
   */
  status?: string;
  /**
   * @remarks
   * The tag array. Array length: 1 to 20. If the array contains multiple tag objects, the tag keys must be unique.
   */
  tag?: DescribeWorkgroupsRequestTag[];
  /**
   * @remarks
   * The list of workgroup IDs. You can specify up to 50 workgroup IDs.
   */
  workgroupId?: string[];
  static names(): { [key: string]: string } {
    return {
      name: 'Name',
      ownerId: 'OwnerId',
      pageNumber: 'PageNumber',
      pageSize: 'PageSize',
      resourceOwnerAccount: 'ResourceOwnerAccount',
      status: 'Status',
      tag: 'Tag',
      workgroupId: 'WorkgroupId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      name: 'string',
      ownerId: 'number',
      pageNumber: 'number',
      pageSize: 'number',
      resourceOwnerAccount: 'string',
      status: 'string',
      tag: { 'type': 'array', 'itemType': DescribeWorkgroupsRequestTag },
      workgroupId: { 'type': 'array', 'itemType': 'string' },
    };
  }

  validate() {
    if(Array.isArray(this.tag)) {
      $dara.Model.validateArray(this.tag);
    }
    if(Array.isArray(this.workgroupId)) {
      $dara.Model.validateArray(this.workgroupId);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

