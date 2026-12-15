// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateLoggingRequestLoggingDetails extends $dara.Model {
  /**
   * @remarks
   * The name of the Logstore to which this type of service log is saved.
   * 
   * This parameter is required.
   * 
   * @example
   * my-logstore
   */
  logstore?: string;
  /**
   * @remarks
   * The type of the service log. Valid values:
   * 
   * - consumergroup_log: consumer group latency log
   * - logtail_alarm: consumer group latency log
   * - operation_log: Operation logs
   * - logtail_profile: Logtail collection log
   * - metering: metering log
   * - logtail_status: Logtail status log
   * - scheduled_sql_alert: Scheduled SQL job operational log
   * - etl_alert: data transformation job operational log
   * 
   * This parameter is required.
   * 
   * @example
   * consumergroup_log
   */
  type?: string;
  static names(): { [key: string]: string } {
    return {
      logstore: 'logstore',
      type: 'type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      logstore: 'string',
      type: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateLoggingRequest extends $dara.Model {
  /**
   * @remarks
   * The list of service log configurations.
   * 
   * This parameter is required.
   */
  loggingDetails?: CreateLoggingRequestLoggingDetails[];
  /**
   * @remarks
   * The name of the project to which service logs are saved.
   * 
   * This parameter is required.
   * 
   * @example
   * my-project
   */
  loggingProject?: string;
  static names(): { [key: string]: string } {
    return {
      loggingDetails: 'loggingDetails',
      loggingProject: 'loggingProject',
    };
  }

  static types(): { [key: string]: any } {
    return {
      loggingDetails: { 'type': 'array', 'itemType': CreateLoggingRequestLoggingDetails },
      loggingProject: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.loggingDetails)) {
      $dara.Model.validateArray(this.loggingDetails);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

