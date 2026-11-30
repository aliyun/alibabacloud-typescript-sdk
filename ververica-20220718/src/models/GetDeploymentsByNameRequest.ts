// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetDeploymentsByNameRequest extends $dara.Model {
  /**
   * @remarks
   * Specifies whether to ignore the job summary information, such as jobName and status, in the response and return only the JobId to improve performance.
   * 
   * @example
   * true
   */
  ignoreJobSummary?: boolean;
  /**
   * @remarks
   * Specifies whether to ignore the resource configuration information, such as parallelism and the number of CUs, to reduce the response data size.
   * 
   * @example
   * true
   */
  ignoreResourceSetting?: boolean;
  static names(): { [key: string]: string } {
    return {
      ignoreJobSummary: 'ignoreJobSummary',
      ignoreResourceSetting: 'ignoreResourceSetting',
    };
  }

  static types(): { [key: string]: any } {
    return {
      ignoreJobSummary: 'boolean',
      ignoreResourceSetting: 'boolean',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

