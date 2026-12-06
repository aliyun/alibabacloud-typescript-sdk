// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateMiniAppBindingResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The ID of the privacy statement draft associated with the current candidate.
   * 
   * @example
   * draft-123e4567-e89b-42d3-a456-426614174000
   */
  privacyDraftId?: string;
  /**
   * @remarks
   * The version check value of the current privacy statement, which is used to check whether the corresponding privacy statement has changed upon confirmation.
   * 
   * @example
   * sha256:bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb
   */
  privacyRevision?: string;
  /**
   * @remarks
   * The readback status of the WeChat privacy statement. A value of READY indicates that the readback is ready.
   * 
   * @example
   * READY
   */
  readbackStatus?: string;
  /**
   * @remarks
   * The incrementing revision number of the privacy statement draft.
   * 
   * @example
   * 2
   */
  revision?: number;
  /**
   * @remarks
   * The processing status of the privacy statement draft. A value of CONFIRMED indicates that the draft is confirmed.
   * 
   * @example
   * CONFIRMED
   */
  status?: string;
  /**
   * @remarks
   * Indicates whether the request is successful.
   * 
   * @example
   * true
   */
  success?: boolean;
  static names(): { [key: string]: string } {
    return {
      privacyDraftId: 'PrivacyDraftId',
      privacyRevision: 'PrivacyRevision',
      readbackStatus: 'ReadbackStatus',
      revision: 'Revision',
      status: 'Status',
      success: 'Success',
    };
  }

  static types(): { [key: string]: any } {
    return {
      privacyDraftId: 'string',
      privacyRevision: 'string',
      readbackStatus: 'string',
      revision: 'number',
      status: 'string',
      success: 'boolean',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class UpdateMiniAppBindingResponseBody extends $dara.Model {
  /**
   * @remarks
   * The request result.
   */
  data?: UpdateMiniAppBindingResponseBodyData;
  /**
   * @remarks
   * Id of the request
   * 
   * @example
   * 6C6B99AC-39EC-5350-874C-204128C905E6
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      data: 'Data',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      data: UpdateMiniAppBindingResponseBodyData,
      requestId: 'string',
    };
  }

  validate() {
    if(this.data && typeof (this.data as any).validate === 'function') {
      (this.data as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

