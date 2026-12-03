// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateRoutineBuildRequest extends $dara.Model {
  /**
   * @remarks
   * The URL of the OSS object. This parameter is required in upload mode and not required in Git mode.
   * 
   * @example
   * https://bucket.oss-.aliyuncs.com/key
   */
  artifactUrl?: string;
  /**
   * @remarks
   * The name of the branch to build. This parameter is required in Git mode and not required in upload mode.
   * 
   * @example
   * main
   */
  branch?: string;
  /**
   * @remarks
   * The name of the ER.
   * 
   * This parameter is required.
   * 
   * @example
   * rwa-test
   */
  routineName?: string;
  static names(): { [key: string]: string } {
    return {
      artifactUrl: 'ArtifactUrl',
      branch: 'Branch',
      routineName: 'RoutineName',
    };
  }

  static types(): { [key: string]: any } {
    return {
      artifactUrl: 'string',
      branch: 'string',
      routineName: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

