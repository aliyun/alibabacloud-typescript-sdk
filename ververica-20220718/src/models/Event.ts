// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class Event extends $dara.Model {
  /**
   * @remarks
   * The creation time of the run event.
   * 
   * @example
   * 2024-08-13T10:00:00Z
   */
  createdAt?: string;
  /**
   * @remarks
   * The job ID.
   * 
   * @example
   * 00000000-0000-0000-0000-000000680003
   */
  deploymentId?: string;
  /**
   * @remarks
   * The run event ID.
   * 
   * @example
   * 00000000-0000-0000-0000-000000000001
   */
  eventId?: string;
  /**
   * @remarks
   * The run event name.
   * 
   * @example
   * STATE_TRANSITION_IS_COMPLETED
   */
  eventName?: string;
  /**
   * @remarks
   * The job instance ID.
   * 
   * @example
   * 00000000-0000-0000-0000-000000005043
   */
  jobId?: string;
  /**
   * @remarks
   * The run event message.
   * 
   * @example
   * Job status transition completed
   */
  message?: string;
  /**
   * @remarks
   * The project.
   * 
   * @example
   * default-namespace
   */
  namespace?: string;
  /**
   * @remarks
   * The workspace.
   * 
   * @example
   * edcef******b4f
   */
  workspace?: string;
  static names(): { [key: string]: string } {
    return {
      createdAt: 'createdAt',
      deploymentId: 'deploymentId',
      eventId: 'eventId',
      eventName: 'eventName',
      jobId: 'jobId',
      message: 'message',
      namespace: 'namespace',
      workspace: 'workspace',
    };
  }

  static types(): { [key: string]: any } {
    return {
      createdAt: 'string',
      deploymentId: 'string',
      eventId: 'string',
      eventName: 'string',
      jobId: 'string',
      message: 'string',
      namespace: 'string',
      workspace: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

