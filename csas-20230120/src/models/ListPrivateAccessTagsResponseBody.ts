// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListPrivateAccessTagsResponseBodyTags extends $dara.Model {
  /**
   * @remarks
   * The IDs of the private access applications.
   */
  applicationIds?: string[];
  /**
   * @remarks
   * The time when the private access tag was created.
   * 
   * @example
   * 2022-10-10 11:39:34
   */
  createTime?: string;
  /**
   * @remarks
   * The description of the private access tag.
   * 
   * @example
   * This is a private access tag
   */
  description?: string;
  /**
   * @remarks
   * The list of download control policy IDs associated with the label.
   */
  downloadControlPolicyIds?: string[];
  /**
   * @remarks
   * The name of the private access tag.
   * 
   * @example
   * tag_name
   */
  name?: string;
  /**
   * @remarks
   * The IDs of the private access policies.
   */
  policyIds?: string[];
  /**
   * @remarks
   * The ID of the private access tag.
   * 
   * @example
   * tag-d3f64e8bdd4a****
   */
  tagId?: string;
  /**
   * @remarks
   * The type of the private access tag. Valid values:
   * - **Default**: Default.
   * - **Custom**: Custom.
   * 
   * @example
   * Default
   */
  tagType?: string;
  static names(): { [key: string]: string } {
    return {
      applicationIds: 'ApplicationIds',
      createTime: 'CreateTime',
      description: 'Description',
      downloadControlPolicyIds: 'DownloadControlPolicyIds',
      name: 'Name',
      policyIds: 'PolicyIds',
      tagId: 'TagId',
      tagType: 'TagType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      applicationIds: { 'type': 'array', 'itemType': 'string' },
      createTime: 'string',
      description: 'string',
      downloadControlPolicyIds: { 'type': 'array', 'itemType': 'string' },
      name: 'string',
      policyIds: { 'type': 'array', 'itemType': 'string' },
      tagId: 'string',
      tagType: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.applicationIds)) {
      $dara.Model.validateArray(this.applicationIds);
    }
    if(Array.isArray(this.downloadControlPolicyIds)) {
      $dara.Model.validateArray(this.downloadControlPolicyIds);
    }
    if(Array.isArray(this.policyIds)) {
      $dara.Model.validateArray(this.policyIds);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListPrivateAccessTagsResponseBody extends $dara.Model {
  /**
   * @remarks
   * The ID of the request.
   * 
   * @example
   * 54C1D236-CDB9-586C-B44D-AFDCEA195545
   */
  requestId?: string;
  /**
   * @remarks
   * The list of private access tags.
   */
  tags?: ListPrivateAccessTagsResponseBodyTags[];
  /**
   * @remarks
   * The total number of private access tags.
   * 
   * @example
   * 1
   */
  totalNum?: number;
  static names(): { [key: string]: string } {
    return {
      requestId: 'RequestId',
      tags: 'Tags',
      totalNum: 'TotalNum',
    };
  }

  static types(): { [key: string]: any } {
    return {
      requestId: 'string',
      tags: { 'type': 'array', 'itemType': ListPrivateAccessTagsResponseBodyTags },
      totalNum: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.tags)) {
      $dara.Model.validateArray(this.tags);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

