// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UploadSkillViaOssRequestBody extends $dara.Model {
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
   * The display name of the skill. This parameter is optional. The name can be up to 128 Unicode characters in length and cannot contain line breaks or control characters.
   * 
   * @example
   * Code Review Assistant
   */
  displayName?: string;
  /**
   * @remarks
   * The name of the OSS object.
   * 
   * This parameter is required.
   * 
   * @example
   * imports/example.zip
   */
  ossObjectName?: string;
  /**
   * @remarks
   * Specifies whether to overwrite an existing skill. Default value: false.
   * 
   * @example
   * false
   */
  overwrite?: boolean;
  /**
   * @remarks
   * Specifies the target version for the upload. This parameter is optional and serves as a fallback when the ZIP file does not contain version information.
   * 
   * @example
   * 1.0.0
   */
  targetVersion?: string;
  static names(): { [key: string]: string } {
    return {
      commitMsg: 'commitMsg',
      displayName: 'displayName',
      ossObjectName: 'ossObjectName',
      overwrite: 'overwrite',
      targetVersion: 'targetVersion',
    };
  }

  static types(): { [key: string]: any } {
    return {
      commitMsg: 'string',
      displayName: 'string',
      ossObjectName: 'string',
      overwrite: 'boolean',
      targetVersion: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class UploadSkillViaOssRequest extends $dara.Model {
  /**
   * @remarks
   * The request body.
   */
  body?: UploadSkillViaOssRequestBody;
  static names(): { [key: string]: string } {
    return {
      body: 'body',
    };
  }

  static types(): { [key: string]: any } {
    return {
      body: UploadSkillViaOssRequestBody,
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

