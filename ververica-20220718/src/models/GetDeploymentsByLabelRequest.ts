// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetDeploymentsByLabelRequest extends $dara.Model {
  /**
   * @remarks
   * Specifies whether to ignore the job summary information (such as jobName and status) in the response and return only the JobId to improve performance.
   * 
   * @example
   * true
   */
  ignoreJobSummary?: boolean;
  /**
   * @remarks
   * Specifies whether to ignore the resource configuration information (such as parallelism and the number of CUs) to reduce the response data size.
   * 
   * @example
   * true
   */
  ignoreResourceSetting?: boolean;
  /**
   * @remarks
   * The label key used for label filtering.
   * 
   * This parameter is required.
   * 
   * @example
   * key
   */
  labelKey?: string;
  /**
   * @remarks
   * The label value. Multiple values can be separated by commas (,) to indicate an OR relationship.
   * 
   * This parameter is required.
   * 
   * @example
   * value
   */
  labelValue?: string;
  static names(): { [key: string]: string } {
    return {
      ignoreJobSummary: 'ignoreJobSummary',
      ignoreResourceSetting: 'ignoreResourceSetting',
      labelKey: 'labelKey',
      labelValue: 'labelValue',
    };
  }

  static types(): { [key: string]: any } {
    return {
      ignoreJobSummary: 'boolean',
      ignoreResourceSetting: 'boolean',
      labelKey: 'string',
      labelValue: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

