// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateTenantSkillRequest extends $dara.Model {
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
   * The detailed description of the skill. A maximum of 500 characters are supported.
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
   * The environment variables.
   * 
   * @example
   * {"key":"value"}
   */
  envVars?: { [key: string]: string };
  /**
   * @remarks
   * The icon parsing tag. This parameter is required when SkillIcon is specified.
   * 
   * @example
   * 21E9A5B273CB8EC0675*********
   */
  iconETag?: string;
  /**
   * @remarks
   * The skill channel.
   * 
   * @example
   * BUSINESS
   */
  skillChannel?: string;
  /**
   * @remarks
   * The skill icon.
   */
  skillIcon?: string;
  /**
   * @remarks
   * The skill version.
   * 
   * @example
   * 0.0.1
   */
  skillVersion?: string;
  /**
   * @remarks
   * The skill slug identifier, which is user-defined and unique at the tenant level.
   * 
   * @example
   * find-skills****
   */
  slug?: string;
  /**
   * @remarks
   * The key of the file parsing task.
   * 
   * @example
   * E1CF3D69-529D-****
   */
  taskKey?: string;
  static names(): { [key: string]: string } {
    return {
      apiKey: 'ApiKey',
      description: 'Description',
      displayName: 'DisplayName',
      envVars: 'EnvVars',
      iconETag: 'IconETag',
      skillChannel: 'SkillChannel',
      skillIcon: 'SkillIcon',
      skillVersion: 'SkillVersion',
      slug: 'Slug',
      taskKey: 'TaskKey',
    };
  }

  static types(): { [key: string]: any } {
    return {
      apiKey: 'string',
      description: 'string',
      displayName: 'string',
      envVars: { 'type': 'map', 'keyType': 'string', 'valueType': 'string' },
      iconETag: 'string',
      skillChannel: 'string',
      skillIcon: 'string',
      skillVersion: 'string',
      slug: 'string',
      taskKey: 'string',
    };
  }

  validate() {
    if(this.envVars) {
      $dara.Model.validateMap(this.envVars);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

