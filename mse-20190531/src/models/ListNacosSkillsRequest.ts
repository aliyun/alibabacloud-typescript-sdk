// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListNacosSkillsRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the Nacos instance.
   * 
   * This parameter is required.
   * 
   * @example
   * mse-cn-0d9example
   */
  instanceId?: string;
  /**
   * @remarks
   * An optional pagination parameter that specifies the maximum number of records expected to be returned for a single request. The existing page-based pagination still uses PageNo and PageSize.
   * 
   * @example
   * 10
   */
  maxResults?: number;
  /**
   * @remarks
   * The ID of the namespace in the target Nacos instance. To specify the default namespace, explicitly pass public.
   * 
   * This parameter is required.
   * 
   * @example
   * 550e8400-e29b-41d4-a716-446655440000
   */
  namespaceId?: string;
  /**
   * @remarks
   * An optional pagination parameter. Use the NextToken returned in the response to query subsequent data. You do not need to specify this parameter if you do not use cursor-based pagination.
   * 
   * @example
   * next-page-token
   */
  nextToken?: string;
  /**
   * @remarks
   * The field used for sorting. Valid values: download_count. Default value: gmt_modified.
   * 
   * @example
   * download_count
   */
  orderBy?: string;
  /**
   * @remarks
   * Filters skills by owner.
   * 
   * @example
   * user123
   */
  owner?: string;
  /**
   * @remarks
   * The page number. Default value: 1.
   * 
   * @example
   * 1
   */
  pageNo?: number;
  /**
   * @remarks
   * The number of entries per page. Default value: 10. Maximum value: 50.
   * 
   * @example
   * 10
   */
  pageSize?: number;
  /**
   * @remarks
   * Filters skills by visibility. Valid values: PUBLIC and PRIVATE.
   * 
   * @example
   * PUBLIC
   */
  scope?: string;
  /**
   * @remarks
   * The search mode. Valid values: accurate (exact match) and blur (fuzzy match).
   * 
   * @example
   * blur
   */
  search?: string;
  /**
   * @remarks
   * The keyword used for filtering.
   * 
   * @example
   * customer
   */
  skillName?: string;
  static names(): { [key: string]: string } {
    return {
      instanceId: 'InstanceId',
      maxResults: 'MaxResults',
      namespaceId: 'NamespaceId',
      nextToken: 'NextToken',
      orderBy: 'OrderBy',
      owner: 'Owner',
      pageNo: 'PageNo',
      pageSize: 'PageSize',
      scope: 'Scope',
      search: 'Search',
      skillName: 'SkillName',
    };
  }

  static types(): { [key: string]: any } {
    return {
      instanceId: 'string',
      maxResults: 'number',
      namespaceId: 'string',
      nextToken: 'string',
      orderBy: 'string',
      owner: 'string',
      pageNo: 'number',
      pageSize: 'number',
      scope: 'string',
      search: 'string',
      skillName: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

