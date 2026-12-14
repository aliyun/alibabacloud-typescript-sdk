// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CancelOperationAuditRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the audit record. You can call the [QueryOperationAuditInfoList](https://help.aliyun.com/document_detail/172568.html) operation to query the audit record ID.
   * 
   * This parameter is required.
   * 
   * @example
   * 1
   */
  auditRecordId?: number;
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
  static names(): { [key: string]: string } {
    return {
      auditRecordId: 'AuditRecordId',
      lang: 'Lang',
    };
  }

  static types(): { [key: string]: any } {
    return {
      auditRecordId: 'number',
      lang: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

