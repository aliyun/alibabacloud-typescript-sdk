// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class SddpSyncAssetsResponseBody extends $dara.Model {
  /**
   * @remarks
   * Indicates whether the asset synchronization request is accepted. A value of true indicates that the synchronization request has been sent and the assets will be updated subsequently.
   */
  accepted?: boolean;
  /**
   * @remarks
   * The unique identifier of the request, which can be used to query call records.
   * 
   * @example
   * 7C1D2A98-8B6C-4213-9139-861EDF84EE39
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      accepted: 'Accepted',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      accepted: 'boolean',
      requestId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

