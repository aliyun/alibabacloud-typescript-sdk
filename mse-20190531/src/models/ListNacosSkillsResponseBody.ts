// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListNacosSkillsResponseBodyDataPageItems extends $dara.Model {
  /**
   * @remarks
   * The business category tags of the skill, returned as a JSON array string.
   * 
   * @example
   * ["Customer service","Knowledge base"]
   */
  bizTags?: string;
  /**
   * @remarks
   * The functional description of the skill.
   * 
   * @example
   * Customer service knowledge query
   */
  description?: string;
  /**
   * @remarks
   * The cumulative number of downloads for all versions of the skill.
   * 
   * @example
   * 10
   */
  downloadCount?: number;
  /**
   * @remarks
   * The draft mode. Valid values: VERSIONED (numbered draft mode, where each draft corresponds to a specific version number) and HEAD (workspace mode, which uses a permanent draft workspace for in-place overwriting and publishing version snapshots).
   * 
   * @example
   * HEAD
   */
  draftMode?: string;
  /**
   * @remarks
   * The version identifier of the draft currently being edited.
   * 
   * @example
   * HEAD
   */
  editingVersion?: string;
  /**
   * @remarks
   * Indicates whether the entire skill is enabled. This is independent of the online status of a single version.
   * 
   * @example
   * true
   */
  enable?: boolean;
  /**
   * @remarks
   * The source tag of the skill, such as local.
   * 
   * @example
   * local
   */
  from?: string;
  /**
   * @remarks
   * The mapping from version aliases to version identifiers. latest indicates the current latest version.
   * 
   * @example
   * {"latest":"0.0.1","stable":"0.0.1"}
   */
  labels?: { [key: string]: string };
  /**
   * @remarks
   * The name of the skill.
   * 
   * @example
   * customer-service-skill
   */
  name?: string;
  /**
   * @remarks
   * The ID of the Nacos namespace to which the skill belongs.
   * 
   * @example
   * 550e8400-e29b-41d4-a716-446655440000
   */
  namespaceId?: string;
  /**
   * @remarks
   * The number of versions of the skill that are currently online.
   * 
   * @example
   * 1
   */
  onlineCnt?: number;
  /**
   * @remarks
   * The identity identifier of the skill owner.
   * 
   * @example
   * user123
   */
  owner?: string;
  /**
   * @remarks
   * The version identifier of the working version submitted for review. To determine whether it is still under review, check the Status of this version.
   * 
   * @example
   * 0.0.2
   */
  reviewingVersion?: string;
  /**
   * @remarks
   * The visibility of the skill. Valid values: PUBLIC and PRIVATE.
   * 
   * @example
   * PRIVATE
   */
  scope?: string;
  /**
   * @remarks
   * The time when the skill was last updated. The value is a UNIX timestamp in milliseconds.
   * 
   * @example
   * 1760000001000
   */
  updateTime?: number;
  /**
   * @remarks
   * Indicates whether the current caller identity can modify this skill.
   * 
   * @example
   * true
   */
  writeable?: boolean;
  static names(): { [key: string]: string } {
    return {
      bizTags: 'BizTags',
      description: 'Description',
      downloadCount: 'DownloadCount',
      draftMode: 'DraftMode',
      editingVersion: 'EditingVersion',
      enable: 'Enable',
      from: 'From',
      labels: 'Labels',
      name: 'Name',
      namespaceId: 'NamespaceId',
      onlineCnt: 'OnlineCnt',
      owner: 'Owner',
      reviewingVersion: 'ReviewingVersion',
      scope: 'Scope',
      updateTime: 'UpdateTime',
      writeable: 'Writeable',
    };
  }

  static types(): { [key: string]: any } {
    return {
      bizTags: 'string',
      description: 'string',
      downloadCount: 'number',
      draftMode: 'string',
      editingVersion: 'string',
      enable: 'boolean',
      from: 'string',
      labels: { 'type': 'map', 'keyType': 'string', 'valueType': 'string' },
      name: 'string',
      namespaceId: 'string',
      onlineCnt: 'number',
      owner: 'string',
      reviewingVersion: 'string',
      scope: 'string',
      updateTime: 'number',
      writeable: 'boolean',
    };
  }

  validate() {
    if(this.labels) {
      $dara.Model.validateMap(this.labels);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListNacosSkillsResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The summary information of the skills on the current page.
   */
  pageItems?: ListNacosSkillsResponseBodyDataPageItems[];
  /**
   * @remarks
   * The page number of the current result page, which corresponds to the PageNo request parameter.
   * 
   * @example
   * 1
   */
  pageNumber?: number;
  /**
   * @remarks
   * The total number of pages for the results that match the query conditions.
   * 
   * @example
   * 3
   */
  pagesAvailable?: number;
  /**
   * @remarks
   * The total number of skills that match the query conditions.
   * 
   * @example
   * 21
   */
  totalCount?: number;
  static names(): { [key: string]: string } {
    return {
      pageItems: 'PageItems',
      pageNumber: 'PageNumber',
      pagesAvailable: 'PagesAvailable',
      totalCount: 'TotalCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      pageItems: { 'type': 'array', 'itemType': ListNacosSkillsResponseBodyDataPageItems },
      pageNumber: 'number',
      pagesAvailable: 'number',
      totalCount: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.pageItems)) {
      $dara.Model.validateArray(this.pageItems);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListNacosSkillsResponseBody extends $dara.Model {
  /**
   * @remarks
   * The total number of skills that match the query conditions, the page number, and the summary list of the current page.
   */
  data?: ListNacosSkillsResponseBodyData;
  /**
   * @remarks
   * The maximum number of records for a single request. This field is provided only when the backend returns it.
   * 
   * @example
   * 10
   */
  maxResults?: number;
  /**
   * @remarks
   * The pagination token used to query subsequent data. This field is provided only when the backend returns it.
   * 
   * @example
   * next-page-token
   */
  nextToken?: string;
  /**
   * @remarks
   * The unique identifier of the request, which is used for troubleshooting.
   * 
   * @example
   * 01A21B08-0DD9-56B1-8946-3A0BB16A113E
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      data: 'Data',
      maxResults: 'MaxResults',
      nextToken: 'NextToken',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      data: ListNacosSkillsResponseBodyData,
      maxResults: 'number',
      nextToken: 'string',
      requestId: 'string',
    };
  }

  validate() {
    if(this.data && typeof (this.data as any).validate === 'function') {
      (this.data as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

