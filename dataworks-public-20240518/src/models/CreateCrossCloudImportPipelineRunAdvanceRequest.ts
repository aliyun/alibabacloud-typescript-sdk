// This file is auto-generated, don't edit it
import { Readable } from 'stream';
import * as $dara from '@darabonba/typescript';


export class CreateCrossCloudImportPipelineRunAdvanceRequest extends $dara.Model {
  /**
   * @remarks
   * The release notes.
   * 
   * @example
   * Publish premium statistics
   */
  description?: string;
  /**
   * @remarks
   * The name of the release package.
   * 
   * This parameter is required.
   * 
   * @example
   * SIT to UAT
   */
  name?: string;
  /**
   * @remarks
   * The HTTP or HTTPS OSS download URL of the release package that can be read by the destination workspace. The URL can contain up to 4,096 characters, including signature parameters. You can also pass a local release package file stream by using the file upload method of the SDK.
   * 
   * This parameter is required.
   * 
   * @example
   * https://example-bucket.oss-cn-hangzhou.aliyuncs.com/package.zip
   */
  packageSourceObject?: Readable;
  /**
   * @remarks
   * The ID of the destination workspace.
   * 
   * This parameter is required.
   * 
   * @example
   * 20000
   */
  projectId?: number;
  static names(): { [key: string]: string } {
    return {
      description: 'Description',
      name: 'Name',
      packageSourceObject: 'PackageSource',
      projectId: 'ProjectId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      description: 'string',
      name: 'string',
      packageSourceObject: 'Readable',
      projectId: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

