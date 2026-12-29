// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetMontageJobRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the parent montage task returned by SubmitMontageJob.
   * 
   * This parameter is required.
   * 
   * @example
   * montage_7a91****b5c6
   */
  jobId?: string;
  static names(): { [key: string]: string } {
    return {
      jobId: 'JobId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      jobId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

