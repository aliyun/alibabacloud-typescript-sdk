// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateSkillMetaRequestBody extends $dara.Model {
  /**
   * @remarks
   * The display name of the skill. The name can be up to 128 Unicode characters in length and cannot contain line breaks or control characters. Pass an empty string to clear the display name. If you do not pass this parameter, the display name is not modified. You must provide at least one updatable field.
   * 
   * @example
   * Code Review Assistant
   */
  displayName?: string;
  static names(): { [key: string]: string } {
    return {
      displayName: 'displayName',
    };
  }

  static types(): { [key: string]: any } {
    return {
      displayName: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class UpdateSkillMetaRequest extends $dara.Model {
  /**
   * @remarks
   * The request body.
   */
  body?: UpdateSkillMetaRequestBody;
  static names(): { [key: string]: string } {
    return {
      body: 'body',
    };
  }

  static types(): { [key: string]: any } {
    return {
      body: UpdateSkillMetaRequestBody,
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

