// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListPrivateAccessTagsRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the private access application. You can obtain the value from the following operations:
   * - [ListPrivateAccessApplications](~~ListPrivateAccessApplications~~): List private access applications.
   * - [CreatePrivateAccessApplication](~~CreatePrivateAccessApplication~~): Create a private access application.
   * 
   * @example
   * pa-application-e12860ef6c48****
   */
  applicationId?: string;
  /**
   * @remarks
   * The page number for paging in a paged query. Valid values: 1 to 10000.
   * 
   * This parameter is required.
   * 
   * @example
   * 1
   */
  currentPage?: number;
  /**
   * @remarks
   * The name of the private access tag. The name must be 1 to 128 characters in length, and can contain Chinese characters, uppercase and lowercase letters, digits, periods (.), underscores (_), and hyphens (-).
   * 
   * @example
   * tag_name
   */
  name?: string;
  /**
   * @remarks
   * The page size Settings for paging in a paged query. Valid values: 1 to 1000.
   * 
   * This parameter is required.
   * 
   * @example
   * 10
   */
  pageSize?: number;
  /**
   * @remarks
   * The ID of the private access policy. You can obtain the value from the following operations:
   * - [ListPrivateAccessPolices](~~ListPrivateAccessPolices~~): List private access policies.
   * - [CreatePrivateAccessPolicy](~~CreatePrivateAccessPolicy~~): Create a private access policy.
   * 
   * @example
   * pa-policy-54a7838a48bf****
   */
  policyId?: string;
  /**
   * @remarks
   * Specifies whether to enable the simple query mode. A value of true indicates that the PolicyId field is not queried.
   * 
   * @example
   * true
   */
  simpleMode?: boolean;
  /**
   * @remarks
   * The IDs of the private access tags. You can specify up to 100 private access tag IDs.
   */
  tagIds?: string[];
  static names(): { [key: string]: string } {
    return {
      applicationId: 'ApplicationId',
      currentPage: 'CurrentPage',
      name: 'Name',
      pageSize: 'PageSize',
      policyId: 'PolicyId',
      simpleMode: 'SimpleMode',
      tagIds: 'TagIds',
    };
  }

  static types(): { [key: string]: any } {
    return {
      applicationId: 'string',
      currentPage: 'number',
      name: 'string',
      pageSize: 'number',
      policyId: 'string',
      simpleMode: 'boolean',
      tagIds: { 'type': 'array', 'itemType': 'string' },
    };
  }

  validate() {
    if(Array.isArray(this.tagIds)) {
      $dara.Model.validateArray(this.tagIds);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

