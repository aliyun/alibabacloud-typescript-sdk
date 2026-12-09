// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetNacosSkillDetailResponseBodyDataVersions extends $dara.Model {
  /**
   * @remarks
   * The author identifier of the version.
   * 
   * @example
   * user123
   */
  author?: string;
  /**
   * @remarks
   * The change description provided when the version is committed.
   * 
   * @example
   * Update customer service knowledge query description
   */
  commitMsg?: string;
  /**
   * @remarks
   * The creation time of the version. The value is a UNIX timestamp in milliseconds.
   * 
   * @example
   * 1760000000000
   */
  createTime?: number;
  /**
   * @remarks
   * The feature description of the skill for the version.
   * 
   * @example
   * Customer service knowledge query
   */
  description?: string;
  /**
   * @remarks
   * The cumulative number of downloads for the version.
   * 
   * @example
   * 10
   */
  downloadCount?: number;
  /**
   * @remarks
   * The JSON string of the release pipeline information, including the review status and scan results. This field may not be returned.
   * 
   * @example
   * {"status":"APPROVED","pipeline":[]}
   */
  publishPipelineInfo?: string;
  /**
   * @remarks
   * The version status. Valid values: draft, reviewing, reviewed, online, and offline. The value reviewed indicates that the review is complete. For the review result, refer to PublishPipelineInfo.
   * 
   * @example
   * online
   */
  status?: string;
  /**
   * @remarks
   * The last update time of the version. The value is a UNIX timestamp in milliseconds.
   * 
   * @example
   * 1760000001000
   */
  updateTime?: number;
  /**
   * @remarks
   * The identifier of the skill version.
   * 
   * @example
   * 0.0.1
   */
  version?: string;
  static names(): { [key: string]: string } {
    return {
      author: 'Author',
      commitMsg: 'CommitMsg',
      createTime: 'CreateTime',
      description: 'Description',
      downloadCount: 'DownloadCount',
      publishPipelineInfo: 'PublishPipelineInfo',
      status: 'Status',
      updateTime: 'UpdateTime',
      version: 'Version',
    };
  }

  static types(): { [key: string]: any } {
    return {
      author: 'string',
      commitMsg: 'string',
      createTime: 'number',
      description: 'string',
      downloadCount: 'number',
      publishPipelineInfo: 'string',
      status: 'string',
      updateTime: 'number',
      version: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetNacosSkillDetailResponseBodyData extends $dara.Model {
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
   * The feature description of the skill.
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
   * The draft mode. Valid values: VERSIONED and HEAD. VERSIONED indicates the numbered mode where each draft corresponds to a specific version number. HEAD indicates the workspace mode, which is a permanent draft workspace that overwrites in place and publishes version snapshots.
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
   * Specifies whether the entire skill is enabled, which is independent of the online status of a single version.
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
   * The version identifier of the working version submitted for review. To determine whether it is still under review, check the Status of the version.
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
   * The last update time of the skill. The value is a UNIX timestamp in milliseconds.
   * 
   * @example
   * 1760000001000
   */
  updateTime?: number;
  /**
   * @remarks
   * The summary information of each version of the skill.
   */
  versions?: GetNacosSkillDetailResponseBodyDataVersions[];
  /**
   * @remarks
   * Specifies whether the current caller identity can modify the skill.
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
      versions: 'Versions',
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
      versions: { 'type': 'array', 'itemType': GetNacosSkillDetailResponseBodyDataVersions },
      writeable: 'boolean',
    };
  }

  validate() {
    if(this.labels) {
      $dara.Model.validateMap(this.labels);
    }
    if(Array.isArray(this.versions)) {
      $dara.Model.validateArray(this.versions);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetNacosSkillDetailResponseBody extends $dara.Model {
  /**
   * @remarks
   * The version summaries, tags, enabled status, and ownership information of the skill.
   */
  data?: GetNacosSkillDetailResponseBodyData;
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
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      data: GetNacosSkillDetailResponseBodyData,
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

