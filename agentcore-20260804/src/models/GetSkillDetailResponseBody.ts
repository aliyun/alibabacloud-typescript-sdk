// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetSkillDetailResponseBodyDataVersions extends $dara.Model {
  /**
   * @remarks
   * The version author.
   * 
   * @example
   * alice
   */
  author?: string;
  /**
   * @remarks
   * The commit message.
   * 
   * @example
   * Update documentation
   */
  commitMsg?: string;
  /**
   * @remarks
   * The MD5 checksum of the skill content package for this version, used to verify content consistency.
   * 
   * @example
   * 9e107d9d372bb6826bd81d3542a419d6
   */
  contentMd5?: string;
  /**
   * @remarks
   * The creation time. It is a UNIX timestamp in milliseconds.
   * 
   * @example
   * 1787671022000
   */
  createTime?: number;
  /**
   * @remarks
   * The description.
   * 
   * @example
   * Sample description to illustrate the purpose of the resource
   */
  description?: string;
  /**
   * @remarks
   * The number of downloads.
   * 
   * @example
   * 10
   */
  downloadCount?: number;
  /**
   * @remarks
   * The publish pipeline information.
   * 
   * @example
   * {"status":"SUCCESS"}
   */
  publishPipelineInfo?: string;
  /**
   * @remarks
   * The status.
   * 
   * @example
   * READY
   */
  status?: string;
  /**
   * @remarks
   * The update time. It is a UNIX timestamp in milliseconds.
   * 
   * @example
   * 1787671022000
   */
  updateTime?: number;
  /**
   * @remarks
   * The version number.
   * 
   * @example
   * 1.0.0
   */
  version?: string;
  static names(): { [key: string]: string } {
    return {
      author: 'author',
      commitMsg: 'commitMsg',
      contentMd5: 'contentMd5',
      createTime: 'createTime',
      description: 'description',
      downloadCount: 'downloadCount',
      publishPipelineInfo: 'publishPipelineInfo',
      status: 'status',
      updateTime: 'updateTime',
      version: 'version',
    };
  }

  static types(): { [key: string]: any } {
    return {
      author: 'string',
      commitMsg: 'string',
      contentMd5: 'string',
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

export class GetSkillDetailResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The JSON array string of business tags.
   * 
   * @example
   * Sample property value
   */
  bizTags?: string;
  /**
   * @remarks
   * The description.
   * 
   * @example
   * Sample description to illustrate the purpose of the resource
   */
  description?: string;
  /**
   * @remarks
   * The display name of the skill. This value is null if not configured.
   * 
   * @example
   * Code Review Assistant
   * 
   * **if can be null:**
   * true
   */
  displayName?: string;
  /**
   * @remarks
   * The total number of downloads.
   * 
   * @example
   * 10
   */
  downloadCount?: number;
  /**
   * @remarks
   * The draft pattern. HEAD indicates that the skill has a persistent draft, and VERSIONED indicates that each edit creates a draft with a version number. This is determined by the server, and the invoker determines the routing for What to do next based on this value.
   * 
   * @example
   * HEAD
   */
  draftMode?: string;
  /**
   * @remarks
   * Specifies whether the root data is editable.
   */
  editable?: boolean;
  /**
   * @remarks
   * The version being edited.
   * 
   * @example
   * 1.0.0
   */
  editingVersion?: string;
  /**
   * @remarks
   * Specifies whether the skill is enabled.
   */
  enable?: boolean;
  /**
   * @remarks
   * The source tag.
   * 
   * @example
   * UPLOAD
   */
  from?: string;
  /**
   * @remarks
   * The label descriptions under the root data.
   * 
   * @example
   * {"stable":"1.0.0"}
   */
  labelDescriptions?: { [key: string]: string };
  /**
   * @remarks
   * The label mapping.
   */
  labels?: { [key: string]: string };
  /**
   * @remarks
   * The name.
   * 
   * @example
   * skill-example
   */
  name?: string;
  /**
   * @remarks
   * The number of online versions.
   * 
   * @example
   * 1
   */
  onlineCnt?: number;
  /**
   * @remarks
   * The resource owner.
   * 
   * @example
   * alice
   */
  owner?: string;
  /**
   * @remarks
   * The version under review.
   * 
   * @example
   * 1.0.0
   */
  reviewingVersion?: string;
  /**
   * @remarks
   * The visibility scope.
   * 
   * @example
   * PRIVATE
   */
  scope?: string;
  /**
   * @remarks
   * The update time. It is a UNIX timestamp in milliseconds.
   * 
   * @example
   * 1787671022000
   */
  updateTime?: number;
  /**
   * @remarks
   * The list of all version summaries.
   */
  versions?: GetSkillDetailResponseBodyDataVersions[];
  /**
   * @remarks
   * The workspace ID.
   * 
   * @example
   * ws-1234567890abcdef
   */
  workspaceId?: string;
  /**
   * @remarks
   * Specifies whether the current user has write permissions.
   */
  writeable?: boolean;
  static names(): { [key: string]: string } {
    return {
      bizTags: 'bizTags',
      description: 'description',
      displayName: 'displayName',
      downloadCount: 'downloadCount',
      draftMode: 'draftMode',
      editable: 'editable',
      editingVersion: 'editingVersion',
      enable: 'enable',
      from: 'from',
      labelDescriptions: 'labelDescriptions',
      labels: 'labels',
      name: 'name',
      onlineCnt: 'onlineCnt',
      owner: 'owner',
      reviewingVersion: 'reviewingVersion',
      scope: 'scope',
      updateTime: 'updateTime',
      versions: 'versions',
      workspaceId: 'workspaceId',
      writeable: 'writeable',
    };
  }

  static types(): { [key: string]: any } {
    return {
      bizTags: 'string',
      description: 'string',
      displayName: 'string',
      downloadCount: 'number',
      draftMode: 'string',
      editable: 'boolean',
      editingVersion: 'string',
      enable: 'boolean',
      from: 'string',
      labelDescriptions: { 'type': 'map', 'keyType': 'string', 'valueType': 'string' },
      labels: { 'type': 'map', 'keyType': 'string', 'valueType': 'string' },
      name: 'string',
      onlineCnt: 'number',
      owner: 'string',
      reviewingVersion: 'string',
      scope: 'string',
      updateTime: 'number',
      versions: { 'type': 'array', 'itemType': GetSkillDetailResponseBodyDataVersions },
      workspaceId: 'string',
      writeable: 'boolean',
    };
  }

  validate() {
    if(this.labelDescriptions) {
      $dara.Model.validateMap(this.labelDescriptions);
    }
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

export class GetSkillDetailResponseBody extends $dara.Model {
  /**
   * @remarks
   * The response data.
   */
  data?: GetSkillDetailResponseBodyData;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * A1B2C3D4-E5F6-47A8-90AB-CDEF12345678
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      data: 'data',
      requestId: 'requestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      data: GetSkillDetailResponseBodyData,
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

