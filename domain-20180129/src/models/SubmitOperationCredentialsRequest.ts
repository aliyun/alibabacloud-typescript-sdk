// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class SubmitOperationCredentialsRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the audit record.
   * 
   * @example
   * 1
   */
  auditRecordId?: number;
  /**
   * @remarks
   * The audit type. Valid values:
   * 
   * **1**: Offline domain name transfer.
   * 
   * @example
   * 1
   */
  auditType?: number;
  /**
   * @remarks
   * The information about the certificate materials pending review.
   */
  credentials?: string;
  /**
   * @remarks
   * The language of the error message returned by the API operation. Valid values:
   * - **zh**: Chinese.
   * - **en**: English.
   * 
   * Default value: **en**.
   * 
   * @example
   * en
   */
  lang?: string;
  /**
   * @remarks
   * The type of the domain name registrant. Valid values:
   * - **1**: Individual.
   * - **2**: Enterprise.
   * 
   * @example
   * 1
   */
  regType?: number;
  static names(): { [key: string]: string } {
    return {
      auditRecordId: 'AuditRecordId',
      auditType: 'AuditType',
      credentials: 'Credentials',
      lang: 'Lang',
      regType: 'RegType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      auditRecordId: 'number',
      auditType: 'number',
      credentials: 'string',
      lang: 'string',
      regType: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

