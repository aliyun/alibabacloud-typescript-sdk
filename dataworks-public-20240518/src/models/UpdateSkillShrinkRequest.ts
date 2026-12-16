// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateSkillShrinkRequest extends $dara.Model {
  /**
   * @remarks
   * The downloadable URL (HTTP or HTTPS) of bundle.zip. Mutually exclusive with SkillMdOverride. If specified, the bundle is replaced.
   * 
   * @example
   * https://example.com/skill.zip
   */
  bundleUrl?: string;
  /**
   * @remarks
   * The description of the skill.
   * 
   * @example
   * Data analytics skill
   */
  description?: string;
  /**
   * @remarks
   * The expected version number for optimistic locking. If not specified, the update is based on the current highest version.
   * 
   * @example
   * 1
   */
  expectedVersion?: number;
  /**
   * @remarks
   * The extended metadata as key-value pairs.
   * 
   * @example
   * {"appId": "APP_Q2SDWKIGFWNZTR68K1GQ"}
   */
  extraShrink?: string;
  /**
   * @remarks
   * The name of the skill to update.
   * 
   * This parameter is required.
   * 
   * @example
   * my-skill
   */
  name?: string;
  /**
   * @remarks
   * Specifies whether to publish the current skill version immediately after saving. If this parameter is omitted, set to null, or set to false, only a draft is saved. If this parameter is set to true, the existing publish validation is reused to publish the exact saved version. If publishing fails, the saved draft is retained and the original error is returned. Call GetSkill to read back the data before you retry.
   * 
   * @example
   * false
   */
  publishImmediately?: boolean;
  /**
   * @remarks
   * The body of SKILL.md. Mutually exclusive with BundleUrl.
   * 
   * @example
   * Putting an elephant into a refrigerator involves three steps: open the refrigerator door, put the elephant in, and close the refrigerator door
   */
  skillMdOverride?: string;
  /**
   * @remarks
   * The version note.
   * 
   * @example
   * Revision note
   */
  versionNote?: string;
  /**
   * @remarks
   * The visibility scope. The corresponding fields are used based on the visibility level.
   */
  visibilityScopeShrink?: string;
  static names(): { [key: string]: string } {
    return {
      bundleUrl: 'BundleUrl',
      description: 'Description',
      expectedVersion: 'ExpectedVersion',
      extraShrink: 'Extra',
      name: 'Name',
      publishImmediately: 'PublishImmediately',
      skillMdOverride: 'SkillMdOverride',
      versionNote: 'VersionNote',
      visibilityScopeShrink: 'VisibilityScope',
    };
  }

  static types(): { [key: string]: any } {
    return {
      bundleUrl: 'string',
      description: 'string',
      expectedVersion: 'number',
      extraShrink: 'string',
      name: 'string',
      publishImmediately: 'boolean',
      skillMdOverride: 'string',
      versionNote: 'string',
      visibilityScopeShrink: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

