// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { ETLConfiguration } from "./Etlconfiguration";


export class ETL extends $dara.Model {
  /**
   * @remarks
   * The data transformation configuration.
   * 
   * This parameter is required.
   */
  configuration?: ETLConfiguration;
  /**
   * @remarks
   * The time when the data transformation job was created.
   * 
   * @example
   * 1714274900
   */
  createTime?: number;
  /**
   * @remarks
   * job description
   * 
   * @example
   * Data transformation job
   */
  description?: string;
  /**
   * @remarks
   * job displayName
   * 
   * This parameter is required.
   * 
   * @example
   * etljob
   */
  displayName?: string;
  /**
   * @remarks
   * The time when the data transformation job was last modified.
   * 
   * @example
   * 1714274900
   */
  lastModifiedTime?: number;
  /**
   * @remarks
   * job name
   * 
   * This parameter is required.
   * 
   * @example
   * etl-20240426
   */
  name?: string;
  /**
   * @remarks
   * The schedule ID.
   * 
   * @example
   * f0eb655e501a8780808d1970ef6d04c4
   */
  scheduleId?: string;
  /**
   * @remarks
   * The status of the data transformation job. Valid values:
   * 1. RUNNING: Running.
   * 2. STOPPING: Stopping.
   * 3. STOPPED: Stopped.
   * 4. SUCCEEDED: Succeeded.
   * 5. FAILED: Failed.
   * 6. STARTING: Starting.
   * 7. RESTARTING: Restarting.
   * 
   * @example
   * RUNNING
   */
  status?: string;
  static names(): { [key: string]: string } {
    return {
      configuration: 'configuration',
      createTime: 'createTime',
      description: 'description',
      displayName: 'displayName',
      lastModifiedTime: 'lastModifiedTime',
      name: 'name',
      scheduleId: 'scheduleId',
      status: 'status',
    };
  }

  static types(): { [key: string]: any } {
    return {
      configuration: ETLConfiguration,
      createTime: 'number',
      description: 'string',
      displayName: 'string',
      lastModifiedTime: 'number',
      name: 'string',
      scheduleId: 'string',
      status: 'string',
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

