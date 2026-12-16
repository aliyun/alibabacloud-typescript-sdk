// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetSkillResponseBodySkillVisibilityScope extends $dara.Model {
  /**
   * @remarks
   * **The list of visible project IDs.**
   */
  projectIds?: string[];
  /**
   * @remarks
   * The list of visible user IDs.
   */
  userIds?: string[];
  static names(): { [key: string]: string } {
    return {
      projectIds: 'ProjectIds',
      userIds: 'UserIds',
    };
  }

  static types(): { [key: string]: any } {
    return {
      projectIds: { 'type': 'array', 'itemType': 'string' },
      userIds: { 'type': 'array', 'itemType': 'string' },
    };
  }

  validate() {
    if(Array.isArray(this.projectIds)) {
      $dara.Model.validateArray(this.projectIds);
    }
    if(Array.isArray(this.userIds)) {
      $dara.Model.validateArray(this.userIds);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetSkillResponseBodySkill extends $dara.Model {
  /**
   * @remarks
   * **The SKILL.md body.**
   * 
   * @example
   * It takes three steps to put an elephant in a refrigerator: open the refrigerator door, put the elephant in, and close the refrigerator door
   */
  body?: string;
  /**
   * @remarks
   * The download URL for bundle.zip. This is a temporary URL that does not require authentication and expires after a certain period.
   * 
   * @example
   * https://your-bucket.oss-cn-hangzhou.aliyuncs.com/xxx.zip?Expires=...&Signature=...
   */
  bundleUrl?: string;
  /**
   * @remarks
   * The creator ID.
   * 
   * @example
   * 123456
   */
  creatorId?: string;
  /**
   * @remarks
   * **The skill description.**
   * 
   * @example
   * Data analysis skill
   */
  description?: string;
  /**
   * @remarks
   * The creation time. The value is a 13-digit millisecond UNIX timestamp returned as a string.
   * 
   * Use the UTC time format: yyyy-MM-ddTHH:mmZ
   * 
   * @example
   * 1780555634000
   */
  gmtCreateTime?: string;
  /**
   * @remarks
   * The last modification time. The value is a 13-digit millisecond UNIX timestamp returned as a string.
   * 
   * Use the UTC time format: yyyy-MM-ddTHH:mmZ
   * 
   * @example
   * 1780555634000
   */
  gmtModifiedTime?: string;
  /**
   * @remarks
   * The last modifier ID.
   * 
   * @example
   * 123456
   */
  modifierId?: string;
  /**
   * @remarks
   * **The skill name.**
   * 
   * @example
   * my-skill
   */
  name?: string;
  /**
   * @remarks
   * The version number of the currently published skill. This field is empty if the skill has not been published. When you query a historical version, this field contains the version number only if that version is currently published. An empty field can also occur for a version that was published in the past.
   * 
   * @example
   * 2
   */
  publishedVersion?: number;
  /**
   * @remarks
   * The stable resource identifier of the skill.
   * 
   * @example
   * skill_mj7a4p2x9k3q
   */
  skillId?: string;
  /**
   * @remarks
   * The integer definition version retrieved in this request. If no historical version is specified, this value is used as the ExpectedVersion for the next UpdateSkill call.
   * 
   * @example
   * 2
   */
  skillVersion?: number;
  /**
   * @remarks
   * The status of the retrieved skill. To determine whether the current draft is consistent with the published version, check both SkillVersion and PublishedVersion.
   * 
   * @example
   * PUBLISHED
   */
  status?: string;
  /**
   * @remarks
   * **The visibility level.**
   * 
   * @example
   * TENANT
   */
  visibility?: string;
  /**
   * @remarks
   * **The visibility scope.**
   */
  visibilityScope?: GetSkillResponseBodySkillVisibilityScope;
  static names(): { [key: string]: string } {
    return {
      body: 'Body',
      bundleUrl: 'BundleUrl',
      creatorId: 'CreatorId',
      description: 'Description',
      gmtCreateTime: 'GmtCreateTime',
      gmtModifiedTime: 'GmtModifiedTime',
      modifierId: 'ModifierId',
      name: 'Name',
      publishedVersion: 'PublishedVersion',
      skillId: 'SkillId',
      skillVersion: 'SkillVersion',
      status: 'Status',
      visibility: 'Visibility',
      visibilityScope: 'VisibilityScope',
    };
  }

  static types(): { [key: string]: any } {
    return {
      body: 'string',
      bundleUrl: 'string',
      creatorId: 'string',
      description: 'string',
      gmtCreateTime: 'string',
      gmtModifiedTime: 'string',
      modifierId: 'string',
      name: 'string',
      publishedVersion: 'number',
      skillId: 'string',
      skillVersion: 'number',
      status: 'string',
      visibility: 'string',
      visibilityScope: GetSkillResponseBodySkillVisibilityScope,
    };
  }

  validate() {
    if(this.visibilityScope && typeof (this.visibilityScope as any).validate === 'function') {
      (this.visibilityScope as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetSkillResponseBody extends $dara.Model {
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * 824F80BA-1778-5D8A-BAFF-668A4D9C4CC7
   */
  requestId?: string;
  /**
   * @remarks
   * The skill.
   */
  skill?: GetSkillResponseBodySkill;
  static names(): { [key: string]: string } {
    return {
      requestId: 'RequestId',
      skill: 'Skill',
    };
  }

  static types(): { [key: string]: any } {
    return {
      requestId: 'string',
      skill: GetSkillResponseBodySkill,
    };
  }

  validate() {
    if(this.skill && typeof (this.skill as any).validate === 'function') {
      (this.skill as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

