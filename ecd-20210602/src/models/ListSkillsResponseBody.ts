// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListSkillsResponseBodySkillsSkillVersions extends $dara.Model {
  /**
   * @remarks
   * The change log of the skill version.
   * 
   * @example
   * Fixed known issues
   */
  changeLog?: string;
  /**
   * @remarks
   * The creation time of the skill version. The value is a UNIX timestamp in milliseconds.
   * 
   * @example
   * 0
   */
  createdAt?: number;
  /**
   * @remarks
   * The publish status of the skill version.
   * 
   * @example
   * PUBLISHED
   */
  publishStatus?: string;
  /**
   * @remarks
   * The reason for the security scan failure of the skill version.
   * 
   * @example
   * The security scan failed
   */
  securityScanFailReason?: string;
  /**
   * @remarks
   * The security scan score of the skill version.
   * 
   * @example
   * 0
   */
  securityScanScore?: number;
  /**
   * @remarks
   * The security scan status of the skill version.
   * 
   * @example
   * PASSED
   */
  securityScanStatus?: string;
  /**
   * @remarks
   * The skill version number.
   * 
   * @example
   * 1.0.0
   */
  version?: string;
  static names(): { [key: string]: string } {
    return {
      changeLog: 'ChangeLog',
      createdAt: 'CreatedAt',
      publishStatus: 'PublishStatus',
      securityScanFailReason: 'SecurityScanFailReason',
      securityScanScore: 'SecurityScanScore',
      securityScanStatus: 'SecurityScanStatus',
      version: 'Version',
    };
  }

  static types(): { [key: string]: any } {
    return {
      changeLog: 'string',
      createdAt: 'number',
      publishStatus: 'string',
      securityScanFailReason: 'string',
      securityScanScore: 'number',
      securityScanStatus: 'string',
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

export class ListSkillsResponseBodySkillsSupportAgentList extends $dara.Model {
  /**
   * @remarks
   * The agent tag ID.
   * 
   * @example
   * t-0a1b2c3d4e5f6g7h8
   */
  tagId?: string;
  /**
   * @remarks
   * The agent tag value.
   * 
   * @example
   * JVSClaw
   */
  tagValue?: string;
  static names(): { [key: string]: string } {
    return {
      tagId: 'TagId',
      tagValue: 'TagValue',
    };
  }

  static types(): { [key: string]: any } {
    return {
      tagId: 'string',
      tagValue: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListSkillsResponseBodySkills extends $dara.Model {
  /**
   * @remarks
   * The API key of the skill.
   * 
   * @example
   * akm-98f66829***
   */
  apiKey?: string;
  /**
   * @remarks
   * The author.
   * 
   * @example
   * Li***
   */
  author?: string;
  /**
   * @remarks
   * The current effective version number. If no effective version exists, an empty value is returned.
   * 
   * @example
   * 1.0.0
   */
  defaultVersion?: string;
  /**
   * @remarks
   * The detailed description of the skill.
   * 
   * @example
   * This skill is used for****
   */
  description?: string;
  /**
   * @remarks
   * The display name.
   * 
   * @example
   * name****
   */
  displayName?: string;
  /**
   * @remarks
   * Indicates whether the skill is enabled.
   * 
   * @example
   * true
   */
  enable?: boolean;
  /**
   * @remarks
   * The environment variables.
   * 
   * @example
   * {"key":"value"}
   */
  envVars?: { [key: string]: string };
  /**
   * @remarks
   * The creation time.
   * 
   * @example
   * 2026-04-28T10:32:53Z
   */
  gmtCreated?: string;
  /**
   * @remarks
   * Indicates whether the skill is a built-in skill. If the skill ID is in the built-in skill configuration, true is returned. Otherwise, false is returned.
   */
  isBuiltIn?: boolean;
  /**
   * @remarks
   * The URL of the skill icon.
   * 
   * @example
   * https://***-***-****
   */
  skillIconUrl?: string;
  /**
   * @remarks
   * The unique ID of the skill.
   * 
   * @example
   * s-04rj8mzqj1fu****
   */
  skillId?: string;
  /**
   * @remarks
   * The name in the SKILL.md file.
   * 
   * @example
   * name****
   */
  skillName?: string;
  /**
   * @remarks
   * The list of skill versions.
   */
  skillVersions?: ListSkillsResponseBodySkillsSkillVersions[];
  /**
   * @remarks
   * The slug identifier of the skill. It is user-defined and unique within a tenant.
   * 
   * @example
   * find-skills****
   */
  slug?: string;
  /**
   * @remarks
   * The code of the source marketplace.
   * 
   * @example
   * CLAWHUB
   */
  sourceMarket?: string;
  /**
   * @remarks
   * The name of the source marketplace.
   * 
   * @example
   * ClawHub
   */
  sourceMarketName?: string;
  /**
   * @remarks
   * The supplier type.
   * 
   * @example
   * TENANT
   */
  supplierType?: string;
  /**
   * @remarks
   * The list of agent tags that support using this skill.
   */
  supportAgentList?: ListSkillsResponseBodySkillsSupportAgentList[];
  static names(): { [key: string]: string } {
    return {
      apiKey: 'ApiKey',
      author: 'Author',
      defaultVersion: 'DefaultVersion',
      description: 'Description',
      displayName: 'DisplayName',
      enable: 'Enable',
      envVars: 'EnvVars',
      gmtCreated: 'GmtCreated',
      isBuiltIn: 'IsBuiltIn',
      skillIconUrl: 'SkillIconUrl',
      skillId: 'SkillId',
      skillName: 'SkillName',
      skillVersions: 'SkillVersions',
      slug: 'Slug',
      sourceMarket: 'SourceMarket',
      sourceMarketName: 'SourceMarketName',
      supplierType: 'SupplierType',
      supportAgentList: 'SupportAgentList',
    };
  }

  static types(): { [key: string]: any } {
    return {
      apiKey: 'string',
      author: 'string',
      defaultVersion: 'string',
      description: 'string',
      displayName: 'string',
      enable: 'boolean',
      envVars: { 'type': 'map', 'keyType': 'string', 'valueType': 'string' },
      gmtCreated: 'string',
      isBuiltIn: 'boolean',
      skillIconUrl: 'string',
      skillId: 'string',
      skillName: 'string',
      skillVersions: { 'type': 'array', 'itemType': ListSkillsResponseBodySkillsSkillVersions },
      slug: 'string',
      sourceMarket: 'string',
      sourceMarketName: 'string',
      supplierType: 'string',
      supportAgentList: { 'type': 'array', 'itemType': ListSkillsResponseBodySkillsSupportAgentList },
    };
  }

  validate() {
    if(this.envVars) {
      $dara.Model.validateMap(this.envVars);
    }
    if(Array.isArray(this.skillVersions)) {
      $dara.Model.validateArray(this.skillVersions);
    }
    if(Array.isArray(this.supportAgentList)) {
      $dara.Model.validateArray(this.supportAgentList);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListSkillsResponseBody extends $dara.Model {
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * 1CBAFFAB-B697-4049-A9B1-67E1FC5F****
   */
  requestId?: string;
  /**
   * @remarks
   * The list of skill details.
   */
  skills?: ListSkillsResponseBodySkills[];
  /**
   * @remarks
   * The total number of query results.
   * 
   * @example
   * 15
   */
  totalCount?: number;
  static names(): { [key: string]: string } {
    return {
      requestId: 'RequestId',
      skills: 'Skills',
      totalCount: 'TotalCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      requestId: 'string',
      skills: { 'type': 'array', 'itemType': ListSkillsResponseBodySkills },
      totalCount: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.skills)) {
      $dara.Model.validateArray(this.skills);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

