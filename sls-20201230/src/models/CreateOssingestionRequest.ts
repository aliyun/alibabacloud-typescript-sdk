// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { OSSIngestionConfiguration } from "./OssingestionConfiguration";
import { Schedule } from "./Schedule";


export class CreateOSSIngestionRequest extends $dara.Model {
  /**
   * @remarks
   * The OSS import configuration.
   * 
   * This parameter is required.
   */
  configuration?: OSSIngestionConfiguration;
  /**
   * @remarks
   * The description of the job.
   * 
   * @example
   * Job description
   */
  description?: string;
  /**
   * @remarks
   * The display name.
   * 
   * This parameter is required.
   * 
   * @example
   * OSS Import
   */
  displayName?: string;
  /**
   * @remarks
   * The name of the job. The name must meet the following requirements:
   * 
   * * The name must be unique within the same project.
   * * The name can contain only lowercase letters, digits, hyphens (-), and underscores (_).
   * * The name must start and end with a lowercase letter or a digit.
   * * The name must be 4 to 64 characters in length.
   * 
   * This parameter is required.
   * 
   * @example
   * ingest-oss-123456
   */
  name?: string;
  /**
   * @remarks
   * The scheduling type. You do not need to specify this parameter in most cases. If you have strict scheduling requirements, such as importing data at 08:00 every Monday, you can use a cron expression.
   */
  schedule?: Schedule;
  static names(): { [key: string]: string } {
    return {
      configuration: 'configuration',
      description: 'description',
      displayName: 'displayName',
      name: 'name',
      schedule: 'schedule',
    };
  }

  static types(): { [key: string]: any } {
    return {
      configuration: OSSIngestionConfiguration,
      description: 'string',
      displayName: 'string',
      name: 'string',
      schedule: Schedule,
    };
  }

  validate() {
    if(this.configuration && typeof (this.configuration as any).validate === 'function') {
      (this.configuration as any).validate();
    }
    if(this.schedule && typeof (this.schedule as any).validate === 'function') {
      (this.schedule as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

