// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DraftMetaInfoErrorDetail extends $dara.Model {
  /**
   * @remarks
   * The error message of the metadata validation.
   * 
   * @example
   * Job draft metadata validation failed
   */
  message?: string;
  /**
   * @remarks
   * The reason for the metadata validation failure.
   * 
   * @example
   * SQL语句引用的表不存在。
   */
  reason?: string;
  static names(): { [key: string]: string } {
    return {
      message: 'message',
      reason: 'reason',
    };
  }

  static types(): { [key: string]: any } {
    return {
      message: 'string',
      reason: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

