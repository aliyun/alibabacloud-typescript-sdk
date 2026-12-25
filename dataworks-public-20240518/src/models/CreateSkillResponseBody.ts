// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateSkillResponseBodySkillVisibilityScope extends $dara.Model {
  /**
   * @remarks
   * The list of visible project IDs.
   * 
   * @deprecated
   */
  projectIds?: string[];
  /**
   * @remarks
   * The list of visible user IDs. This field is returned when Visibility is set to USER.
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

export class CreateSkillResponseBodySkill extends $dara.Model {
  /**
   * @remarks
   * The body of SKILL.md.
   * 
   * @example
   * ---
   * name: example-skill
   * description: Sample skill.
   * ---
   * 
   * # Sample skill
   * 
   * Summarize the text provided by the user
   */
  body?: string;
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
   * The skill description.
   * 
   * @example
   * Data analytics skill
   */
  description?: string;
  /**
   * @remarks
   * The creation time (UNIX timestamp in milliseconds).
   * 
   * Use the UTC time format: yyyy-MM-ddTHH:mmZ
   * 
   * @example
   * 1780555634000
   */
  gmtCreateTime?: string;
  /**
   * @remarks
   * The update time in milliseconds.
   * 
   * Use the UTC time format: yyyy-MM-ddTHH:mmZ
   * 
   * @example
   * 12345678901
   */
  gmtModifiedTime?: string;
  /**
   * @remarks
   * The ID of the last modifier.
   * 
   * @example
   * 123456
   */
  modifierId?: string;
  /**
   * @remarks
   * The skill name.
   * 
   * @example
   * my-skill
   */
  name?: string;
  /**
   * @remarks
   * The integer version pointed to by the current publish pointer. This value is empty if the skill has not been published. If PublishImmediately is set to true and the publication succeeds, this value points to the version saved in this request.
   * 
   * @example
   * 1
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
   * The integer definition version saved in this request. This value can be used as ExpectedVersion for concurrency control in subsequent updates.
   * 
   * @example
   * 1
   */
  skillVersion?: number;
  /**
   * @remarks
   * The current status of the skill. Saving a new draft does not automatically clear the existing publish pointer. Check this status together with SkillVersion and PublishedVersion.
   * 
   * @example
   * PUBLISHED
   */
  status?: string;
  /**
   * @remarks
   * The visibility level.
   * 
   * @example
   * TENANT
   */
  visibility?: string;
  /**
   * @remarks
   * The visibility scope.
   */
  visibilityScope?: CreateSkillResponseBodySkillVisibilityScope;
  static names(): { [key: string]: string } {
    return {
      body: 'Body',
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
      visibilityScope: CreateSkillResponseBodySkillVisibilityScope,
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

export class CreateSkillResponseBody extends $dara.Model {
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
   * The skill details.
   */
  skill?: CreateSkillResponseBodySkill;
  static names(): { [key: string]: string } {
    return {
      requestId: 'RequestId',
      skill: 'Skill',
    };
  }

  static types(): { [key: string]: any } {
    return {
      requestId: 'string',
      skill: CreateSkillResponseBodySkill,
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

