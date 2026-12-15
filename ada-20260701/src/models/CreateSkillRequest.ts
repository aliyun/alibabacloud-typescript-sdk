// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateSkillRequest extends $dara.Model {
  /**
   * @remarks
   * The description of the skill.
   * 
   * This parameter is required.
   * 
   * @example
   * A Skill for reviewing code quality, security risks, and coding standards.
   */
  description?: string;
  /**
   * @remarks
   * The display name.
   * 
   * @example
   * Code Review
   */
  displayName?: string;
  /**
   * @remarks
   * The metadata of the skill, formatted as a JSON object. You must provide one and only one content source. For specific fields, see the supplementary description of request parameters.
   * 
   * This parameter is required.
   * 
   * @example
   * {"skillMd":"# Code Review\nChecks code quality, security risks, and coding standards."}
   */
  metadata?: any;
  /**
   * @remarks
   * The unique identifier of the skill. Only English letters, digits, underscores, and hyphens are supported. The length cannot exceed 64 characters.
   * 
   * This parameter is required.
   * 
   * @example
   * code-review
   */
  name?: string;
  /**
   * @remarks
   * The visibility of the skill. Valid values: `user` and `tenant`. Default value: `user`.
   * 
   * @example
   * user
   */
  visibility?: string;
  static names(): { [key: string]: string } {
    return {
      description: 'Description',
      displayName: 'DisplayName',
      metadata: 'Metadata',
      name: 'Name',
      visibility: 'Visibility',
    };
  }

  static types(): { [key: string]: any } {
    return {
      description: 'string',
      displayName: 'string',
      metadata: 'any',
      name: 'string',
      visibility: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

