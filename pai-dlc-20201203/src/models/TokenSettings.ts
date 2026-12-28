// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class TokenSettings extends $dara.Model {
  /**
   * @remarks
   * Specifies whether to allow cross-account access by using a shared link.
   */
  enableCrossAccountAccess?: boolean;
  /**
   * @remarks
   * Specifies whether to allow downloading task logs by using a shared link.
   */
  enableLogDownloadJob?: boolean;
  /**
   * @remarks
   * Specifies the purpose of the token. This parameter takes effect only when TargetType is set to tensorboard. Valid values:
   * - Share: Used to share TensorBoard task information. It allows querying TensorBoard task details but does not allow access to the TensorBoard page. This is the default value.
   * - Access: Used to log on to and access the TensorBoard page. The token can be used for logon within 15 minutes after it is issued, and the access validity period is 24 hours after issuance.
   * 
   * @example
   * Access
   */
  shareType?: string;
  static names(): { [key: string]: string } {
    return {
      enableCrossAccountAccess: 'EnableCrossAccountAccess',
      enableLogDownloadJob: 'EnableLogDownloadJob',
      shareType: 'ShareType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      enableCrossAccountAccess: 'boolean',
      enableLogDownloadJob: 'boolean',
      shareType: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

