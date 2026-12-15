// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { OSSExportConfiguration } from "./OssexportConfiguration";


export class UpdateOSSExportRequest extends $dara.Model {
  /**
   * @remarks
   * The job configuration.
   */
  configuration?: OSSExportConfiguration;
  /**
   * @remarks
   * The job description.
   * 
   * @example
   * Update OSS data shipping job
   */
  description?: string;
  /**
   * @remarks
   * The display name of the job.
   * 
   * @example
   * my-oss-job
   */
  displayName?: string;
  static names(): { [key: string]: string } {
    return {
      configuration: 'configuration',
      description: 'description',
      displayName: 'displayName',
    };
  }

  static types(): { [key: string]: any } {
    return {
      configuration: OSSExportConfiguration,
      description: 'string',
      displayName: 'string',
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

