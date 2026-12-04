// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetEvaluatorSkillResponseBodySkillFiles extends $dara.Model {
  /**
   * @remarks
   * The file content.
   * 
   * @example
   * # Trace Context Loader
   */
  content?: string;
  /**
   * @remarks
   * The file name.
   * 
   * @example
   * SKILL.md
   */
  name?: string;
  /**
   * @remarks
   * The file remark.
   * 
   * @example
   * Main skill description
   */
  remark?: string;
  static names(): { [key: string]: string } {
    return {
      content: 'content',
      name: 'name',
      remark: 'remark',
    };
  }

  static types(): { [key: string]: any } {
    return {
      content: 'string',
      name: 'string',
      remark: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetEvaluatorSkillResponseBodySkillVersions extends $dara.Model {
  /**
   * @remarks
   * The creation time of the version, as a UNIX timestamp in seconds.
   * 
   * @example
   * 1782816000
   */
  createdAt?: number;
  /**
   * @remarks
   * The version number.
   * 
   * @example
   * 1782816000000
   */
  version?: string;
  /**
   * @remarks
   * The version description.
   * 
   * @example
   * Initial release version
   */
  versionDescription?: string;
  static names(): { [key: string]: string } {
    return {
      createdAt: 'createdAt',
      version: 'version',
      versionDescription: 'versionDescription',
    };
  }

  static types(): { [key: string]: any } {
    return {
      createdAt: 'number',
      version: 'string',
      versionDescription: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetEvaluatorSkillResponseBodySkill extends $dara.Model {
  /**
   * @remarks
   * The creation time, as a UNIX timestamp in seconds.
   * 
   * @example
   * 1782816000
   */
  createdAt?: number;
  /**
   * @remarks
   * The current version.
   * 
   * @example
   * 1782816000000
   */
  currentVersion?: string;
  /**
   * @remarks
   * The skill description.
   * 
   * @example
   * Reads trace context to assist evaluation
   */
  description?: string;
  /**
   * @remarks
   * The display name.
   * 
   * @example
   * Trace context reading
   */
  displayName?: string;
  /**
   * @remarks
   * Specifies whether the skill is enabled.
   * 
   * @example
   * true
   */
  enable?: boolean;
  /**
   * @remarks
   * The list of skill files.
   * 
   * @example
   * [{"name":"SKILL.md","content":"# Trace Context Loader","remark":"Main skill description"}]
   */
  files?: GetEvaluatorSkillResponseBodySkillFiles[];
  /**
   * @remarks
   * The latest version.
   * 
   * @example
   * 1782816000000
   */
  latestVersion?: string;
  /**
   * @remarks
   * The name of the skill.
   * 
   * @example
   * trace_context_loader
   */
  skillName?: string;
  /**
   * @remarks
   * The update time, as a UNIX timestamp in seconds.
   * 
   * @example
   * 1782816600
   */
  updatedAt?: number;
  /**
   * @remarks
   * The list of skill versions.
   * 
   * @example
   * [{"version":"1782816000000","versionDescription":"Initial release version"}]
   */
  versions?: GetEvaluatorSkillResponseBodySkillVersions[];
  static names(): { [key: string]: string } {
    return {
      createdAt: 'createdAt',
      currentVersion: 'currentVersion',
      description: 'description',
      displayName: 'displayName',
      enable: 'enable',
      files: 'files',
      latestVersion: 'latestVersion',
      skillName: 'skillName',
      updatedAt: 'updatedAt',
      versions: 'versions',
    };
  }

  static types(): { [key: string]: any } {
    return {
      createdAt: 'number',
      currentVersion: 'string',
      description: 'string',
      displayName: 'string',
      enable: 'boolean',
      files: { 'type': 'array', 'itemType': GetEvaluatorSkillResponseBodySkillFiles },
      latestVersion: 'string',
      skillName: 'string',
      updatedAt: 'number',
      versions: { 'type': 'array', 'itemType': GetEvaluatorSkillResponseBodySkillVersions },
    };
  }

  validate() {
    if(Array.isArray(this.files)) {
      $dara.Model.validateArray(this.files);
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

export class GetEvaluatorSkillResponseBody extends $dara.Model {
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * 3FE4CD1E-FF41-56BE-B590-7A021D9C1524
   */
  requestId?: string;
  /**
   * @remarks
   * The skill details.
   * 
   * @example
   * {"skillName":"trace_context_loader","enable":true,"currentVersion":"1782816000000"}
   */
  skill?: GetEvaluatorSkillResponseBodySkill;
  static names(): { [key: string]: string } {
    return {
      requestId: 'requestId',
      skill: 'skill',
    };
  }

  static types(): { [key: string]: any } {
    return {
      requestId: 'string',
      skill: GetEvaluatorSkillResponseBodySkill,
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

