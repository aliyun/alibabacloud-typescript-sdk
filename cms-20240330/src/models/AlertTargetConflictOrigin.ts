// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class AlertTargetConflictOrigin extends $dara.Model {
  /**
   * @remarks
   * ISO 8601 格式，包含时区；不是同步完成时间，可为空。
   */
  gmtModified?: string;
  /**
   * @remarks
   * 新检测原样保存并返回原点业务标识，不脱敏，不返回物理行 ID。
   */
  identifier?: string;
  /**
   * @remarks
   * 新检测原样保存并返回原点名称，不脱敏；按纯文本展示。
   */
  name?: string;
  /**
   * @remarks
   * 独立对象或派生对象的原点类型，例如 DIRECT_WEBHOOK、CONTACT_CALLBACK。
   */
  originKind?: string;
  static names(): { [key: string]: string } {
    return {
      gmtModified: 'gmtModified',
      identifier: 'identifier',
      name: 'name',
      originKind: 'originKind',
    };
  }

  static types(): { [key: string]: any } {
    return {
      gmtModified: 'string',
      identifier: 'string',
      name: 'string',
      originKind: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

