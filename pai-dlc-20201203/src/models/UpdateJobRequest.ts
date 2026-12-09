// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { HotReplaceSpec } from "./HotReplaceSpec";
import { JobSpec } from "./JobSpec";


export class UpdateJobRequest extends $dara.Model {
  /**
   * @remarks
   * The visibility of the job. You can only increase the visibility scope, but cannot decrease it. Valid values:
   * - PUBLIC: The job is visible to all users in the workspace.
   * 
   * @example
   * PUBLIC
   */
  accessibility?: string;
  /**
   * @remarks
   * The description of the job.
   * 
   * @example
   * This is a training job
   */
  description?: string;
  /**
   * @remarks
   * The hot replacement configuration.
   */
  hotReplaceSpec?: HotReplaceSpec;
  /**
   * @remarks
   * The job specifications.
   */
  jobSpecs?: JobSpec[];
  /**
   * @remarks
   * The priority of the job. Valid values: 1 to 9.
   * - 1: lowest priority.
   * - 9: highest priority.
   * 
   * @example
   * 5
   */
  priority?: number;
  /**
   * @remarks
   * The user command.
   * 
   * @example
   * sleep 1d
   */
  userCommand?: string;
  static names(): { [key: string]: string } {
    return {
      accessibility: 'Accessibility',
      description: 'Description',
      hotReplaceSpec: 'HotReplaceSpec',
      jobSpecs: 'JobSpecs',
      priority: 'Priority',
      userCommand: 'UserCommand',
    };
  }

  static types(): { [key: string]: any } {
    return {
      accessibility: 'string',
      description: 'string',
      hotReplaceSpec: HotReplaceSpec,
      jobSpecs: { 'type': 'array', 'itemType': JobSpec },
      priority: 'number',
      userCommand: 'string',
    };
  }

  validate() {
    if(this.hotReplaceSpec && typeof (this.hotReplaceSpec as any).validate === 'function') {
      (this.hotReplaceSpec as any).validate();
    }
    if(Array.isArray(this.jobSpecs)) {
      $dara.Model.validateArray(this.jobSpecs);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

