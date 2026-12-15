// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { OSSIngestionConfiguration } from "./OssingestionConfiguration";
import { Schedule } from "./Schedule";


export class UpdateOSSIngestionRequest extends $dara.Model {
  /**
   * @remarks
   * The OSS import configuration.
   * 
   * This parameter is required.
   */
  configuration?: OSSIngestionConfiguration;
  /**
   * @remarks
   * The description of the OSS import job.
   * 
   * @example
   * OSS import
   */
  description?: string;
  /**
   * @remarks
   * The display name of the OSS import job.
   * 
   * This parameter is required.
   * 
   * @example
   * OSS import
   */
  displayName?: string;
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
      schedule: 'schedule',
    };
  }

  static types(): { [key: string]: any } {
    return {
      configuration: OSSIngestionConfiguration,
      description: 'string',
      displayName: 'string',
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

