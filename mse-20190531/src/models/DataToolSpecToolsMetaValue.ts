// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DataToolSpecToolsMetaValue extends $dara.Model {
  /**
   * @remarks
   * Specifies whether the tool is enabled.
   * 
   * @example
   * true
   */
  enabled?: boolean;
  /**
   * @remarks
   * The protocol conversion template configuration.
   * 
   * @example
   * {"http": {"requestTemplate": {"url": "https://api.example.com/endpoint/{{.args.NewArg1}}", "method": "GET", "headers": [{"key": "Authorization", "value": "Bearer {{.security.token}}"}]}, "responseTemplate": {"body": "{{.}}"}, "argsPosition": {"NewArg1": "path"}}}
   */
  templates?: { [key: string]: any };
  static names(): { [key: string]: string } {
    return {
      enabled: 'Enabled',
      templates: 'Templates',
    };
  }

  static types(): { [key: string]: any } {
    return {
      enabled: 'boolean',
      templates: { 'type': 'map', 'keyType': 'string', 'valueType': 'any' },
    };
  }

  validate() {
    if(this.templates) {
      $dara.Model.validateMap(this.templates);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

