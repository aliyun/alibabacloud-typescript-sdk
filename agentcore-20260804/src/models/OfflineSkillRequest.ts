// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class OfflineSkillRequestBody extends $dara.Model {
  /**
   * @remarks
   * Specifies whether to ignore associated agents and agent templates and forcibly take the skill offline.
   */
  force?: boolean;
  /**
   * @remarks
   * The operation scope. Valid values: skill (the entire skill) and version (a specified version).
   * 
   * @example
   * version
   */
  scope?: string;
  /**
   * @remarks
   * The skill version number.
   * 
   * @example
   * 0.0.1
   */
  skillVersion?: string;
  static names(): { [key: string]: string } {
    return {
      force: 'force',
      scope: 'scope',
      skillVersion: 'skillVersion',
    };
  }

  static types(): { [key: string]: any } {
    return {
      force: 'boolean',
      scope: 'string',
      skillVersion: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class OfflineSkillRequest extends $dara.Model {
  /**
   * @remarks
   * The request body.
   */
  body?: OfflineSkillRequestBody;
  static names(): { [key: string]: string } {
    return {
      body: 'body',
    };
  }

  static types(): { [key: string]: any } {
    return {
      body: OfflineSkillRequestBody,
    };
  }

  validate() {
    if(this.body && typeof (this.body as any).validate === 'function') {
      (this.body as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

