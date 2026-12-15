// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { OSSExportConfiguration } from "./OssexportConfiguration";


export class CreateOSSHDFSExportRequest extends $dara.Model {
  /**
   * @remarks
   * The job configuration.
   * 
   * This parameter is required.
   */
  configuration?: OSSExportConfiguration;
  /**
   * @remarks
   * The description of the job.
   * 
   * @example
   * Create an OSS-HDFS data shipping job
   */
  description?: string;
  /**
   * @remarks
   * The display name of the job.
   * 
   * This parameter is required.
   * 
   * @example
   * my-oss-hdfs-job
   */
  displayName?: string;
  /**
   * @remarks
   * The name of the job. The naming rules are as follows:
   * 
   * The name must be unique within the same project.
   * * The name can contain only lowercase letters, digits, hyphens (-), and underscores (_).
   * * The name must start and end with a lowercase letter or a digit.
   * * The name must be 4 to 64 characters in length.
   * 
   * This parameter is required.
   * 
   * @example
   * export-osshdfs-1234567890-123456
   */
  name?: string;
  static names(): { [key: string]: string } {
    return {
      configuration: 'configuration',
      description: 'description',
      displayName: 'displayName',
      name: 'name',
    };
  }

  static types(): { [key: string]: any } {
    return {
      configuration: OSSExportConfiguration,
      description: 'string',
      displayName: 'string',
      name: 'string',
    };
  }

  validate() {
    if(this.configuration && typeof (this.configuration as any).validate === 'function') {
      (this.configuration as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

