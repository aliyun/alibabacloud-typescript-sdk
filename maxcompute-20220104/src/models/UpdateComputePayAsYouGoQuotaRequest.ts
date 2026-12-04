// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateComputePayAsYouGoQuotaRequest extends $dara.Model {
  /**
   * @remarks
   * Specifies whether to enable job priority scheduling. Valid values: true and false.
   */
  enablePriority?: boolean;
  /**
   * @remarks
   * The parameters that can be modified for pay-as-you-go.
   */
  forceReservedMin?: boolean;
  /**
   * @remarks
   * The name of the sub-quota to be updated.
   * 
   * @example
   * example_subquota
   */
  nickname?: string;
  /**
   * @remarks
   * The scheduling policy. Valid values: Fifo (first-in, first-out) and Fair (fair scheduling).
   * 
   * @example
   * Fifo
   */
  schedulerType?: string;
  /**
   * @remarks
   * The maximum number of compute units (CUs) that a single job can use.
   * 
   * @example
   * 20
   */
  singleJobCULimit?: number;
  static names(): { [key: string]: string } {
    return {
      enablePriority: 'enablePriority',
      forceReservedMin: 'forceReservedMin',
      nickname: 'nickname',
      schedulerType: 'schedulerType',
      singleJobCULimit: 'singleJobCULimit',
    };
  }

  static types(): { [key: string]: any } {
    return {
      enablePriority: 'boolean',
      forceReservedMin: 'boolean',
      nickname: 'string',
      schedulerType: 'string',
      singleJobCULimit: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

