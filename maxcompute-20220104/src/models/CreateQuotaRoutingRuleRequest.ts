// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateQuotaRoutingRuleRequest extends $dara.Model {
  /**
   * @remarks
   * The JSON configuration of the routing rule. It includes the rule name and routing mode, and allows you to specify matching items or job types.
   * 
   * @example
   * {"name":"example_route_rule","mode":"EXCLUSIVE","projectList":["example_project"],"typeList":["SQL"]}
   */
  body?: string;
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
   * The name path of the sub-quota, which consists of the parent quota name and the sub-quota name joined by a hash.
   * 
   * This parameter is required.
   * 
   * @example
   * example_quota#example_subquota
   */
  quotaPath?: string;
  static names(): { [key: string]: string } {
    return {
      body: 'body',
      pathType: 'pathType',
      quotaPath: 'quotaPath',
    };
  }

  static types(): { [key: string]: any } {
    return {
      body: 'string',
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

