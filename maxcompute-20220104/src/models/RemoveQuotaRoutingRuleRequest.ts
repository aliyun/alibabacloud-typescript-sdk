// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class RemoveQuotaRoutingRuleRequest extends $dara.Model {
  /**
   * @remarks
   * The quota path type. Only nickname is supported. If omitted, the default value is nickname.
   * 
   * @example
   * nickname
   */
  pathType?: string;
  /**
   * @remarks
   * The name path of the sub-quota, which consists of the parent quota name and the sub-quota name connected by a number sign.
   * 
   * This parameter is required.
   * 
   * @example
   * example_quota#example_subquota
   */
  quotaPath?: string;
  static names(): { [key: string]: string } {
    return {
      pathType: 'pathType',
      quotaPath: 'quotaPath',
    };
  }

  static types(): { [key: string]: any } {
    return {
      pathType: 'string',
      quotaPath: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

