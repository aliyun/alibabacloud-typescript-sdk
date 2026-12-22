// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetModelAsyncResultRequest extends $dara.Model {
  /**
   * @remarks
   * The tenant ID.
   * 
   * This parameter is required.
   * 
   * @example
   * 30001011
   */
  opTenantId?: number;
  /**
   * @remarks
   * The ID of the operating user.
   * 
   * @example
   * 30001011
   */
  opUserId?: string;
  /**
   * @remarks
   * Required. Use the ProjectId from when the submission, offline operation, or deletion was initiated. Retain this value even if the object has been deleted.
   * 
   * This parameter is required.
   * 
   * @example
   * 7308813864180736
   */
  projectId?: number;
  /**
   * @remarks
   * Required. Pass the string returned by the submission, offline operation, or deletion exactly as is, such as S_12345 or T_12345. Retain the prefix and underscore. Do not extract only the numeric part, and do not pass ModelId, RequestId, or the approval ticket ID.
   * 
   * This parameter is required.
   * 
   * @example
   * S_7357552796680960
   */
  submissionId?: string;
  static names(): { [key: string]: string } {
    return {
      opTenantId: 'OpTenantId',
      opUserId: 'OpUserId',
      projectId: 'ProjectId',
      submissionId: 'SubmissionId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      opTenantId: 'number',
      opUserId: 'string',
      projectId: 'number',
      submissionId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

